import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Activity, User as UserIcon, Mail, Lock } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { 'Content-Type': 'application/json' } };
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const { data } = await axios.post(`${apiUrl}/api/auth/register`, { name, email, password }, config);
      login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen relative pt-20 pb-10">
      <div className="absolute inset-0 bg-dark-bg -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-purple/20 rounded-full blur-[100px] -z-10" />

      <div className="glass-card w-full max-w-md p-8 md:p-10 z-10">
        <div className="flex flex-col items-center mb-8">
           <Activity className="h-10 w-10 text-brand-purple mb-2" />
           <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-purple to-brand-cyan">
            Create Account
           </h2>
           <p className="text-gray-400 text-sm mt-2 text-center">Join NexaFinance Ai today</p>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-2 rounded-lg mb-6 text-sm">{error}</div>}

        <form onSubmit={handleRegister} className="space-y-6">
           <div>
             <label className="block text-gray-300 text-sm mb-2">Full Name</label>
             <div className="relative">
               <UserIcon className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
               <input 
                 type="text" 
                 required
                 className="w-full bg-dark-bg/50 border border-dark-border text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-brand-purple transition-colors"
                 placeholder="John Doe"
                 value={name}
                 onChange={(e) => setName(e.target.value)}
               />
             </div>
           </div>

           <div>
             <label className="block text-gray-300 text-sm mb-2">Email Address</label>
             <div className="relative">
               <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
               <input 
                 type="email" 
                 required
                 className="w-full bg-dark-bg/50 border border-dark-border text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-brand-purple transition-colors"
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
                 className="w-full bg-dark-bg/50 border border-dark-border text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-brand-purple transition-colors"
                 placeholder="••••••••"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
               />
             </div>
           </div>

           <button type="submit" className="w-full neon-button !bg-brand-purple mt-4 hover:shadow-[0_0_20px_rgba(139,92,246,0.6)]">
             Create Account
           </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-8">
           Already have an account? <Link to="/login" className="text-brand-purple hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
