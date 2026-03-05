import mongoose from 'mongoose';

const salesOrderSchema = new mongoose.Schema({
  orderNo: { type: String, required: true, unique: true },
  customer: { type: String, required: true },
  date: { type: Date, required: true },
  total: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Completed', 'Cancelled'], default: 'Pending' },
}, { timestamps: true });

export default mongoose.model('SalesOrder', salesOrderSchema);
