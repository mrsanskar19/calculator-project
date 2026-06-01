'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function MarkupCalculator() {
  const [costPrice, setCostPrice] = useState<number>(500);
  const [markupPercent, setMarkupPercent] = useState<number>(40);

  const [sellingPrice, setSellingPrice] = useState<number>(0);
  const [grossMargin, setGrossMargin] = useState<number>(0);
  const [grossProfit, setGrossProfit] = useState<number>(0);

  useEffect(() => {
    const profit = costPrice * (markupPercent / 100);
    const selling = costPrice + profit;
    const margin = selling > 0 ? (profit / selling) * 100 : 0;

    setGrossProfit(profit);
    setSellingPrice(selling);
    setGrossMargin(margin);
  }, [costPrice, markupPercent]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Markup Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Calculate product selling prices and margins based on markup percentages instantly in INR (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Cost & Markup</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Cost Price (₹)</label>
                <input
                  type="number"
                  id="markup-input-cost"
                  value={costPrice}
                  onChange={(e) => setCostPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Markup Percentage (%)</label>
                <input
                  type="number"
                  id="markup-input-markup"
                  value={markupPercent}
                  onChange={(e) => setMarkupPercent(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 40"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Selling Price</span>
                <div className="text-2xl font-black text-blue-600 mt-1" id="markup-output-selling">
                  ₹{sellingPrice.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-slate-500 mt-2">Recommended retail price tag.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Gross Margin</span>
                <div className="text-2xl font-black text-emerald-600 mt-1" id="markup-output-margin">
                  {grossMargin.toFixed(2)}%
                </div>
                <p className="text-xs text-slate-500 mt-2">Equates to the portion of profit in price.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Gross Profit</span>
                <div className="text-2xl font-black text-slate-800 mt-1">
                  ₹{grossProfit.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-slate-500 mt-2">Absolute dollar margin on items sold.</p>
              </div>
            </div>

            {/* Split Visualizer */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-bold text-slate-950 mb-4">Retail Price Distribution</h3>
              <div className="space-y-3">
                <div className="h-6 w-full bg-slate-100 rounded-full overflow-hidden flex">
                  <div 
                    className="bg-slate-400 h-full flex items-center justify-center text-[10px] text-white font-extrabold transition-all"
                    style={{ width: `${(costPrice / Math.max(1, sellingPrice)) * 100}%` }}
                  >
                    Cost
                  </div>
                  <div 
                    className="bg-blue-600 h-full flex items-center justify-center text-[10px] text-white font-extrabold transition-all"
                    style={{ flex: 1 }}
                  >
                    Markup Gain
                  </div>
                </div>
                <div className="flex justify-between text-xs text-slate-500 font-medium">
                  <div className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-slate-400 inline-block"></span>
                    <span>Cost: ₹{costPrice.toLocaleString('en-IN')} ({(costPrice / Math.max(1, sellingPrice) * 100).toFixed(0)}%)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-blue-600 inline-block"></span>
                    <span>Profit: ₹{grossProfit.toLocaleString('en-IN')} ({grossMargin.toFixed(0)}%)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
