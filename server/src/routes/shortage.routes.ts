import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { shortagePredictions } from '../controllers/shortage.controller.js';

export const shortageRouter = Router();

shortageRouter.use(requireAuth);
shortageRouter.get('/shortage', shortagePredictions);


