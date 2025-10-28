import type { Request, Response } from 'express';
import { Medicine } from '../models/Medicine.js';
import { MinHeap } from '../utils/minHeap.js';

export async function expiringSoon(req: Request, res: Response): Promise<void> {
  const days = Number((req.query.days as string) ?? '30');
  const now = new Date();
  const threshold = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

  const meds = await Medicine.find({ expDate: { $lte: threshold } });
  const heap = new MinHeap<typeof meds[number]>((a, b) => a.expDate.getTime() - b.expDate.getTime());
  meds.forEach((m) => heap.push(m));
  const ordered: typeof meds = [] as any;
  while (heap.size()) ordered.push(heap.pop()!);

  const withColor = ordered.map((m) => {
    const status = m.expDate < now ? 'red' : m.expDate <= threshold ? 'orange' : 'green';
    return { ...m.toObject(), status };
  });
  res.json(withColor);
}


