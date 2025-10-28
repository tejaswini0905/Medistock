import type { Request, Response } from 'express';
import { Medicine } from '../models/Medicine.js';

export async function dashboardStats(_req: Request, res: Response): Promise<void> {
  const now = new Date();
  const in7 = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const in30 = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  const [total, exp7, exp30, categories] = await Promise.all([
    Medicine.countDocuments({}),
    Medicine.countDocuments({ expDate: { $lte: in7 } }),
    Medicine.countDocuments({ expDate: { $lte: in30 } }),
    Medicine.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $project: { _id: 0, category: '$_id', count: 1 } },
      { $sort: { category: 1 } },
    ]),
  ]);

  res.json({ total, expiringIn7: exp7, expiringIn30: exp30, byCategory: categories });
}


