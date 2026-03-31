import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Advisor = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    { sender: 'ai', text: `Hello ${user?.name}! I am your AI Financial Advisor. How can I assist you with your finances today?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      // Fallback response for demo mode if backend is not running
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const { data } = await axios.post(`${apiUrl}/api/ai/chat`, { message: userMessage.text }, config).catch(() => ({ 
        data: { reply: "I see you're planning your finances. You could try reducing discretionary expenses to boost your monthly savings rate." }
      }));

      setMessages((prev) => [...prev, { sender: 'ai', text: data.reply }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [...prev, { sender: 'ai', text: "I'm having trouble connecting right now." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">AI Financial Advisor</h1>
        <p className="text-gray-400">Ask questions, get personalized advice, and plan your future.</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass-card flex-1 flex flex-col overflow-hidden relative"
      >
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key={idx} 
              className={`flex gap-4 max-w-[80%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-brand-blue/20 text-brand-blue' : 'bg-brand-purple/20 text-brand-purple'}`}>
                {msg.sender === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-lg backdrop-blur-md ${msg.sender === 'user' ? 'bg-brand-blue/10 text-brand-blue border border-brand-blue/20 rounded-tr-none' : 'bg-brand-purple/5 text-gray-300 border border-brand-purple/10 rounded-tl-none'}`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          {loading && (
            <div className="flex gap-4 max-w-[80%]">
              <div className="w-10 h-10 rounded-full bg-brand-purple/20 text-brand-purple flex items-center justify-center shrink-0">
                <Bot size={20} />
              </div>
              <div className="p-4 rounded-2xl bg-brand-purple/5 border border-brand-purple/10 rounded-tl-none flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-purple animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-brand-purple animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-2 h-2 rounded-full bg-brand-purple animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSend} className="p-4 border-t border-dark-border bg-dark-bg/50">
          <div className="relative flex items-center">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about budgeting, investing, or saving..."
              className="w-full bg-dark-card border border-dark-border text-white rounded-xl py-4 pl-6 pr-14 focus:outline-none focus:border-brand-purple transition-colors shadow-inner"
            />
            <button 
              type="submit" 
              disabled={loading || !input.trim()}
              className="absolute right-2 top-2 bottom-2 bg-brand-purple hover:bg-brand-purple/80 text-white p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Advisor;
