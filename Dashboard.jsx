import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Wallet, ArrowDownRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#3B82F6', '#8B5CF6', '#06B6D4', '#10B981', '#EF4444'];

const Dashboard = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        // In real app, we'd fetch actual data. Using mock for demo if backend isn't up
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const { data: txData } = await axios.get(`${apiUrl}/api/transactions`, config).catch(() => ({ data: getMockTransactions() }));
        const { data: insightsData } = await axios.get(`${apiUrl}/api/ai/insights`, config).catch(() => ({ data: getMockInsights() }));
        
        setTransactions(txData);
        setInsights(insightsData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const getMockTransactions = () => [
    { _id: '1', date: '2023-10-01', type: 'income', amount: 80000, category: 'Salary', description: 'Tech Corp' },
    { _id: '2', date: '2023-10-02', type: 'expense', amount: 20000, category: 'Rent', description: 'Apartment rent' },
    { _id: '3', date: '2023-10-05', type: 'expense', amount: 5000, category: 'Dining', description: 'Pizza & Drinks' },
    { _id: '4', date: '2023-10-10', type: 'expense', amount: 3000, category: 'Groceries', description: 'Supermarket' }
  ];

  const getMockInsights = () => [
    { _id: '1', type: 'Suggestion', message: 'Dining makes up over 30% of your expenses. Cooking at home could save you a significant amount.' },
    { _id: '2', type: 'Warning', message: 'You have spent over 80% of your monthly income. Consider minimizing non-essential expenses.' }
  ];

  // Calculate stats
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalExpense;

  // Chart Data preparation
  const expenseByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
    
  const pieData = Object.keys(expenseByCategory).map(key => ({ name: key, value: expenseByCategory[key] }));

  const lineData = transactions
    .slice()
    .reverse()
    .map(t => ({
      name: new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      amount: t.type === 'expense' ? t.amount : 0
    }));

  if (loading) return <div className="flex h-full items-center justify-center">Loading dashboard...</div>;

  return (
    <div className="p-8 pb-20 max-w-7xl mx-auto h-full overflow-y-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user?.name}</h1>
        <p className="text-gray-400">Here is your financial overview for this month.</p>
      </motion.div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4 text-gray-400">
            <Wallet className="w-5 h-5 text-brand-blue" /> <span className="text-sm font-medium">Total Balance</span>
          </div>
          <h2 className="text-4xl font-bold text-white">${balance.toLocaleString()}</h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass-card p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4 text-gray-400">
            <ArrowDownRight className="w-5 h-5 text-brand-cyan" /> <span className="text-sm font-medium">Total Income</span>
          </div>
          <h2 className="text-4xl font-bold text-brand-cyan">+${totalIncome.toLocaleString()}</h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="glass-card p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4 text-gray-400">
            <ArrowUpRight className="w-5 h-5 text-brand-purple" /> <span className="text-sm font-medium">Total Expense</span>
          </div>
          <h2 className="text-4xl font-bold text-brand-purple">-${totalExpense.toLocaleString()}</h2>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Line Chart */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-6">Spending Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#1E293B', color: 'white' }} />
                <Line type="monotone" dataKey="amount" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 4, fill: '#8B5CF6' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* AI Insights Panel */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 flex flex-col h-full">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></div>
            <h3 className="text-lg font-semibold text-white">AI Insights</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {insights.map((insight) => (
              <div key={insight._id} className="p-4 rounded-xl bg-dark-bg/50 border border-dark-border/50 text-sm">
                <div className={`text-xs font-bold mb-1 ${insight.type === 'Warning' ? 'text-brand-purple' : 'text-brand-cyan'}`}>
                  {insight.type.toUpperCase()}
                </div>
                <p className="text-gray-300 leading-relaxed">{insight.message}</p>
              </div>
            ))}
            {insights.length === 0 && <p className="text-gray-500 text-sm text-center py-4">No new insights generated yet.</p>}
          </div>
        </motion.div>
      </div>

      {/* Bottom Section: Transactions & Pie */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Pie Chart */}
         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 flex flex-col items-center">
            <h3 className="text-lg w-full font-semibold text-white mb-2">Expenses by Category</h3>
            <div className="h-48 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#1E293B', color: 'white' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="w-full flex flex-wrap gap-2 mt-4 justify-center">
               {pieData.map((entry, idx) => (
                 <div key={idx} className="flex items-center gap-1 text-xs text-gray-400">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                    {entry.name}
                 </div>
               ))}
            </div>
         </motion.div>

         {/* Transactions List */}
         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-6">Recent Transactions</h3>
            <div className="space-y-4">
               {transactions.slice(0, 5).map(t => (
                 <div key={t._id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                       <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${t.type === 'income' ? 'bg-brand-cyan/20 text-brand-cyan' : 'bg-brand-purple/20 text-brand-purple'}`}>
                         {t.type === 'income' ? <ArrowDownRight className="w-5 h-5"/> : <ArrowUpRight className="w-5 h-5"/>}
                       </div>
                       <div>
                         <p className="text-sm font-semibold text-white">{t.description}</p>
                         <p className="text-xs text-gray-500">{t.category} • {new Date(t.date).toLocaleDateString()}</p>
                       </div>
                    </div>
                    <div className={`font-semibold ${t.type === 'income' ? 'text-brand-cyan' : 'text-white'}`}>
                      {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                    </div>
                 </div>
               ))}
               {transactions.length === 0 && <p className="text-center text-gray-500 py-4">No transactions found.</p>}
            </div>
         </motion.div>
      </div>

    </div>
  );
};

export default Dashboard;
