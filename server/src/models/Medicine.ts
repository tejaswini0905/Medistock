import mongoose, { Schema, Document, Model } from 'mongoose';

export interface MedicineDocument extends Document {
  name: string;
  batchId: string;
  drugCode: string;
  quantity: number;
  manufacturer: string;
  category: string;
  mfgDate: Date;
  expDate: Date;
  location: string;
  createdAt: Date;
  updatedAt: Date;
}

const medicineSchema = new Schema<MedicineDocument>(
  {
    name: { type: String, required: true, trim: true },
    batchId: { type: String, required: true, trim: true },
    drugCode: { type: String, required: true, unique: true, trim: true },
    quantity: { type: Number, required: true, min: 0 },
    manufacturer: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    mfgDate: { type: Date, required: true },
    expDate: { type: Date, required: true },
    location: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

medicineSchema.index({ name: 1 });
medicineSchema.index({ category: 1 });
medicineSchema.index({ expDate: 1 });
medicineSchema.index({ drugCode: 1 }, { unique: true });

export const Medicine: Model<MedicineDocument> =
  mongoose.models.Medicine || mongoose.model<MedicineDocument>('Medicine', medicineSchema);


