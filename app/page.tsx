"use client";
import React from 'react';
import { motion } from "framer-motion";
import { ArrowUpRight, Users, ClipboardCheck, MessageCircle, BarChart3 } from "lucide-react";
import Link from 'next/link';

export default function DashboardPage() {
  const stats = [
    { label: "Active Schemes", value: "2,450", icon: ClipboardCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Total Beneficiaries", value: "125M+", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "AI Consultations", value: "12,400", icon: MessageCircle, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Growth Rate", value: "+14.2%", icon: BarChart3, color: "text-amber-600", bg: "bg-amber-50" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">System Overview</h2>
          <p className="text-slate-500 mt-2 font-medium">Welcome back, Admin. Here is what is happening with CivicStack today.</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-2 flex items-center gap-3 shadow-sm">
          <div className="text-right">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Update</span>
            <span className="block text-sm font-bold text-slate-900">02 March, 2024</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
          >
            <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8 bg-slate-900 rounded-[32px] p-10 relative overflow-hidden text-white shadow-2xl">
          <div className="relative z-10 max-w-md">
            <h2 className="text-3xl font-black mb-4">Start your discovery journey.</h2>
            <p className="text-slate-400 mb-8 leading-relaxed font-medium">Use our proprietary deterministic engine to find every government benefit you are legally entitled to receive.</p>
            <Link href="/wizard" className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-900 px-8 py-4 rounded-2xl font-bold transition-all transform active:scale-95">
              Launch Eligibility Wizard
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-emerald-500/10 skew-x-12 translate-x-10" />
          <div className="absolute right-10 bottom-10 opacity-10">
            <ShieldCheck className="w-64 h-64" />
          </div>
        </div>

        <div className="col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-900 mb-4">Quick Links</h4>
            <div className="space-y-3">
              {['Farmer Support', 'Education Loans', 'Healthcare Cards', 'Housing Schemes'].map(item => (
                <button key={item} className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-emerald-500/30 hover:bg-emerald-50/30 transition-all text-sm font-semibold text-slate-600 group">
                  {item}
                  <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShieldCheck({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
