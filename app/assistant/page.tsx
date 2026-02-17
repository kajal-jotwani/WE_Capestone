"use client";
import React from 'react';
import { ChatWindow } from "../../components/chat/ChatWindow";
import { Sparkles, Info } from "lucide-react";

export default function AssistantPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto h-[calc(100vh-40px)] flex flex-col">
      <header className="mb-8 shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              Semantic Policy Assistant
              <Sparkles className="w-6 h-6 text-emerald-500" />
            </h2>
            <p className="text-slate-500 mt-1 font-medium italic">Ask anything about government PDF documentation using natural language.</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Knowledge Base</span>
              <span className="block text-sm font-bold text-emerald-600">42,102 Docs Indexed</span>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8 flex-1 overflow-hidden">
        <div className="col-span-8">
          <ChatWindow />
        </div>
        
        <div className="col-span-4 space-y-6">
          <div className="bg-slate-900 rounded-[32px] p-6 text-white shadow-xl relative overflow-hidden">
            <h4 className="font-bold text-lg mb-4 relative z-10">Smart Queries</h4>
            <div className="space-y-3 relative z-10">
              {[
                "What documents are needed for PM-Kisan?",
                "Am I eligible for disability grants in Delhi?",
                "Summarize the new education policy for 2024.",
                "Compare Bihar vs UP housing benefits."
              ].map(query => (
                <button key={query} className="w-full text-left p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-medium text-slate-300 transition-colors">
                  "{query}"
                </button>
              ))}
            </div>
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Info className="w-20 h-20" />
            </div>
          </div>

          <div className="bg-white rounded-[32px] p-6 border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-900 mb-2">How it works</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">Our RAG (Retrieval Augmented Generation) pipeline scans thousands of gazettes and policy documents to give you verified answers with direct citations.</p>
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">Verify Sources</span>
              </div>
              <p className="text-[11px] text-emerald-600 font-medium">Always click on the citations to view the source PDF and verify specific clauses.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
