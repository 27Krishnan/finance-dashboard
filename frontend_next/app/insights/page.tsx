"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, AlertTriangle, Lightbulb, Zap, TrendingUp, ShieldAlert } from 'lucide-react';

const InsightCard = ({ title, description, impact, type, icon: Icon }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md relative overflow-hidden"
  >
    <div className={`absolute top-0 left-0 w-1 h-full ${type === 'alert' ? 'bg-rose-500' : 'bg-accent-blue'}`} />
    
    <div className="flex gap-6">
       <div className={`p-4 rounded-2xl ${type === 'alert' ? 'bg-rose-500/10 text-rose-500' : 'bg-accent-blue/10 text-accent-blue'}`}>
          <Icon size={28} />
       </div>
       <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
             <h3 className="text-xl font-bold text-white">{title}</h3>
             <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-bold text-slate-400 uppercase tracking-wider">
                {impact}
             </span>
          </div>
          <p className="text-slate-400 leading-relaxed">{description}</p>
          
          <div className="mt-6 flex gap-4">
             <button className="text-sm font-bold text-accent-blue hover:underline">View Details</button>
             <button className="text-sm font-bold text-slate-500 hover:text-white">Dismiss</button>
          </div>
       </div>
    </div>
  </motion.div>
);

export default function AIInsights() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-gradient-to-br from-accent-blue to-accent-purple rounded-2xl">
           <Zap className="text-white" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-white mb-1">AI Intelligence</h1>
          <p className="text-slate-400">Deep pattern recognition and portfolio optimization alerts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <InsightCard 
          title="Sector Overexposure" 
          description="Your portfolio has 45% exposure to Financial Services. A correction in the banking sector could impact your net worth significantly. Consider diversifying into Pharma or FMCG."
          impact="High Risk"
          type="alert"
          icon={ShieldAlert}
        />
        
        <InsightCard 
          title="Mutual Fund Overlap" 
          description="HDFC Top 100 and ICICI Bluechip share 68% of the same underlying stocks. You are paying double expense ratios for virtually the same performance. We suggest consolidating."
          impact="Efficiency"
          type="info"
          icon={Lightbulb}
        />

        <InsightCard 
          title="Expense Spike Detected" 
          description="Dining expenses have increased by 32% this month compared to your 3-month average. We detected 4 high-value transactions at premium restaurants."
          impact="Budget"
          type="alert"
          icon={AlertTriangle}
        />

        <InsightCard 
          title="Rebalancing Opportunity" 
          description="Equity performance has shifted your target allocation of 60/40 to 72/28. It might be a good time to book some profits and shift to Debt/Gold to maintain your risk profile."
          impact="Strategy"
          type="info"
          icon={TrendingUp}
        />
      </div>

      {/* Futuristic Summary Box */}
      <div className="p-8 bg-gradient-to-r from-accent-blue/10 to-accent-purple/10 border border-white/5 rounded-3xl">
         <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-accent-blue" size={20} />
            <h3 className="text-lg font-bold text-white">AI Wealth Summary</h3>
          </div>
          <p className="text-slate-300 italic">
            "Your overall portfolio health is 8.4/10. Savings rate is optimal at 35%. 
            Wealth projection: You are on track to achieve your target retirement corpus of ₹5Cr in 12.5 years."
          </p>
      </div>
    </div>
  );
}
