import prisma from '../config/prisma';
import { Gender, SystemRole, UserType, type User } from '../generated/prisma/client';

export interface GoogleUserProfile {
  email: string;
  name: string;
  profilePicture?: string;
}

const BVRIT_EMAIL_DOMAIN = '@bvrit.ac.in';

const getRollNumberFromEmail = (email: string) => email.split('@')[0].trim().toUpperCase();

const inferBatchFromRollNumber = (rollNumber: string) => {
  const match = rollNumber.match(/^(\d{2})/);

  if (!match) {
    return new Date().getFullYear();
  }

  return 2000 + Number(match[1]);
};

const inferUserType = (batch: number) => {
  const currentYear = new Date().getFullYear();
  return currentYear - batch >= 4 ? UserType.ALUMNI : UserType.STUDENT;
};

const getDefaultBranchCode = () => {
  const branchCode = process.env.AUTH_DEFAULT_BRANCH_CODE?.trim();

  if (!branchCode) {
    const error = new Error('AUTH_DEFAULT_BRANCH_CODE is not configured');
    (error as Error & { statusCode?: number }).statusCode = 500;
    throw error;
  }

  return branchCode;
};

const resolveDefaultBranch = async () => {
  const branchCode = getDefaultBranchCode();
  const branch = await prisma.branch.findUnique({
    where: { code: branchCode },
  });

  if (!branch) {
    const error = new Error(`Default branch "${branchCode}" was not found`);
    (error as Error & { statusCode?: number }).statusCode = 500;
    throw error;
  }

  return branch;
};

export const ensureAllowedCollegeEmail = (email: string) => {
  if (!email.toLowerCase().endsWith(BVRIT_EMAIL_DOMAIN)) {
    const error = new Error('Only @bvrit.ac.in email addresses are allowed');
    (error as Error & { statusCode?: number }).statusCode = 403;
    throw error;
  }
};

export const findOrCreateGoogleUser = async (profile: GoogleUserProfile): Promise<User> => {
  ensureAllowedCollegeEmail(profile.email);

  const existingUser = await prisma.user.findUnique({
    where: { email: profile.email.toLowerCase() },
  });

  if (existingUser) {
    return prisma.user.update({
      where: { id: existingUser.id },
      data: {
        name: profile.name,
        profilePicture: profile.profilePicture ?? existingUser.profilePicture,
      },
    });
  }

  const rollNumber = getRollNumberFromEmail(profile.email);
  const batch = inferBatchFromRollNumber(rollNumber);
  const branch = await resolveDefaultBranch();

  return prisma.user.create({
    data: {
      name: profile.name,
      email: profile.email.toLowerCase(),
      rollNumber,
      gender: Gender.PREFER_NOT_TO_SAY,
      batch,
      profilePicture: profile.profilePicture,
      userType: inferUserType(batch),
      systemRole: SystemRole.USER,
      branchId: branch.id,
    },
  });
};
