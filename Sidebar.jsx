import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Target, MessageSquare, Settings, LogOut, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'AI Advisor', icon: MessageSquare, path: '/advisor' },
    { name: 'Goals', icon: Target, path: '/goals' }
  ];

  return (
    <div className="w-64 h-screen bg-dark-card border-r border-dark-border flex flex-col justify-between py-6 px-4">
      <div>
        <div className="flex items-center gap-2 mb-10 px-2">
          <Activity className="h-8 w-8 text-brand-cyan" />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-brand-blue">
            NexaFinance
          </span>
        </div>

        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-brand-blue/10 text-brand-blue border border-brand-blue/20'
                    : 'text-gray-400 hover:text-white hover:bg-dark-border/50'
                }`
              }
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div>
        <div className="mb-4 px-4 py-3 glass-card text-sm">
          <p className="text-gray-400">Logged in as:</p>
          <p className="font-semibold text-white truncate">{user?.name}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-xl transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
