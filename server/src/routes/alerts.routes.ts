import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { expiringSoon } from '../controllers/alerts.controller.js';

export const alertsRouter = Router();

alertsRouter.use(requireAuth);
alertsRouter.get('/expiring', expiringSoon);


