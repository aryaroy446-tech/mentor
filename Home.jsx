import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TrendingUp, ShieldCheck, Zap, ArrowRight, BrainCircuit } from 'lucide-react';

const Home = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center relative min-h-screen pt-20">
      
      {/* Background dynamic glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-purple/20 rounded-full blur-[120px] -z-10" />

      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center px-4 max-w-4xl mt-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-brand-cyan/30 text-brand-cyan text-sm mb-6">
          <BrainCircuit className="h-4 w-4" />
          <span>Next-Gen Financial Intelligence</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 mt-4 leading-tight">
          Smart Finance Decisions <br/>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple">
            Powered by AI
          </span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Track expenses, predict future trends, and get personalized robotic fiduciary advice instantly.
        </p>

        <div className="flex gap-6 justify-center">
          <Link to="/register" className="neon-button flex items-center gap-2">
            Start For Free <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/demo" className="neon-button-outline">
            View Live Demo
          </Link>
        </div>
      </motion.div>

      {/* Feature Cards Setup */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full px-8 mt-32 mb-20"
      >
        <div className="glass-card p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
          <div className="h-14 w-14 bg-brand-cyan/20 rounded-2xl flex items-center justify-center mb-6 text-brand-cyan">
            <TrendingUp className="h-7 w-7" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">AI Spending Analysis</h3>
          <p className="text-gray-400 text-sm">Automatically categorizes your expenses and identifies anomalies before they drain your wallet.</p>
        </div>
        
        <div className="glass-card p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden text-brand-purple">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/10 to-transparent opacity-50"></div>
          <div className="h-14 w-14 bg-brand-purple/20 rounded-2xl flex items-center justify-center mb-6 text-brand-purple z-10">
            <Zap className="h-7 w-7" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-3 z-10">Smart Predictions</h3>
          <p className="text-gray-400 text-sm z-10">Forecast your financial future based on historic spending patterns and current inflation metrics.</p>
        </div>

        <div className="glass-card p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 text-brand-green">
          <div className="h-14 w-14 bg-brand-green/20 rounded-2xl flex items-center justify-center mb-6 text-brand-green">
             <ShieldCheck className="h-7 w-7" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Automated Goals</h3>
          <p className="text-gray-400 text-sm">Set a target. Sit back. The AI will advise your monthly inputs needed to safely reach it on time.</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
