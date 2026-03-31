const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  title: { type: String, required: true },
  targetAmount: { type: Number, required: true },
  currentAmount: { type: Number, required: true, default: 0 },
  deadline: { type: Date, required: true },
  status: { type: String, default: 'active', enum: ['active', 'reached', 'failed'] }
}, {
  timestamps: true
});

module.exports = mongoose.model('Goal', goalSchema);
