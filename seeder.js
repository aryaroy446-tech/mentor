const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const Goal = require('../models/Goal');
const Insight = require('../models/Insight');

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const importData = async () => {
  try {
    await User.deleteMany();
    await Transaction.deleteMany();
    await Goal.deleteMany();
    await Insight.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('123456', salt);

    const createdUsers = await User.insertMany([
      {
        name: 'Demo User',
        email: 'demo@demo.com',
        password: password,
        monthlyIncome: 80000,
        currency: 'INR'
      }
    ]);

    const demoUser = createdUsers[0]._id;

    // Sample Transactions
    await Transaction.insertMany([
      { user: demoUser, amount: 80000, type: 'income', category: 'Salary', description: 'Tech Corp', date: new Date('2023-10-01') },
      { user: demoUser, amount: 20000, type: 'expense', category: 'Rent', description: 'Apartment rent', date: new Date('2023-10-02') },
      { user: demoUser, amount: 5000, type: 'expense', category: 'Dining', description: 'Pizza & Drinks', date: new Date('2023-10-05') },
      { user: demoUser, amount: 3000, type: 'expense', category: 'Groceries', description: 'Supermarket', date: new Date('2023-10-10') },
      { user: demoUser, amount: 12000, type: 'expense', category: 'Dining', description: 'Fine Dining Weekend', date: new Date('2023-10-12') },
      { user: demoUser, amount: 4000, type: 'expense', category: 'Utilities', description: 'Electricity & Internet', date: new Date('2023-10-15') }
    ]);

    // Sample Goals
    await Goal.insertMany([
      { user: demoUser, title: 'Buy a Car', targetAmount: 500000, currentAmount: 150000, deadline: new Date('2025-12-01') },
      { user: demoUser, title: 'Emergency Fund', targetAmount: 200000, currentAmount: 80000, deadline: new Date('2024-06-01') }
    ]);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  // Add clear data logic if needed
  process.exit();
} else {
  importData();
}
