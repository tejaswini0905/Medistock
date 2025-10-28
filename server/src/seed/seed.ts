import { connectToDatabase } from '../config/db.js';
import { Medicine } from '../models/Medicine.js';

async function main(): Promise<void> {
  await connectToDatabase();
  await Medicine.deleteMany({});
  const now = new Date();
  const days = (n: number) => new Date(now.getTime() + n * 24 * 60 * 60 * 1000);
  const meds = [
    { name: 'Paracetamol 500mg', batchId: 'B001', drugCode: 'DRG001', quantity: 120, manufacturer: 'HealWell', category: 'Tablet', mfgDate: days(-120), expDate: days(200), location: 'Rack A1' },
    { name: 'Ibuprofen 200mg', batchId: 'B002', drugCode: 'DRG002', quantity: 80, manufacturer: 'MediCare', category: 'Tablet', mfgDate: days(-90), expDate: days(30), location: 'Rack A2' },
    { name: 'Amoxicillin 250mg', batchId: 'B003', drugCode: 'DRG003', quantity: 60, manufacturer: 'PharmaPlus', category: 'Capsule', mfgDate: days(-60), expDate: days(10), location: 'Rack A3' },
    { name: 'Cough Syrup', batchId: 'B004', drugCode: 'DRG004', quantity: 40, manufacturer: 'SyrupCo', category: 'Syrup', mfgDate: days(-200), expDate: days(5), location: 'Rack B1' },
    { name: 'Vitamin C 500mg', batchId: 'B005', drugCode: 'DRG005', quantity: 200, manufacturer: 'NutriLife', category: 'Tablet', mfgDate: days(-150), expDate: days(400), location: 'Rack B2' },
    { name: 'Insulin Injection', batchId: 'B006', drugCode: 'DRG006', quantity: 25, manufacturer: 'Injecta', category: 'Injection', mfgDate: days(-100), expDate: days(15), location: 'Rack C1' },
    { name: 'Antacid', batchId: 'B007', drugCode: 'DRG007', quantity: 95, manufacturer: 'DigestWell', category: 'Tablet', mfgDate: days(-50), expDate: days(180), location: 'Rack C2' },
    { name: 'Pain Relief Gel', batchId: 'B008', drugCode: 'DRG008', quantity: 50, manufacturer: 'ReliefCo', category: 'Gel', mfgDate: days(-80), expDate: days(60), location: 'Rack D1' },
    { name: 'Zinc 50mg', batchId: 'B009', drugCode: 'DRG009', quantity: 150, manufacturer: 'NutriLife', category: 'Tablet', mfgDate: days(-120), expDate: days(365), location: 'Rack D2' },
    { name: 'Electrolyte Solution', batchId: 'B010', drugCode: 'DRG010', quantity: 70, manufacturer: 'HydraPlus', category: 'Syrup', mfgDate: days(-30), expDate: days(90), location: 'Rack E1' },
  ];
  await Medicine.insertMany(meds);
  console.log('Seeded medicines:', meds.length);
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});


