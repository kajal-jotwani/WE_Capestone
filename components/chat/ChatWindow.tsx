"use client";
import React, { useState } from 'react';
import { Send, FileText, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const ChatWindow = () => {
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: "Hello! I can help you understand complex policy documents. What would you like to know today?",
      sources: []
    }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    
    // User message
    const newMessages = [...messages, { role: 'user', content: input, sources: [] }];
    setMessages(newMessages);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Based on current policies, you might be interested in the PM-Kisan scheme. It provides support to landholding farmers. Documentation requires your Aadhaar and land records.`,
        sources: ["Doc_2024_Kisan.pdf", "Agri_Guidelines_v2.pdf"]
      }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[650px] bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="bg-slate-900 p-5 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500 p-1.5 rounded-lg">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold block text-sm">Civic AI Assistant</span>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-[10px] text-slate-400">RAG Pipeline Active</span>
            </div>
          </div>
        </div>
        <button className="text-[11px] font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest border border-slate-700 px-3 py-1 rounded-full">
          Reset Thread
        </button>
      </div>

      <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-slate-50/50">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-slate-200' : 'bg-slate-900'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4 text-slate-600" /> : <Bot className="w-4 h-4 text-emerald-400" />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-emerald-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
              }`}>
                <p>{msg.content}</p>
                {msg.sources.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Sources:</p>
                    <div className="flex flex-wrap gap-2">
                      {msg.sources.map(src => (
                        <div key={src} className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2 py-1 rounded text-[10px] text-slate-600 font-medium">
                          <FileText className="w-3 h-3" />
                          {src}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-slate-100 flex gap-2 bg-white">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about eligibility or document requirements..." 
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium"
        />
        <button 
          onClick={handleSend}
          className="bg-emerald-600 text-white p-3 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
