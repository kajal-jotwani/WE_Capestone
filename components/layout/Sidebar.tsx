"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Search, Wand2, MessageSquare, ShieldCheck } from "lucide-react";

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { name: 'Browse Schemes', icon: Search, href: '/schemes' },
  { name: 'Check Eligibility', icon: Wand2, href: '/wizard' },
  { name: 'AI Assistant', icon: MessageSquare, href: '/assistant' },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-slate-900 h-screen fixed left-0 top-0 text-slate-300 p-6 flex flex-col border-r border-slate-800 z-50">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="bg-emerald-500 p-2 rounded-lg">
          <ShieldCheck className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">CivicStack</h1>
      </div>
      
      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href} 
              className={`flex items-center gap-3 p-3 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-emerald-600/10 text-emerald-400' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : 'group-hover:text-emerald-400'}`} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      
      <div className="mt-auto p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
        <p className="text-xs font-semibold uppercase text-slate-500 mb-2">System Status</p>
        <div className="flex items-center gap-2 text-sm text-emerald-400">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          Backend Sync Active
        </div>
      </div>
    </div>
  );
};
