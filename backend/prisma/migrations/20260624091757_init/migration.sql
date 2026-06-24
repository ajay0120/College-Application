-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE', 'PREFER_NOT_TO_SAY');

-- CreateEnum
CREATE TYPE "UserType" AS ENUM ('STUDENT', 'ALUMNI');

-- CreateEnum
CREATE TYPE "SystemRole" AS ENUM ('USER', 'TPC_ADMIN', 'SUPER_ADMIN');

-- CreateEnum
CREATE TYPE "InterviewType" AS ENUM ('ON_CAMPUS', 'OFF_CAMPUS');

-- CreateEnum
CREATE TYPE "SelectionStatus" AS ENUM ('SELECTED', 'REJECTED', 'WAITLISTED');

-- CreateTable
CREATE TABLE "Branch" (
    "id" UUID NOT NULL,
    "code" VARCHAR(20) NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Branch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "rollNumber" VARCHAR(50) NOT NULL,
    "gender" "Gender" NOT NULL,
    "batch" INTEGER NOT NULL,
    "profilePicture" TEXT,
    "userType" "UserType" NOT NULL,
    "systemRole" "SystemRole" NOT NULL DEFAULT 'USER',
    "branchId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Company" (
    "id" UUID NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InterviewExperience" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "companyId" UUID NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "experienceContent" TEXT NOT NULL,
    "anonymous" BOOLEAN NOT NULL DEFAULT false,
    "interviewType" "InterviewType" NOT NULL,
    "selectionStatus" "SelectionStatus" NOT NULL,
    "stipend" DECIMAL(12,2),
    "package" DECIMAL(12,2),
    "batch" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InterviewExperience_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InterviewLike" (
    "id" UUID NOT NULL,
    "experienceId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "InterviewLike_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InterviewReport" (
    "id" UUID NOT NULL,
    "experienceId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "reason" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "InterviewReport_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Branch_code_key" ON "Branch"("code");

-- CreateIndex
CREATE INDEX "Branch_name_idx" ON "Branch"("name");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_rollNumber_key" ON "User"("rollNumber");

-- CreateIndex
CREATE INDEX "User_branchId_idx" ON "User"("branchId");

-- CreateIndex
CREATE INDEX "User_userType_idx" ON "User"("userType");

-- CreateIndex
CREATE INDEX "User_systemRole_idx" ON "User"("systemRole");

-- CreateIndex
CREATE INDEX "User_batch_idx" ON "User"("batch");

-- CreateIndex
CREATE INDEX "User_branchId_batch_idx" ON "User"("branchId", "batch");

-- CreateIndex
CREATE INDEX "User_branchId_userType_idx" ON "User"("branchId", "userType");

-- CreateIndex
CREATE UNIQUE INDEX "Company_name_key" ON "Company"("name");

-- CreateIndex
CREATE INDEX "InterviewExperience_userId_idx" ON "InterviewExperience"("userId");

-- CreateIndex
CREATE INDEX "InterviewExperience_companyId_idx" ON "InterviewExperience"("companyId");

-- CreateIndex
CREATE INDEX "InterviewExperience_batch_idx" ON "InterviewExperience"("batch");

-- CreateIndex
CREATE INDEX "InterviewExperience_createdAt_idx" ON "InterviewExperience"("createdAt");

-- CreateIndex
CREATE INDEX "InterviewExperience_interviewType_idx" ON "InterviewExperience"("interviewType");

-- CreateIndex
CREATE INDEX "InterviewExperience_selectionStatus_idx" ON "InterviewExperience"("selectionStatus");

-- CreateIndex
CREATE INDEX "InterviewExperience_companyId_batch_idx" ON "InterviewExperience"("companyId", "batch");

-- CreateIndex
CREATE INDEX "InterviewExperience_companyId_selectionStatus_idx" ON "InterviewExperience"("companyId", "selectionStatus");

-- CreateIndex
CREATE INDEX "InterviewExperience_userId_createdAt_idx" ON "InterviewExperience"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "InterviewLike_userId_idx" ON "InterviewLike"("userId");

-- CreateIndex
CREATE INDEX "InterviewLike_experienceId_idx" ON "InterviewLike"("experienceId");

-- CreateIndex
CREATE UNIQUE INDEX "InterviewLike_experienceId_userId_key" ON "InterviewLike"("experienceId", "userId");

-- CreateIndex
CREATE INDEX "InterviewReport_userId_idx" ON "InterviewReport"("userId");

-- CreateIndex
CREATE INDEX "InterviewReport_experienceId_idx" ON "InterviewReport"("experienceId");

-- CreateIndex
CREATE INDEX "InterviewReport_createdAt_idx" ON "InterviewReport"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "InterviewReport_experienceId_userId_key" ON "InterviewReport"("experienceId", "userId");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_branchId_fkey" FOREIGN KEY ("branchId") REFERENCES "Branch"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InterviewExperience" ADD CONSTRAINT "InterviewExperience_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InterviewExperience" ADD CONSTRAINT "InterviewExperience_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InterviewLike" ADD CONSTRAINT "InterviewLike_experienceId_fkey" FOREIGN KEY ("experienceId") REFERENCES "InterviewExperience"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InterviewLike" ADD CONSTRAINT "InterviewLike_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InterviewReport" ADD CONSTRAINT "InterviewReport_experienceId_fkey" FOREIGN KEY ("experienceId") REFERENCES "InterviewExperience"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InterviewReport" ADD CONSTRAINT "InterviewReport_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
