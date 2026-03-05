import mongoose from 'mongoose';

const grnSchema = new mongoose.Schema({
  grnNo: { type: String, required: true, unique: true },
  poNo: { type: String, required: true },
  supplier: { type: String, required: true },
  date: { type: Date, required: true },
  items: { type: String, required: true },
  receivedBy: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model('GRN', grnSchema);
