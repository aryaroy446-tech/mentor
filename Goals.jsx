import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Target, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Goals = () => {
  const { user } = useAuth();
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const { data } = await axios.get(`${apiUrl}/api/goals`, config).catch(() => ({ data: getMockGoals() }));
        setGoals(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchGoals();
  }, [user]);

  const getMockGoals = () => [
    { _id: '1', title: 'Buy a Car', targetAmount: 500000, currentAmount: 150000, deadline: '2025-12-01T00:00:00.000Z' },
    { _id: '2', title: 'Emergency Fund', targetAmount: 200000, currentAmount: 180000, deadline: '2024-06-01T00:00:00.000Z' }
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto h-full overflow-y-auto">
      <div className="flex justify-between items-end mb-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-3xl font-bold text-white mb-2">Financial Goals</h1>
          <p className="text-gray-400">Track and manage your saving targets.</p>
        </motion.div>
        <motion.button 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          className="neon-button-outline flex items-center gap-2"
        >
          <Plus size={20} /> New Goal
        </motion.button>
      </div>

      {loading ? (
        <div>Loading goals...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {goals.map((goal, idx) => {
            const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={goal._id} 
                className="glass-card p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-brand-cyan/20 text-brand-cyan flex items-center justify-center">
                      <Target size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{goal.title}</h3>
                      <p className="text-xs text-gray-400">Target Date: {new Date(goal.deadline).toLocaleDateString()}</p>
                    </div>
                  </div>
                  {progress >= 100 && (
                    <div className="text-brand-green bg-brand-green/20 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <CheckCircle size={14} /> Reached
                    </div>
                  )}
                </div>

                <div className="mt-6 mb-2 flex justify-between text-sm font-medium">
                  <span className="text-gray-300">₹{goal.currentAmount.toLocaleString()} Saved</span>
                  <span className="text-gray-500">₹{goal.targetAmount.toLocaleString()} Goal</span>
                </div>

                {/* Progress Bar container */}
                <div className="w-full h-3 bg-dark-bg/80 rounded-full overflow-hidden shadow-inner border border-dark-border/50">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full rounded-full ${progress >= 100 ? 'bg-brand-green' : 'bg-gradient-to-r from-brand-cyan to-brand-blue'}`}
                  ></motion.div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-dark-border/50 text-xs text-gray-500 text-center">
                  {progress >= 100 ? 'Congratulations, goal completed!' : `${(100 - progress).toFixed(1)}% remaining to reach your target.`}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Goals;
