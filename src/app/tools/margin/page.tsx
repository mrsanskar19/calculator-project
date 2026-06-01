'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function MarginCalculator() {
  const [costPrice, setCostPrice] = useState<number>(800);
  const [sellingPrice, setSellingPrice] = useState<number>(1000);

  const [grossProfit, setGrossProfit] = useState<number>(0);
  const [grossMargin, setGrossMargin] = useState<number>(0);
  const [markupPercent, setMarkupPercent] = useState<number>(0);

  useEffect(() => {
    const profit = sellingPrice - costPrice;
    const margin = sellingPrice > 0 ? (profit / sellingPrice) * 100 : 0;
    const markup = costPrice > 0 ? (profit / costPrice) * 100 : 0;

    setGrossProfit(profit);
    setGrossMargin(margin);
    setMarkupPercent(markup);
  }, [costPrice, sellingPrice]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Margin Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Quickly measure your gross profits, markup, and net profit margins based on product pricing.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Pricing Inputs</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Cost Price (₹)</label>
                <input
                  type="number"
                  id="margin-input-cost"
                  value={costPrice}
                  onChange={(e) => setCostPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Selling Price (₹)</label>
                <input
                  type="number"
                  id="margin-input-selling"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 1000"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Gross Profit</span>
                <div className={`text-2xl font-black mt-1 ${grossProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`} id="margin-output-profit">
                  ₹{grossProfit.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-slate-500 mt-2">Absolute profit gained per sales unit.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Gross Margin</span>
                <div className="text-2xl font-black text-blue-600 mt-1" id="margin-output-margin">
                  {grossMargin.toFixed(2)}%
                </div>
                <p className="text-xs text-slate-500 mt-2">Percentage of sales revenue kept as profit.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Markup Percent</span>
                <div className="text-2xl font-black text-slate-800 mt-1">
                  {markupPercent.toFixed(2)}%
                </div>
                <p className="text-xs text-slate-500 mt-2">Percentage increase added to cost price.</p>
              </div>
            </div>

            {/* Graphical representation: Donut/Circle Progress */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg flex flex-col md:flex-row items-center gap-8">
              <div className="relative w-36 h-36 flex-shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="72" cy="72" r="60" stroke="#F1F5F9" strokeWidth="12" fill="transparent" />
                  <circle 
                    cx="72" 
                    cy="72" 
                    r="60" 
                    stroke="#2563EB" 
                    strokeWidth="12" 
                    fill="transparent" 
                    strokeDasharray={377}
                    strokeDashoffset={377 - (377 * Math.max(0, Math.min(100, grossMargin))) / 100}
                    className="transition-all duration-300"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-xl font-black text-slate-950">{grossMargin.toFixed(0)}%</span>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Margin</span>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                <h3 className="text-lg font-bold text-slate-950">Understanding Your Margins</h3>
                <div className="space-y-2 text-xs text-slate-600 font-medium">
                  <p>• Your <span className="font-bold">Gross Margin of {grossMargin.toFixed(2)}%</span> means you retain ₹{grossMargin.toFixed(2)} for every ₹100 of revenue earned.</p>
                  <p>• Your <span className="font-bold">Markup of {markupPercent.toFixed(2)}%</span> shows that you priced your offering {markupPercent.toFixed(1)}% higher than what it costs to produce.</p>
                  <p>• High-margin products generally allow for easier scaling and higher budgets for marketing or overhead allocations.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
