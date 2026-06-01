'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function LeanCanvasGenerator() {
  const [problem, setProblem] = useState<string>('B2B merchants spend excessive manual labor compiling physical sales ledgers, causing accounting delays.');
  const [solution, setSolution] = useState<string>('An integrated mobile sales dashboard that maps physical POS receipt prints to cloud ledgers.');
  const [keyMetrics, setKeyMetrics] = useState<string>('Daily active receipts scanned; Customer churn rate under 2.0% per month.');
  const [uvp, setUvp] = useState<string>('Real-time, zero-keystroke merchant ledger updates directly from POS devices.');
  const [unfairAdvantage, setUnfairAdvantage] = useState<string>('Proprietary offline sync protocol that uploads logs even in low connectivity zones.');
  const [channels, setChannels] = useState<string>('Direct sales to local merchant hubs; Regional GST compliance webinars.');
  const [customerSegments, setCustomerSegments] = useState<string>('Mid-sized retail store owners, grocery wholesalers in metropolitan markets.');
  const [costStructure, setCostStructure] = useState<string>('AWS Server instances: ₹8,000/mo; Software engineering payroll; Customer support channels.');
  const [revenueStreams, setRevenueStreams] = useState<string>('SaaS membership tier: ₹999/mo per terminal; Corporate bulk merchant analytics package.');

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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Startup Lean Canvas Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Draft your interactive 9-box lean business canvas, audit project assumptions, and print business structures in INR (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
        
        {/* Controls and Print Trigger - Hidden during Print */}
        <div className="flex justify-between items-center mb-6 print:hidden">
          <span className="text-xs font-black uppercase tracking-wider text-slate-400">Lean Canvas Editor</span>
          <button
            type="button"
            id="canvas-button-print"
            onClick={handlePrint}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Lean Canvas
          </button>
        </div>

        {/* 9-Box Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-xl print:border-none print:shadow-none print:p-0">
          
          {/* Box 1: Problem */}
          <div className="md:col-span-1 bg-slate-50/50 p-4 rounded-xl border border-slate-100 flex flex-col justify-start">
            <label className="block text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-2">1. PROBLEM</label>
            <textarea
              id="canvas-input-problem"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="w-full bg-transparent outline-none border-none text-xs font-semibold text-slate-800 leading-relaxed resize-none flex-1 h-32 print:h-auto"
              placeholder="List the top 3 pain points of customers..."
            />
          </div>

          {/* Box 2: Solution & Key Metrics Column */}
          <div className="md:col-span-1 flex flex-col gap-4">
            {/* Solution */}
            <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 flex-1 flex flex-col justify-start">
              <label className="block text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-2">2. SOLUTION</label>
              <textarea
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                className="w-full bg-transparent outline-none border-none text-xs font-semibold text-slate-800 leading-relaxed resize-none flex-1 h-20 print:h-auto"
                placeholder="What is your product's core feature set?"
              />
            </div>
            {/* Key Metrics */}
            <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 flex-1 flex flex-col justify-start">
              <label className="block text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-2">8. KEY METRICS</label>
              <textarea
                value={keyMetrics}
                onChange={(e) => setKeyMetrics(e.target.value)}
                className="w-full bg-transparent outline-none border-none text-xs font-semibold text-slate-800 leading-relaxed resize-none flex-1 h-20 print:h-auto"
                placeholder="Key numbers that measure active product growth..."
              />
            </div>
          </div>

          {/* Box 3: Unique Value Prop */}
          <div className="md:col-span-1 bg-slate-50/50 p-4 rounded-xl border border-slate-100 flex flex-col justify-start">
            <label className="block text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-2">3. UNIQUE VALUE PROP</label>
            <textarea
              value={uvp}
              onChange={(e) => setUvp(e.target.value)}
              className="w-full bg-transparent outline-none border-none text-xs font-semibold text-slate-800 leading-relaxed resize-none flex-1 h-32 print:h-auto"
              placeholder="Single clear, compelling message stating why you are different..."
            />
          </div>

          {/* Box 4: Unfair Advantage & Channels Column */}
          <div className="md:col-span-1 flex flex-col gap-4">
            {/* Unfair Advantage */}
            <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 flex-1 flex flex-col justify-start">
              <label className="block text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-2">9. UNFAIR ADVANTAGE</label>
              <textarea
                value={unfairAdvantage}
                onChange={(e) => setUnfairAdvantage(e.target.value)}
                className="w-full bg-transparent outline-none border-none text-xs font-semibold text-slate-800 leading-relaxed resize-none flex-1 h-20 print:h-auto"
                placeholder="Something that cannot be easily copied or bought..."
              />
            </div>
            {/* Channels */}
            <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 flex-1 flex flex-col justify-start">
              <label className="block text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-2">4. CHANNELS</label>
              <textarea
                value={channels}
                onChange={(e) => setChannels(e.target.value)}
                className="w-full bg-transparent outline-none border-none text-xs font-semibold text-slate-800 leading-relaxed resize-none flex-1 h-20 print:h-auto"
                placeholder="Pathways to reach target customers..."
              />
            </div>
          </div>

          {/* Box 5: Customer Segments */}
          <div className="md:col-span-1 bg-slate-50/50 p-4 rounded-xl border border-slate-100 flex flex-col justify-start">
            <label className="block text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-2">5. CUSTOMER SEGMENTS</label>
            <textarea
              value={customerSegments}
              onChange={(e) => setCustomerSegments(e.target.value)}
              className="w-full bg-transparent outline-none border-none text-xs font-semibold text-slate-800 leading-relaxed resize-none flex-1 h-32 print:h-auto"
              placeholder="Target demographics or specific early adopters..."
            />
          </div>

          {/* Bottom Row - Cost Structure & Revenue Streams */}
          {/* Cost Structure */}
          <div className="md:col-span-2.5 md:col-start-1 md:col-end-3 bg-slate-50/50 p-4 rounded-xl border border-slate-100 flex flex-col justify-start">
            <label className="block text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-2">6. COST STRUCTURE (INR ₹)</label>
            <textarea
              value={costStructure}
              onChange={(e) => setCostStructure(e.target.value)}
              className="w-full bg-transparent outline-none border-none text-xs font-semibold text-slate-800 leading-relaxed resize-none flex-1 h-24 print:h-auto"
              placeholder="List fixed and variable operational costs..."
            />
          </div>

          {/* Revenue Streams */}
          <div className="md:col-span-2.5 md:col-start-3 md:col-end-6 bg-slate-50/50 p-4 rounded-xl border border-slate-100 flex flex-col justify-start">
            <label className="block text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-2">7. REVENUE STREAMS (INR ₹)</label>
            <textarea
              value={revenueStreams}
              onChange={(e) => setRevenueStreams(e.target.value)}
              className="w-full bg-transparent outline-none border-none text-xs font-semibold text-slate-800 leading-relaxed resize-none flex-1 h-24 print:h-auto"
              placeholder="Describe monetization and customer pricing tiers..."
            />
          </div>

        </div>

      </section>
    </div>
  );
}
