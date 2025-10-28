import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { dashboardStats } from '../controllers/dashboard.controller.js';

export const dashboardRouter = Router();

dashboardRouter.use(requireAuth);
dashboardRouter.get('/', dashboardStats);


