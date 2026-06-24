import prisma from '../config/prisma';
import type { AuthTokenPayload } from '../utils/jwt';
import type { CreateExperienceInput, ListExperiencesQuery, ReportExperienceInput, UpdateExperienceInput } from '../validations/experience.validation';
import { Prisma, type InterviewExperience, type User } from '../generated/prisma/client';

type UserSummary = Pick<User, 'id' | 'name' | 'email' | 'rollNumber' | 'profilePicture' | 'batch' | 'userType' | 'systemRole' | 'branchId'>;

type ExperienceWithRelations = InterviewExperience & {
  company: {
    id: string;
    name: string;
    createdAt: Date;
  };
  user: UserSummary;
};

const experienceInclude = {
  company: true,
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      rollNumber: true,
      profilePicture: true,
      batch: true,
      userType: true,
      systemRole: true,
      branchId: true,
    },
  },
} satisfies Prisma.InterviewExperienceInclude;

const buildError = (message: string, statusCode: number) => {
  const error = new Error(message) as Error & { statusCode?: number };
  error.statusCode = statusCode;
  return error;
};

const isAdmin = (authUser: AuthTokenPayload) =>
  authUser.systemRole === 'TPC_ADMIN' || authUser.systemRole === 'SUPER_ADMIN';

const toNullableDecimal = (value?: string) => (value === undefined ? undefined : new Prisma.Decimal(value));

const formatExperience = (experience: ExperienceWithRelations, authUser?: AuthTokenPayload) => {
  const canRevealAuthor = !experience.anonymous
    || (authUser ? authUser.sub === experience.userId || isAdmin(authUser) : false);

  return {
    id: experience.id,
    title: experience.title,
    experienceContent: experience.experienceContent,
    anonymous: experience.anonymous,
    interviewType: experience.interviewType,
    selectionStatus: experience.selectionStatus,
    stipend: experience.stipend ? experience.stipend.toString() : null,
    package: experience.package ? experience.package.toString() : null,
    batch: experience.batch,
    createdAt: experience.createdAt,
    updatedAt: experience.updatedAt,
    company: experience.company,
    author: canRevealAuthor
      ? experience.user
      : {
          id: null,
          name: 'Anonymous',
          email: null,
          rollNumber: null,
          profilePicture: null,
          batch: null,
          userType: null,
          systemRole: null,
          branchId: null,
        },
  };
};

const getExperienceByIdOrThrow = async (id: string) => {
  const experience = await prisma.interviewExperience.findUnique({
    where: { id },
    include: experienceInclude,
  });

  if (!experience) {
    throw buildError('Interview experience not found', 404);
  }

  return experience as ExperienceWithRelations;
};

const ensureCanManageExperience = (experience: ExperienceWithRelations, authUser: AuthTokenPayload) => {
  if (experience.userId !== authUser.sub && !isAdmin(authUser)) {
    throw buildError('You are not allowed to modify this experience', 403);
  }
};

const resolveCompany = async (companyName: string) => {
  return prisma.company.upsert({
    where: { name: companyName.trim() },
    update: {},
    create: {
      name: companyName.trim(),
    },
  });
};

export const createExperience = async (input: CreateExperienceInput, authUser: AuthTokenPayload) => {
  const company = await resolveCompany(input.companyName);

  const experience = await prisma.interviewExperience.create({
    data: {
      userId: authUser.sub,
      companyId: company.id,
      title: input.title,
      experienceContent: input.experienceContent,
      anonymous: input.anonymous ?? false,
      interviewType: input.interviewType,
      selectionStatus: input.selectionStatus,
      stipend: toNullableDecimal(input.stipend),
      package: toNullableDecimal(input.package),
      batch: input.batch,
    },
    include: experienceInclude,
  });

  return formatExperience(experience as ExperienceWithRelations, authUser);
};

export const listExperiences = async (query: ListExperiencesQuery, authUser: AuthTokenPayload) => {
  const page = query.page ?? 1;
  const limit = query.limit ?? 10;
  const skip = (page - 1) * limit;

  const where: Prisma.InterviewExperienceWhereInput = {
    ...(query.batch ? { batch: query.batch } : {}),
    ...(query.interviewType ? { interviewType: query.interviewType } : {}),
    ...(query.company
      ? {
          company: {
            name: {
              contains: query.company,
              mode: 'insensitive',
            },
          },
        }
      : {}),
  };

  const [total, experiences] = await prisma.$transaction([
    prisma.interviewExperience.count({ where }),
    prisma.interviewExperience.findMany({
      where,
      include: experienceInclude,
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    }),
  ]);

  return {
    data: (experiences as ExperienceWithRelations[]).map((experience) => formatExperience(experience, authUser)),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
};

export const getExperienceById = async (id: string, authUser: AuthTokenPayload) => {
  const experience = await getExperienceByIdOrThrow(id);
  return formatExperience(experience, authUser);
};

export const updateExperience = async (id: string, input: UpdateExperienceInput, authUser: AuthTokenPayload) => {
  const existingExperience = await getExperienceByIdOrThrow(id);
  ensureCanManageExperience(existingExperience, authUser);

  const companyId = input.companyName
    ? (await resolveCompany(input.companyName)).id
    : undefined;

  const updatedExperience = await prisma.interviewExperience.update({
    where: { id },
    data: {
      ...(companyId ? { companyId } : {}),
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.experienceContent !== undefined ? { experienceContent: input.experienceContent } : {}),
      ...(input.anonymous !== undefined ? { anonymous: input.anonymous } : {}),
      ...(input.interviewType !== undefined ? { interviewType: input.interviewType } : {}),
      ...(input.selectionStatus !== undefined ? { selectionStatus: input.selectionStatus } : {}),
      ...(input.batch !== undefined ? { batch: input.batch } : {}),
      ...(Object.prototype.hasOwnProperty.call(input, 'stipend') ? { stipend: toNullableDecimal(input.stipend) ?? null } : {}),
      ...(Object.prototype.hasOwnProperty.call(input, 'package') ? { package: toNullableDecimal(input.package) ?? null } : {}),
    },
    include: experienceInclude,
  });

  return formatExperience(updatedExperience as ExperienceWithRelations, authUser);
};

export const deleteExperience = async (id: string, authUser: AuthTokenPayload) => {
  const existingExperience = await getExperienceByIdOrThrow(id);
  ensureCanManageExperience(existingExperience, authUser);

  await prisma.interviewExperience.delete({
    where: { id },
  });
};

export const toggleExperienceLike = async (id: string, authUser: AuthTokenPayload) => {
  return prisma.$transaction(async (tx) => {
    const experience = await tx.interviewExperience.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!experience) {
      throw buildError('Interview experience not found', 404);
    }

    const existingLike = await tx.interviewLike.findUnique({
      where: {
        experienceId_userId: {
          experienceId: id,
          userId: authUser.sub,
        },
      },
      select: { id: true },
    });

    let liked: boolean;

    if (existingLike) {
      await tx.interviewLike.delete({
        where: { id: existingLike.id },
      });
      liked = false;
    } else {
      await tx.interviewLike.create({
        data: {
          experienceId: id,
          userId: authUser.sub,
        },
      });
      liked = true;
    }

    const likeCount = await tx.interviewLike.count({
      where: { experienceId: id },
    });

    return {
      liked,
      likeCount,
    };
  });
};

export const reportExperience = async (id: string, input: ReportExperienceInput, authUser: AuthTokenPayload) => {
  return prisma.$transaction(async (tx) => {
    const experience = await tx.interviewExperience.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!experience) {
      throw buildError('Interview experience not found', 404);
    }

    const existingReport = await tx.interviewReport.findUnique({
      where: {
        experienceId_userId: {
          experienceId: id,
          userId: authUser.sub,
        },
      },
      select: { id: true },
    });

    if (existingReport) {
      throw buildError('You have already reported this experience', 409);
    }

    await tx.interviewReport.create({
      data: {
        experienceId: id,
        userId: authUser.sub,
        reason: input.reason,
      },
    });

    const reportCount = await tx.interviewReport.count({
      where: { experienceId: id },
    });

    return {
      reported: true,
      reportCount,
    };
  });
};
