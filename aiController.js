const asyncHandler = require('express-async-handler');
const Insight = require('../models/Insight');
const Transaction = require('../models/Transaction');

// @desc    Get AI Insights
// @route   GET /api/ai/insights
// @access  Private
const getInsights = asyncHandler(async (req, res) => {
  const insights = await Insight.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(insights);
});

// @desc    Generate new AI Insights (Simulated Engine)
// @route   POST /api/ai/generate
// @access  Private
const generateInsights = asyncHandler(async (req, res) => {
  // Mock AI Engine Logic based on user transactions
  const transactions = await Transaction.find({ user: req.user.id });

  let totalExpense = 0;
  let diningExpense = 0;

  transactions.forEach(t => {
    if (t.type === 'expense') {
      totalExpense += t.amount;
      if (t.category.toLowerCase() === 'dining') diningExpense += t.amount;
    }
  });

  const generatedInsights = [];

  if (totalExpense > req.user.monthlyIncome * 0.8 && req.user.monthlyIncome > 0) {
    generatedInsights.push({
      user: req.user.id,
      type: 'Warning',
      message: 'You have spent over 80% of your monthly income. Consider minimizing non-essential expenses.'
    });
  }

  if (diningExpense > totalExpense * 0.3) {
    generatedInsights.push({
      user: req.user.id,
      type: 'Suggestion',
      message: 'Dining makes up over 30% of your expenses. Cooking at home could save you a significant amount.'
    });
  }

  if (generatedInsights.length === 0) {
    generatedInsights.push({
      user: req.user.id,
      type: 'Praise',
      message: 'Your spending habits look healthy based on recent data. Keep it up!'
    });
  }

  // Clear old unread insights to avoid clutter
  await Insight.deleteMany({ user: req.user.id });
  const savedInsights = await Insight.insertMany(generatedInsights);
  
  res.status(201).json(savedInsights);
});

// @desc    Simulate Chat Advisor
// @route   POST /api/ai/chat
// @access  Private
const chatAdvisor = asyncHandler(async (req, res) => {
  const { message } = req.body;

  // Simple rule-based chatbot for MVP
  const lowerMsg = message ? message.toLowerCase() : '';
  let reply = "I'm your AI advisor. How can I help you regarding your finances today?";

  if (lowerMsg.includes('save') || lowerMsg.includes('saving')) {
    reply = "To save more, start by tracking all small expenses. Look at your 'Dining' and 'Entertainment' categories. Can you reduce them by 20% next month?";
  } else if (lowerMsg.includes('invest') || lowerMsg.includes('investment')) {
    reply = "Before investing, ensure you have an emergency fund covering 3-6 months of expenses. Then consider low-cost index funds or ETFs for long-term growth.";
  } else if (lowerMsg.includes('budget') || lowerMsg.includes('expense')) {
    reply = "A good budget rule is 50/30/20: 50% needs, 30% wants, 20% savings. Check your dashboard to see how your current spending aligns with this.";
  } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
    reply = "Hello! I am your AI Financial Advisor. Request a dashboard review or ask me about saving, investing, and budgeting!";
  }

  // Return the simulated reply with a slight delay to mock AI computation
  setTimeout(() => {
    res.json({ reply });
  }, 1000);
});

module.exports = {
  getInsights,
  generateInsights,
  chatAdvisor
};
