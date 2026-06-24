import type { NextFunction, Response } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth.middleware';
import {
  createExperienceSchema,
  experienceIdParamSchema,
  listExperiencesQuerySchema,
  reportExperienceSchema,
  updateExperienceSchema,
} from '../validations/experience.validation';
import {
  createExperience,
  deleteExperience,
  getExperienceById,
  listExperiences,
  reportExperience,
  toggleExperienceLike,
  updateExperience,
} from '../services/experience.service';

const getAuthUserOrThrow = (req: AuthenticatedRequest) => {
  if (!req.authUser) {
    const error = new Error('Authentication required') as Error & { statusCode?: number };
    error.statusCode = 401;
    throw error;
  }

  return req.authUser;
};

export const createInterviewExperience = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authUser = getAuthUserOrThrow(req);
    const { body } = createExperienceSchema.parse({ body: req.body });
    const experience = await createExperience(body, authUser);

    return res.status(201).json({
      success: true,
      message: 'Interview experience created successfully',
      data: experience,
    });
  } catch (error) {
    return next(error);
  }
};

export const getInterviewExperiences = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authUser = getAuthUserOrThrow(req);
    const { query } = listExperiencesQuerySchema.parse({ query: req.query });
    const result = await listExperiences(query, authUser);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return next(error);
  }
};

export const getInterviewExperience = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authUser = getAuthUserOrThrow(req);
    const {
      params: { id },
    } = experienceIdParamSchema.parse({ params: req.params });
    const experience = await getExperienceById(id, authUser);

    return res.status(200).json({
      success: true,
      data: experience,
    });
  } catch (error) {
    return next(error);
  }
};

export const updateInterviewExperience = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authUser = getAuthUserOrThrow(req);
    const {
      params: { id },
      body,
    } = updateExperienceSchema.parse({
      params: req.params,
      body: req.body,
    });

    const experience = await updateExperience(id, body, authUser);

    return res.status(200).json({
      success: true,
      message: 'Interview experience updated successfully',
      data: experience,
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteInterviewExperience = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authUser = getAuthUserOrThrow(req);
    const {
      params: { id },
    } = experienceIdParamSchema.parse({ params: req.params });

    await deleteExperience(id, authUser);

    return res.status(200).json({
      success: true,
      message: 'Interview experience deleted successfully',
    });
  } catch (error) {
    return next(error);
  }
};

export const toggleInterviewExperienceLike = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authUser = getAuthUserOrThrow(req);
    const {
      params: { id },
    } = experienceIdParamSchema.parse({ params: req.params });

    const result = await toggleExperienceLike(id, authUser);

    return res.status(200).json({
      success: true,
      message: result.liked ? 'Experience liked successfully' : 'Experience unliked successfully',
      data: result,
    });
  } catch (error) {
    return next(error);
  }
};

export const reportInterviewExperience = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authUser = getAuthUserOrThrow(req);
    const {
      params: { id },
      body,
    } = reportExperienceSchema.parse({
      params: req.params,
      body: req.body,
    });

    const result = await reportExperience(id, body, authUser);

    return res.status(201).json({
      success: true,
      message: 'Experience reported successfully',
      data: result,
    });
  } catch (error) {
    return next(error);
  }
};
