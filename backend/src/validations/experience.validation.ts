import { z } from 'zod';
import { InterviewType, SelectionStatus } from '../generated/prisma/client';

const positiveMoney = z
  .union([z.number().nonnegative(), z.string().trim().regex(/^\d+(\.\d{1,2})?$/), z.null()])
  .optional()
  .transform((value) => {
    if (value === undefined || value === null) {
      return undefined;
    }

    return String(value);
  });

export const createExperienceSchema = z.object({
  body: z.object({
    companyName: z.string().trim().min(2).max(150),
    title: z.string().trim().min(5).max(200),
    experienceContent: z.string().trim().min(20).max(10000),
    anonymous: z.boolean().optional().default(false),
    interviewType: z.enum(InterviewType),
    selectionStatus: z.enum(SelectionStatus),
    stipend: positiveMoney,
    package: positiveMoney,
    batch: z.number().int().min(2000).max(2100),
  }),
});

export const updateExperienceSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: z
    .object({
      companyName: z.string().trim().min(2).max(150).optional(),
      title: z.string().trim().min(5).max(200).optional(),
      experienceContent: z.string().trim().min(20).max(10000).optional(),
      anonymous: z.boolean().optional(),
      interviewType: z.enum(InterviewType).optional(),
      selectionStatus: z.enum(SelectionStatus).optional(),
      stipend: positiveMoney,
      package: positiveMoney,
      batch: z.number().int().min(2000).max(2100).optional(),
    })
    .refine((body) => Object.keys(body).length > 0, {
      message: 'At least one field is required to update the experience',
    }),
});

export const experienceIdParamSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});

export const reportExperienceSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: z.object({
    reason: z.string().trim().min(10).max(1000),
  }),
});

export const listExperiencesQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).optional().default(1),
    limit: z.coerce.number().int().min(1).max(50).optional().default(10),
    company: z.string().trim().min(1).max(150).optional(),
    batch: z.coerce.number().int().min(2000).max(2100).optional(),
    interviewType: z.enum(InterviewType).optional(),
  }),
});

export type CreateExperienceInput = z.infer<typeof createExperienceSchema>['body'];
export type UpdateExperienceInput = z.infer<typeof updateExperienceSchema>['body'];
export type ListExperiencesQuery = z.infer<typeof listExperiencesQuerySchema>['query'];
export type ReportExperienceInput = z.infer<typeof reportExperienceSchema>['body'];
