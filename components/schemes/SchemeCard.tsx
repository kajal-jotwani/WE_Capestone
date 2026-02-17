"use client";
import React from 'react';
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, XCircle, ChevronRight, FileText } from "lucide-react";
import { Scheme, SchemeStatus } from "../../lib/types";

interface SchemeCardProps {
  scheme: Scheme;
  status?: SchemeStatus;
  missing?: string[];
}

export const SchemeCard = ({ scheme, status = "ELIGIBLE", missing = [] }: SchemeCardProps) => {
  const statusConfig = {
    ELIGIBLE: {
      color: "text-emerald-500",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
      icon: CheckCircle2,
      label: "Fully Eligible"
    },
    PARTIAL: {
      color: "text-amber-500",
      bg: "bg-amber-50",
      border: "border-amber-100",
      icon: AlertCircle,
      label: "Partially Eligible"
    },
    NOT_ELIGIBLE: {
      color: "text-slate-400",
      bg: "bg-slate-50",
      border: "border-slate-200",
      icon: XCircle,
      label: "Not Eligible"
    }
  };

  const config = statusConfig[status];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      layout
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden"
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${config.bg} ${config.color} border ${config.border} flex items-center gap-1.5`}>
            <config.icon className="w-3 h-3" />
            {config.label}
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{scheme.category}</span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">{scheme.name}</h3>
        <p className="text-sm text-slate-500 line-clamp-2 mb-4 leading-relaxed">{scheme.description}</p>

        <div className="space-y-3 pb-4 mb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-slate-600">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            <span className="text-[12px] font-medium">{scheme.benefits}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <FileText className="w-3.5 h-3.5" />
            <span className="text-[11px]">{scheme.documents.length} Required Documents</span>
          </div>
        </div>

        {missing.length > 0 && status !== "NOT_ELIGIBLE" && (
          <div className="mb-4 p-2 bg-amber-50 rounded-lg border border-amber-100">
            <p className="text-[11px] text-amber-700 font-medium">Requirement needed:</p>
            <p className="text-[11px] text-amber-600">{missing[0]}</p>
          </div>
        )}

        <button className="w-full group flex items-center justify-between bg-slate-900 text-white rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-slate-800 transition-colors">
          View Details
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};
