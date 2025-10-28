import { Router } from 'express';
import { authRouter } from './auth.routes.js';
import { medicineRouter } from './medicine.routes.js';
import { alertsRouter } from './alerts.routes.js';
import { shortageRouter } from './shortage.routes.js';
import { dashboardRouter } from './dashboard.routes.js';

export const router = Router();

router.get('/health', (_req, res) => {
  res.json({ ok: true });
});

router.use('/auth', authRouter);
router.use('/medicines', medicineRouter);
router.use('/alerts', alertsRouter);
router.use('/alerts', shortageRouter);
router.use('/dashboard', dashboardRouter);


