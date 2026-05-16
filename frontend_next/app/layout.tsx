"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  BarChart3, 
  PieChart, 
  Coins, 
  Receipt, 
  Sparkles, 
  Settings,
  RefreshCw
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SidebarItem = ({ icon: Icon, label, href, active }: any) => (
  <Link href={href}>
    <motion.div 
      whileHover={{ scale: 1.05, x: 5 }}
      whileTap={{ scale: 0.95 }}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
        active ? 'bg-accent-blue/10 text-accent-blue' : 'text-slate-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </motion.div>
  </Link>
);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <html lang="en">
      <body className="bg-background text-slate-200 overflow-hidden">
        <div className="flex h-screen w-screen p-4 gap-4">
          {/* Sidebar */}
          <motion.aside 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="w-64 bg-card/50 backdrop-blur-xl border border-white/5 rounded-3xl p-6 flex flex-col gap-8"
          >
            <div className="flex items-center gap-3 px-2">
              <div className="w-10 h-10 bg-gradient-to-br from-accent-blue to-accent-purple rounded-xl flex items-center justify-center">
                <Sparkles className="text-white" size={24} />
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                Finance OS
              </h1>
            </div>

            <nav className="flex flex-col gap-2 flex-1">
              <SidebarItem icon={LayoutDashboard} label="Dashboard" href="/" active={pathname === '/'} />
              <SidebarItem icon={BarChart3} label="Stocks" href="/stocks" active={pathname === '/stocks'} />
              <SidebarItem icon={PieChart} label="Mutual Funds" href="/mutual-funds" active={pathname === '/mutual-funds'} />
              <SidebarItem icon={Coins} label="Gold" href="/gold" active={pathname === '/gold'} />
              <SidebarItem icon={Receipt} label="Expenses" href="/expenses" active={pathname === '/expenses'} />
              <SidebarItem icon={Sparkles} label="AI Insights" href="/insights" active={pathname === '/insights'} />
            </nav>

            <div className="pt-4 border-t border-white/5">
              <SidebarItem icon={Settings} label="Settings" href="/settings" active={pathname === '/settings'} />
            </div>
          </motion.aside>

          {/* Main Content */}
          <main className="flex-1 bg-card/20 backdrop-blur-sm border border-white/5 rounded-3xl overflow-y-auto relative">
            <div className="p-8">
              {children}
            </div>
            
            {/* Glassy Sync Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              className="fixed bottom-10 right-10 w-14 h-14 bg-accent-blue rounded-full flex items-center justify-center shadow-2xl shadow-accent-blue/40"
            >
              <RefreshCw size={24} className="text-white" />
            </motion.button>
          </main>
        </div>
      </body>
    </html>
  );
}
