const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  items: [
    {
      productId: { type: String },
      name: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true }
    }
  ],
  totalAmount: { type: Number, required: true },
  paymentStatus: { type: String, default: 'Paid' },
  orderStatus: { type: String, default: 'Processing' },
  transactionId: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
