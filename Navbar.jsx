import React from 'react';
import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="w-full h-20 px-8 flex items-center justify-between z-50 absolute top-0">
      <div className="flex items-center gap-2">
        <Activity className="h-8 w-8 text-brand-cyan" />
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-brand-blue">
          NexaFinance AI
        </span>
      </div>
      <div className="flex gap-4">
        <Link to="/login" className="neon-button-outline">
          Login
        </Link>
        <Link to="/register" className="neon-button">
          Get Started
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
