import mongoose from 'mongoose';

const purchaseOrderSchema = new mongoose.Schema({
  orderNo: { type: String, required: true, unique: true },
  supplier: { type: String, required: true },
  date: { type: Date, required: true },
  total: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Received', 'Cancelled'], default: 'Pending' },
}, { timestamps: true });

export default mongoose.model('PurchaseOrder', purchaseOrderSchema);
