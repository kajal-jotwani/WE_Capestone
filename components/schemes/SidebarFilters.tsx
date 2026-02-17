"use client";
import React from 'react';
import { Filter, Search as SearchIcon } from "lucide-react";

export const SidebarFilters = () => {
  return (
    <div className="space-y-6">
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
        <input 
          placeholder="Search schemes..." 
          className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
        />
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4 text-slate-900">
          <Filter className="w-4 h-4" />
          <h4 className="font-bold text-sm">Filters</h4>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Category</label>
            <div className="space-y-2">
              {["Agriculture", "Education", "Healthcare", "Business"].map((cat) => (
                <label key={cat} className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer hover:text-emerald-600 transition-colors">
                  <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Benefit Type</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20">
              <option>All Benefits</option>
              <option>Direct Transfer</option>
              <option>Subsidy</option>
              <option>Training</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
