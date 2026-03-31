import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Activity, Mail, Lock } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { 'Content-Type': 'application/json' } };
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const { data } = await axios.post(`${apiUrl}/api/auth/login`, { email, password }, config);
      login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen relative pt-20">
      <div className="absolute inset-0 bg-dark-bg -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-blue/20 rounded-full blur-[100px] -z-10" />

      <div className="glass-card w-full max-w-md p-8 md:p-10 z-10">
        <div className="flex flex-col items-center mb-8">
           <Activity className="h-10 w-10 text-brand-cyan mb-2" />
           <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-brand-blue">
            Welcome Back
           </h2>
           <p className="text-gray-400 text-sm mt-2 text-center">Login to sync your financial data</p>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-2 rounded-lg mb-6 text-sm">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-6">
           <div>
             <label className="block text-gray-300 text-sm mb-2">Email Address</label>
             <div className="relative">
               <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
               <input 
                 type="email" 
                 required
                 className="w-full bg-dark-bg/50 border border-dark-border text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-brand-blue transition-colors"
                 placeholder="name@example.com"
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
               />
             </div>
           </div>

           <div>
             <label className="block text-gray-300 text-sm mb-2">Password</label>
             <div className="relative">
               <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
               <input 
                 type="password" 
                 required
                 className="w-full bg-dark-bg/50 border border-dark-border text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-brand-blue transition-colors"
                 placeholder="••••••••"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
               />
             </div>
           </div>

           <button type="submit" className="w-full neon-button mt-4">
             Sign In
           </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-8">
           Don't have an account? <Link to="/register" className="text-brand-cyan hover:underline">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
