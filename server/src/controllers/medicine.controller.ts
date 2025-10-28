import type { Request, Response } from 'express';
import { z } from 'zod';
import { Medicine } from '../models/Medicine.js';

const createSchema = z.object({
  name: z.string().min(1),
  batchId: z.string().min(1),
  drugCode: z.string().min(1),
  quantity: z.number().int().nonnegative(),
  manufacturer: z.string().min(1),
  category: z.string().min(1),
  mfgDate: z.coerce.date(),
  expDate: z.coerce.date(),
  location: z.string().min(1),
});

export async function createMedicine(req: Request, res: Response): Promise<void> {
  const parse = createSchema.safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ errors: parse.error.flatten() });
    return;
  }
  const medicine = await Medicine.create(parse.data);
  res.status(201).json(medicine);
}

export async function listMedicines(req: Request, res: Response): Promise<void> {
  const { q, category, expFrom, expTo, page = '1', limit = '20' } = req.query as Record<string, string>;
  const filter: any = {};
  if (q) {
    filter.$or = [
      { name: { $regex: q, $options: 'i' } },
      { drugCode: { $regex: q, $options: 'i' } },
      { batchId: { $regex: q, $options: 'i' } },
    ];
  }
  if (category) filter.category = category;
  if (expFrom || expTo) {
    filter.expDate = {};
    if (expFrom) filter.expDate.$gte = new Date(expFrom);
    if (expTo) filter.expDate.$lte = new Date(expTo);
  }
  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.max(1, Math.min(100, parseInt(limit)));
  const [items, total] = await Promise.all([
    Medicine.find(filter).sort({ name: 1 }).skip((pageNum - 1) * limitNum).limit(limitNum),
    Medicine.countDocuments(filter),
  ]);
  res.json({ items, total, page: pageNum, limit: limitNum });
}

export async function getMedicine(req: Request, res: Response): Promise<void> {
  const item = await Medicine.findById(req.params.id);
  if (!item) {
    res.status(404).json({ message: 'Not found' });
    return;
  }
  res.json(item);
}

export async function updateMedicine(req: Request, res: Response): Promise<void> {
  const parse = createSchema.partial().safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ errors: parse.error.flatten() });
    return;
  }
  const item = await Medicine.findByIdAndUpdate(req.params.id, parse.data, { new: true });
  if (!item) {
    res.status(404).json({ message: 'Not found' });
    return;
  }
  res.json(item);
}

export async function deleteMedicine(req: Request, res: Response): Promise<void> {
  const item = await Medicine.findByIdAndDelete(req.params.id);
  if (!item) {
    res.status(404).json({ message: 'Not found' });
    return;
  }
  res.json({ message: 'Deleted' });
}


