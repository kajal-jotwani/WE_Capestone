"use client";
import React from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { SidebarFilters } from "../../components/schemes/SidebarFilters";
import { SchemeCard } from "../../components/schemes/SchemeCard";
import { MOCK_SCHEMES } from "../../lib/data-store";

export default function SchemesPage() {
  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <header className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Government Schemes</h2>
        <p className="text-slate-500 mt-2 font-medium">Discover and filter public policies tailored to your profile.</p>
      </header>

      <div className="grid grid-cols-12 gap-8">
        <aside className="col-span-3">
          <SidebarFilters />
        </aside>

        <main className="col-span-9">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {MOCK_SCHEMES.map((scheme) => (
                <SchemeCard key={scheme.id} scheme={scheme} />
              ))}
            </AnimatePresence>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
