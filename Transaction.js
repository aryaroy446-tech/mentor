const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  amount: { type: Number, required: true },
  type: { type: String, required: true, enum: ['income', 'expense'] },
  category: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true, default: Date.now },
}, {
  timestamps: true
});

module.exports = mongoose.model('Transaction', transactionSchema);
