'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function SWOTGenerator() {
  const [strengths, setStrengths] = useState<string[]>([
    'Strong brand equity in domestic markets',
    'Highly experienced React/Next.js engineering team',
    'Proprietary high-margin software stack',
  ]);
  const [weaknesses, setWeaknesses] = useState<string[]>([
    'Heavily dependent on single cloud provider',
    'High employee churn in administrative branches',
  ]);
  const [opportunities, setOpportunities] = useState<string[]>([
    'Expanding B2B enterprise models to European regions',
    'Launching automated subscription portals',
  ]);
  const [threats, setThreats] = useState<string[]>([
    'Rival startups offering aggressive zero-margin trials',
    'Fluctuating domestic GST tax structures',
  ]);

  const [inputStrength, setInputStrength] = useState<string>('');
  const [inputWeakness, setInputWeakness] = useState<string>('');
  const [inputOpportunity, setInputOpportunity] = useState<string>('');
  const [inputThreat, setInputThreat] = useState<string>('');

  const addStrength = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputStrength.trim()) return;
    setStrengths([...strengths, inputStrength.trim()]);
    setInputStrength('');
  };

  const addWeakness = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputWeakness.trim()) return;
    setWeaknesses([...weaknesses, inputWeakness.trim()]);
    setInputWeakness('');
  };

  const addOpportunity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputOpportunity.trim()) return;
    setOpportunities([...opportunities, inputOpportunity.trim()]);
    setInputOpportunity('');
  };

  const addThreat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputThreat.trim()) return;
    setThreats([...threats, inputThreat.trim()]);
    setInputThreat('');
  };

  const removeStrength = (idx: number) => {
    setStrengths(strengths.filter((_, i) => i !== idx));
  };

  const removeWeakness = (idx: number) => {
    setWeaknesses(weaknesses.filter((_, i) => i !== idx));
  };

  const removeOpportunity = (idx: number) => {
    setOpportunities(opportunities.filter((_, i) => i !== idx));
  };

  const removeThreat = (idx: number) => {
    setThreats(threats.filter((_, i) => i !== idx));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in print:bg-white print:text-black">
      {/* Header Banner - Hidden during Print */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden print:hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Interactive SWOT Analysis Matrix</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Formulate strategic business maps by charting Strengths, Weaknesses, Opportunities, and Threats instantly.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Controls Forms - Hidden during Print */}
          <div className="lg:col-span-1 space-y-4 print:hidden">
            {/* Strengths Form */}
            <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-md space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Strengths</label>
              <form onSubmit={addStrength} className="flex gap-2">
                <input
                  type="text"
                  id="swot-input-strength"
                  value={inputStrength}
                  onChange={(e) => setInputStrength(e.target.value)}
                  placeholder="e.g. Unique IP assets"
                  className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium"
                />
                <button type="submit" className="px-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs cursor-pointer">+</button>
              </form>
            </div>

            {/* Weaknesses Form */}
            <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-md space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Weaknesses</label>
              <form onSubmit={addWeakness} className="flex gap-2">
                <input
                  type="text"
                  value={inputWeakness}
                  onChange={(e) => setInputWeakness(e.target.value)}
                  placeholder="e.g. Small sales bandwidth"
                  className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium"
                />
                <button type="submit" className="px-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs cursor-pointer">+</button>
              </form>
            </div>

            {/* Opportunities Form */}
            <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-md space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Opportunities</label>
              <form onSubmit={addOpportunity} className="flex gap-2">
                <input
                  type="text"
                  value={inputOpportunity}
                  onChange={(e) => setInputOpportunity(e.target.value)}
                  placeholder="e.g. Global trade scaling"
                  className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium"
                />
                <button type="submit" className="px-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs cursor-pointer">+</button>
              </form>
            </div>

            {/* Threats Form */}
            <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-md space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Threats</label>
              <form onSubmit={addThreat} className="flex gap-2">
                <input
                  type="text"
                  value={inputThreat}
                  onChange={(e) => setInputThreat(e.target.value)}
                  placeholder="e.g. Aggressive local competitors"
                  className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium"
                />
                <button type="submit" className="px-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs cursor-pointer">+</button>
              </form>
            </div>
          </div>

          {/* 2x2 Grid Output View */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center print:hidden">
              <span className="text-xs font-black uppercase tracking-wider text-slate-400">2x2 SWOT Matrix View</span>
              <button
                type="button"
                id="swot-button-print"
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print Matrix / Save PDF
              </button>
            </div>

            {/* 2x2 Grid Quadrants */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-xl print:border-none print:shadow-none print:p-0">
              
              {/* Strengths Quadrant */}
              <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-5 space-y-3 flex flex-col justify-start">
                <div className="flex items-center gap-2 border-b border-emerald-100 pb-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500 text-white flex items-center justify-center text-xs font-black">S</span>
                  <h3 className="font-extrabold text-sm text-emerald-900 uppercase tracking-wider">Strengths (Internal)</h3>
                </div>
                <ul className="space-y-2 text-xs font-medium text-emerald-800 leading-relaxed list-disc pl-4 flex-1">
                  {strengths.map((item, idx) => (
                    <li key={idx} className="relative group pr-6">
                      <span>{item}</span>
                      <button type="button" onClick={() => removeStrength(idx)} className="absolute right-0 top-0 text-emerald-600 hover:text-rose-500 font-bold opacity-0 group-hover:opacity-100 transition-all print:hidden">×</button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses Quadrant */}
              <div className="bg-rose-50/40 border border-rose-100 rounded-xl p-5 space-y-3 flex flex-col justify-start">
                <div className="flex items-center gap-2 border-b border-rose-100 pb-2">
                  <span className="w-6 h-6 rounded-lg bg-rose-500 text-white flex items-center justify-center text-xs font-black">W</span>
                  <h3 className="font-extrabold text-sm text-rose-900 uppercase tracking-wider">Weaknesses (Internal)</h3>
                </div>
                <ul className="space-y-2 text-xs font-medium text-rose-800 leading-relaxed list-disc pl-4 flex-1">
                  {weaknesses.map((item, idx) => (
                    <li key={idx} className="relative group pr-6">
                      <span>{item}</span>
                      <button type="button" onClick={() => removeWeakness(idx)} className="absolute right-0 top-0 text-rose-600 hover:text-rose-500 font-bold opacity-0 group-hover:opacity-100 transition-all print:hidden">×</button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Opportunities Quadrant */}
              <div className="bg-blue-50/40 border border-blue-100 rounded-xl p-5 space-y-3 flex flex-col justify-start">
                <div className="flex items-center gap-2 border-b border-blue-100 pb-2">
                  <span className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs font-black">O</span>
                  <h3 className="font-extrabold text-sm text-blue-900 uppercase tracking-wider">Opportunities (External)</h3>
                </div>
                <ul className="space-y-2 text-xs font-medium text-blue-800 leading-relaxed list-disc pl-4 flex-1">
                  {opportunities.map((item, idx) => (
                    <li key={idx} className="relative group pr-6">
                      <span>{item}</span>
                      <button type="button" onClick={() => removeOpportunity(idx)} className="absolute right-0 top-0 text-blue-600 hover:text-rose-500 font-bold opacity-0 group-hover:opacity-100 transition-all print:hidden">×</button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Threats Quadrant */}
              <div className="bg-amber-50/40 border border-amber-100 rounded-xl p-5 space-y-3 flex flex-col justify-start">
                <div className="flex items-center gap-2 border-b border-amber-100 pb-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-500 text-white flex items-center justify-center text-xs font-black">T</span>
                  <h3 className="font-extrabold text-sm text-amber-900 uppercase tracking-wider">Threats (External)</h3>
                </div>
                <ul className="space-y-2 text-xs font-medium text-amber-800 leading-relaxed list-disc pl-4 flex-1">
                  {threats.map((item, idx) => (
                    <li key={idx} className="relative group pr-6">
                      <span>{item}</span>
                      <button type="button" onClick={() => removeThreat(idx)} className="absolute right-0 top-0 text-amber-600 hover:text-rose-500 font-bold opacity-0 group-hover:opacity-100 transition-all print:hidden">×</button>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
