"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, List, Globe, Filter } from 'lucide-react';

const MFCard = ({ amc, value, units, xirr }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-md"
  >
    <div className="flex justify-between items-center mb-6">
      <div className="flex items-center gap-3">
         <div className="w-10 h-10 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple font-bold">
            {amc[0]}
         </div>
         <h3 className="font-bold text-white">{amc}</h3>
      </div>
      <div className="text-right">
         <span className="text-emerald-400 font-bold">{xirr}% XIRR</span>
      </div>
    </div>
    
    <div className="space-y-4">
       <div className="flex justify-between">
          <span className="text-slate-500 text-sm">Value</span>
          <span className="font-bold">₹{value}</span>
       </div>
       <div className="flex justify-between">
          <span className="text-slate-500 text-sm">Units</span>
          <span className="font-bold">{units}</span>
       </div>
    </div>
  </motion.div>
);

export default function MutualFunds() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Mutual Fund Engine</h1>
          <p className="text-slate-400">Advanced grouping and AMC-level allocation tracking.</p>
        </div>
        <div className="flex gap-2">
            <button className="p-2 bg-white/5 rounded-lg border border-white/10 text-slate-400"><Filter size={20}/></button>
            <button className="p-2 bg-white/5 rounded-lg border border-white/10 text-slate-400"><List size={20}/></button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MFCard amc="HDFC Mutual Fund" value="4.50 L" units="1,240.5" xirr="15.8" />
        <MFCard amc="Mirae Asset" value="3.20 L" units="840.2" xirr="18.2" />
        <MFCard amc="Quant MF" value="2.10 L" units="120.4" xirr="24.5" />
      </div>

      <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md">
         <h3 className="text-xl font-bold text-white mb-6">Portfolio Health</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
                <div className="space-y-2">
                   <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Equity Exposure</span>
                      <span className="text-white">85%</span>
                   </div>
                   <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="bg-accent-blue h-full w-[85%]" />
                   </div>
                </div>
                <div className="space-y-2">
                   <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Debt Exposure</span>
                      <span className="text-white">15%</span>
                   </div>
                   <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="bg-accent-purple h-full w-[15%]" />
                   </div>
                </div>
            </div>
            <div className="flex items-center justify-center border-l border-white/5">
                <div className="text-center">
                    <p className="text-slate-500 text-sm">Portfolio Beta</p>
                    <p className="text-4xl font-bold text-accent-gold">0.92</p>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
}
