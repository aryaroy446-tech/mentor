const asyncHandler = require('express-async-handler');
const Transaction = require('../models/Transaction');

// @desc    Get logged in user transactions
// @route   GET /api/transactions
// @access  Private
const getTransactions = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({ user: req.user.id }).sort({ date: -1 });
  res.json(transactions);
});

// @desc    Create new transaction
// @route   POST /api/transactions
// @access  Private
const addTransaction = asyncHandler(async (req, res) => {
  const { amount, type, category, description, date } = req.body;

  if (!amount || !type || !category || !description) {
    res.status(400);
    throw new Error('Please add all fields');
  }

  const transaction = await Transaction.create({
    user: req.user.id,
    amount,
    type,
    category,
    description,
    date: date || Date.now()
  });

  res.status(201).json(transaction);
});

// @desc    Delete transaction
// @route   DELETE /api/transactions/:id
// @access  Private
const deleteTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findById(req.params.id);

  if (!transaction) {
    res.status(400);
    throw new Error('Transaction not found');
  }

  if (transaction.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }

  await Transaction.findByIdAndDelete(req.params.id);

  res.status(200).json({ id: req.params.id });
});

module.exports = {
  getTransactions,
  addTransaction,
  deleteTransaction
};
