"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, ShieldCheck } from 'lucide-react';

const BrokerCard = ({ name, value, pnl, holdings, logoColor }: any) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-md relative overflow-hidden"
  >
    <div className={`absolute top-0 right-0 w-32 h-32 ${logoColor} opacity-10 blur-3xl rounded-full -mr-10 -mt-10`} />
    
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-xl font-bold text-white flex items-center gap-2">
        <ShieldCheck className="text-accent-blue" size={20} />
        {name}
      </h3>
      <motion.button whileHover={{ rotate: 45 }}>
        <ExternalLink size={18} className="text-slate-400" />
      </motion.button>
    </div>

    <div className="grid grid-cols-2 gap-4 mb-6">
      <div>
        <span className="text-slate-500 text-xs block mb-1">Value</span>
        <span className="text-2xl font-bold text-white">₹{value}</span>
      </div>
      <div className="text-right">
        <span className="text-slate-500 text-xs block mb-1">Total PnL</span>
        <span className={`text-xl font-bold ${pnl > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
          {pnl > 0 ? '+' : ''}{pnl}%
        </span>
      </div>
    </div>

    <div className="space-y-3">
      <div className="flex justify-between text-sm py-2 border-b border-white/5">
        <span className="text-slate-400">Total Holdings</span>
        <span className="font-bold">{holdings}</span>
      </div>
    </div>
  </motion.div>
);

export default function Stocks() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Equity Intelligence</h1>
        <p className="text-slate-400">Consolidated analytics across all your broker accounts.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <BrokerCard name="Zerodha" value="12.40 L" pnl={18.5} holdings={24} logoColor="bg-blue-500" />
        <BrokerCard name="Angel One" value="8.20 L" pnl={12.2} holdings={12} logoColor="bg-orange-500" />
        <BrokerCard name="Fyers" value="4.15 L" pnl={-2.4} holdings={8} logoColor="bg-green-500" />
        <BrokerCard name="ICICI Direct" value="3.65 L" pnl={5.8} holdings={5} logoColor="bg-red-500" />
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/5 text-slate-400 text-sm">
              <th className="px-6 py-4">Instrument</th>
              <th className="px-6 py-4">Qty</th>
              <th className="px-6 py-4">Avg. Price</th>
              <th className="px-6 py-4">LTP</th>
              <th className="px-6 py-4">PnL</th>
              <th className="px-6 py-4">Allocation</th>
            </tr>
          </thead>
          <tbody className="text-slate-200">
            {[1,2,3,4,5].map((i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-medium text-white">RELIANCE</td>
                <td className="px-6 py-4">120</td>
                <td className="px-6 py-4">₹2,340.00</td>
                <td className="px-6 py-4">₹2,950.00</td>
                <td className="px-6 py-4 text-emerald-400">+26.1%</td>
                <td className="px-6 py-4">
                  <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="bg-accent-blue h-full w-2/3" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
