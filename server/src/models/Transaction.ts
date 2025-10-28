import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface TransactionDocument extends Document {
  medicineId: Types.ObjectId;
  date: Date;
  quantityUsed: number;
  remainingStock: number;
  status: 'normal' | 'shortage' | 'expired';
  createdAt: Date;
  updatedAt: Date;
}

const transactionSchema = new Schema<TransactionDocument>(
  {
    medicineId: { type: Schema.Types.ObjectId, ref: 'Medicine', required: true },
    date: { type: Date, required: true },
    quantityUsed: { type: Number, required: true, min: 0 },
    remainingStock: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ['normal', 'shortage', 'expired'], required: true },
  },
  { timestamps: true }
);

transactionSchema.index({ medicineId: 1, date: -1 });

export const Transaction: Model<TransactionDocument> =
  mongoose.models.Transaction || mongoose.model<TransactionDocument>('Transaction', transactionSchema);


