"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Wallet, Activity, Target } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell 
} from 'recharts';

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
];

const COLORS = ['#38bdf8', '#818cf8', '#fbbf24', '#f43f5e'];

const StatCard = ({ title, value, change, icon: Icon }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-md"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-white/5 rounded-2xl">
        <Icon size={24} className="text-accent-blue" />
      </div>
      <div className={`flex items-center gap-1 text-sm ${change > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
        {change > 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {Math.abs(change)}%
      </div>
    </div>
    <h3 className="text-slate-400 text-sm font-medium">{title}</h3>
    <p className="text-3xl font-bold mt-1 text-white">{value}</p>
  </motion.div>
);

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Portfolio Overview</h1>
          <p className="text-slate-400">Welcome back, your wealth operating system is optimized.</p>
        </div>
        <div className="flex gap-4">
            <div className="text-right">
                <span className="text-slate-500 text-sm block">Net Worth</span>
                <span className="text-2xl font-bold text-accent-gold">₹42.50 L</span>
            </div>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Equity" value="₹28.40 L" change={12.5} icon={TrendingUp} />
        <StatCard title="Mutual Funds" value="₹12.10 L" change={5.2} icon={Activity} />
        <StatCard title="Digital Gold" value="₹2.00 L" change={-0.8} icon={Target} />
        <StatCard title="Monthly Savings" value="₹85.0 K" change={8.4} icon={Wallet} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Growth Chart */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md">
          <h3 className="text-xl font-bold text-white mb-8">Growth Analytics</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Asset Allocation */}
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md">
          <h3 className="text-xl font-bold text-white mb-8">Allocation</h3>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Stocks', value: 65 },
                    { name: 'Mutual Funds', value: 25 },
                    { name: 'Gold', value: 10 }
                  ]}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
             <div className="flex justify-between items-center text-sm">
                 <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-accent-blue" /> Stocks</span>
                 <span className="font-bold">65%</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                 <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-accent-purple" /> Mutual Funds</span>
                 <span className="font-bold">25%</span>
             </div>
          </div>
        </div>

        {/* AI Intelligence Sidebar */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-md">
           <div className="flex items-center gap-2 mb-6">
              <Sparkles className="text-accent-blue" size={18} />
              <h3 className="text-lg font-bold text-white">AI Intel</h3>
           </div>
           <div className="space-y-4">
              <div className="p-4 bg-accent-blue/5 border border-accent-blue/10 rounded-2xl">
                 <p className="text-xs text-accent-blue font-bold uppercase mb-1">Signal</p>
                 <p className="text-sm text-slate-300">Portfolio Beta is lower than Nifty 50. You are currently in a defensive stance.</p>
              </div>
              <div className="p-4 bg-accent-gold/5 border border-accent-gold/10 rounded-2xl">
                 <p className="text-xs text-accent-gold font-bold uppercase mb-1">Observation</p>
                 <p className="text-sm text-slate-300">High overlap detected between your HDFC and Quant small-cap funds.</p>
              </div>
              <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium transition-all">
                 Ask Wealth AI
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
