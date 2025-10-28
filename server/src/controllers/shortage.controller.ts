import type { Request, Response } from 'express';
import { Medicine } from '../models/Medicine.js';

// Simple queue simulation: demand array vs current quantity
export async function shortagePredictions(_req: Request, res: Response): Promise<void> {
  const meds = await Medicine.find({}).select('name drugCode quantity');
  // Mock demand over 7 days for demo; in real app, derive from transactions
  const results = meds.map((m) => {
    const demand = [5, 3, 6, 4, 5, 7, 3];
    let stock = m.quantity;
    let consecutiveDays = 0;
    for (const d of demand) {
      if (d > stock) consecutiveDays += 1; else consecutiveDays = 0;
      stock = Math.max(0, stock - d);
    }
    const shortage = consecutiveDays >= 3 || stock === 0;
    return {
      medicine: { id: m.id, name: m.name, drugCode: m.drugCode },
      shortage,
      reorderSuggestion: shortage ? Math.max(20 - stock, 10) : 0,
      projectedRemaining: stock,
    };
  });
  res.json(results);
}


