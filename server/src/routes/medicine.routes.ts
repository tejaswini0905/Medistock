import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { createMedicine, deleteMedicine, getMedicine, listMedicines, updateMedicine } from '../controllers/medicine.controller.js';

export const medicineRouter = Router();

medicineRouter.use(requireAuth);

medicineRouter.get('/', listMedicines);
medicineRouter.post('/', requireRole(['admin']), createMedicine);
medicineRouter.get('/:id', getMedicine);
medicineRouter.put('/:id', requireRole(['admin']), updateMedicine);
medicineRouter.delete('/:id', requireRole(['admin']), deleteMedicine);


