"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Coffee, Car, Home, Plus } from 'lucide-react';

const CategoryCard = ({ category, amount, icon: Icon, color }: any) => (
  <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-md">
    <div className="flex items-center gap-4">
       <div className={`p-4 rounded-2xl ${color} bg-opacity-20 text-white`}>
          <Icon size={24} />
       </div>
       <div>
          <span className="text-slate-500 text-sm block">{category}</span>
          <span className="text-xl font-bold text-white">₹{amount}</span>
       </div>
    </div>
  </div>
);

export default function Expenses() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Expense Intelligence</h1>
          <p className="text-slate-400">Automated categorization from bank statements and SMS.</p>
        </div>
        <button className="bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-xl border border-white/10 flex items-center gap-2 transition-all">
            <Plus size={20} /> Add Expense
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <CategoryCard category="Shopping" amount="12,450" icon={ShoppingBag} color="bg-pink-500" />
        <CategoryCard category="Food & Drink" amount="8,200" icon={Coffee} color="bg-orange-500" />
        <CategoryCard category="Transport" amount="4,150" icon={Car} color="bg-blue-500" />
        <CategoryCard category="Rent & Utils" amount="45,000" icon={Home} color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <h3 className="text-xl font-bold text-white mb-6">Recent Transactions</h3>
            <div className="space-y-4">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                          <ShoppingBag className="text-slate-400" />
                       </div>
                       <div>
                          <p className="text-white font-medium">Amazon India</p>
                          <p className="text-slate-500 text-xs">Electronics • May 14, 2026</p>
                       </div>
                    </div>
                    <span className="text-white font-bold">- ₹2,450.00</span>
                  </div>
                ))}
            </div>
         </div>

         <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <h3 className="text-xl font-bold text-white mb-6">Monthly Trend</h3>
            <div className="space-y-6">
               {[
                 { month: 'May', amount: 65000, active: true },
                 { month: 'Apr', amount: 58000, active: false },
                 { month: 'Mar', amount: 72000, active: false },
               ].map((m, idx) => (
                 <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-sm">
                       <span className={m.active ? 'text-white font-bold' : 'text-slate-500'}>{m.month}</span>
                       <span className="text-white">₹{m.amount.toLocaleString()}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: `${(m.amount/80000)*100}%` }}
                         className={`h-full ${m.active ? 'bg-accent-blue' : 'bg-slate-700'}`} 
                       />
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
