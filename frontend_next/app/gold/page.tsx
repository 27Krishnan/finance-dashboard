"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CircleDollarSign, Landmark, Coins } from 'lucide-react';

const GoldCard = ({ title, value, qty, type, icon: Icon }: any) => (
  <motion.div 
    whileHover={{ scale: 1.05 }}
    className="bg-gradient-to-br from-white/10 to-white/5 border border-accent-gold/20 p-8 rounded-3xl relative"
  >
    <div className="absolute top-4 right-4 text-accent-gold opacity-30">
        <Icon size={48} />
    </div>
    <h3 className="text-slate-400 font-medium mb-1">{title}</h3>
    <p className="text-4xl font-bold text-white mb-6">₹{value}</p>
    
    <div className="flex gap-8">
        <div>
            <span className="text-slate-500 text-xs block">Quantity</span>
            <span className="text-white font-medium">{qty}</span>
        </div>
        <div>
            <span className="text-slate-500 text-xs block">Type</span>
            <span className="text-accent-gold font-medium">{type}</span>
        </div>
    </div>
  </motion.div>
);

export default function Gold() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Bullion Vault</h1>
        <p className="text-slate-400">Tracking digital gold, SGBs, and ETFs with real-time valuation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <GoldCard title="Digital Gold" value="45,000" qty="6.4g" type="Physical Backed" icon={CircleDollarSign} />
        <GoldCard title="Sovereign Gold Bonds" value="1,25,000" qty="18 units" type="Interest Bearing" icon={Landmark} />
        <GoldCard title="Gold ETFs" value="30,000" qty="450 units" type="Liquid" icon={Coins} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md">
            <h3 className="text-xl font-bold text-white mb-6">Historical Returns</h3>
            <div className="h-64 bg-accent-gold/5 rounded-2xl flex items-center justify-center border border-accent-gold/10">
                <span className="text-accent-gold/50 italic">Chart: Gold Price vs Your Acquisition</span>
            </div>
         </div>
         
         <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md">
            <h3 className="text-xl font-bold text-white mb-6">Benefits Overview</h3>
            <div className="space-y-4">
                {[
                  { label: 'Annual Interest (SGB)', value: '₹2,450' },
                  { label: 'Tax Advantage', value: 'LTCG Exempt' },
                  { label: 'Storage Cost', value: 'Zero' }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-slate-400">{item.label}</span>
                    <span className="text-accent-gold font-bold">{item.value}</span>
                  </div>
                ))}
            </div>
         </div>
      </div>
    </div>
  );
}
