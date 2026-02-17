"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserProfile } from '../../lib/types';
import { evaluateEligibility } from '../../lib/eligibility-engine';
import { MOCK_SCHEMES, DEFAULT_USER } from '../../lib/data-store';
import { SchemeCard } from '../../components/schemes/SchemeCard';
import { Wand2, RefreshCcw } from 'lucide-react';

export default function WizardPage() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER);
  const [showResults, setShowResults] = useState(false);

  const results = MOCK_SCHEMES.map(scheme => ({
    scheme,
    evaluation: evaluateEligibility(profile, scheme)
  })).sort((a, b) => {
    if (a.evaluation.status === 'ELIGIBLE') return -1;
    if (b.evaluation.status === 'ELIGIBLE') return 1;
    return 0;
  });

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="mb-12 text-center">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
          <Wand2 className="w-3.5 h-3.5" />
          Eligibility Engine
        </div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Who are you?</h2>
        <p className="text-slate-500 mt-2 max-w-xl mx-auto font-medium">Complete your persona to let our engine determine exactly which benefits are available for you today.</p>
      </header>

      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            <div className="bg-slate-900 p-6 text-white text-sm font-bold flex justify-between items-center">
              Your Persona Profile
              <button 
                onClick={() => setProfile(DEFAULT_USER)}
                className="text-slate-400 hover:text-white transition-colors"
                title="Reset profile"
              >
                <RefreshCcw className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Age</label>
                  <input 
                    type="number" 
                    value={profile.age}
                    onChange={(e) => setProfile({...profile, age: Number(e.target.value)})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500/20 font-bold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Annual Income (₹)</label>
                  <input 
                    type="number" 
                    value={profile.income}
                    onChange={(e) => setProfile({...profile, income: Number(e.target.value)})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500/20 font-bold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">State</label>
                  <select 
                    value={profile.state}
                    onChange={(e) => setProfile({...profile, state: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500/20 font-bold"
                  >
                    <option value="Karnataka">Karnataka</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Category</label>
                  <div className="grid grid-cols-2 gap-2">
                    {["General", "OBC", "SC", "ST"].map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setProfile({...profile, category: cat})}
                        className={`p-2.5 rounded-lg border text-xs font-bold transition-all ${
                          profile.category === cat 
                          ? 'bg-slate-900 border-slate-900 text-white shadow-lg' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setShowResults(true)}
                className="w-full bg-emerald-600 text-white font-black py-4 rounded-xl shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 active:scale-95 transition-all"
              >
                GENERATE MATCHES
              </button>
            </div>
          </div>
        </div>

        <div className="col-span-8">
          {!showResults ? (
            <div className="h-[500px] border-4 border-dashed border-slate-200 rounded-[40px] flex items-center justify-center flex-col text-slate-400">
              <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center mb-4">
                <Wand2 className="w-8 h-8 opacity-40" />
              </div>
              <p className="font-bold uppercase tracking-widest text-sm text-slate-300">Awaiting Profile Submission</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6">
              {results.map(({ scheme, evaluation }) => (
                <SchemeCard 
                  key={scheme.id} 
                  scheme={scheme} 
                  status={evaluation.status}
                  missing={evaluation.missing}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
