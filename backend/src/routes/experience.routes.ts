import { Router } from 'express';
import {
  createInterviewExperience,
  deleteInterviewExperience,
  getInterviewExperience,
  getInterviewExperiences,
  reportInterviewExperience,
  toggleInterviewExperienceLike,
  updateInterviewExperience,
} from '../controllers/experience.controller';
import { protect } from '../middleware/auth.middleware';

const experienceRouter = Router();

experienceRouter.use(protect);

experienceRouter.post('/', createInterviewExperience);
experienceRouter.get('/', getInterviewExperiences);
experienceRouter.post('/:id/like', toggleInterviewExperienceLike);
experienceRouter.post('/:id/report', reportInterviewExperience);
experienceRouter.get('/:id', getInterviewExperience);
experienceRouter.put('/:id', updateInterviewExperience);
experienceRouter.delete('/:id', deleteInterviewExperience);

export default experienceRouter;
