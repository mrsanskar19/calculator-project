'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function BusinessPlanGenerator() {
  const [businessName, setBusinessName] = useState<string>('Apex Software Solutions');
  const [mission, setMission] = useState<string>('To build scalable, affordable web automation products that free up small businesses from administrative burdens.');
  const [targetMarket, setTargetMarket] = useState<string>('B2B small agencies, domestic merchant retail shops, and freelance consultancies in Indian metropolitan hubs.');
  const [competitiveEdge, setCompetitiveEdge] = useState<string>('Highly optimized local cloud deployments reducing setup times by 80% and direct local tech support pipelines.');
  const [marketingStrategy, setMarketingStrategy] = useState<string>('Organic SEO blogs, direct tech consulting workshops, and highly engaging LinkedIn professional campaigns.');

  // Financials
  const [projectedRevenueY1, setProjectedRevenueY1] = useState<number>(3000000); // 30 Lakhs
  const [projectedExpensesY1, setProjectedExpensesY1] = useState<number>(1800000); // 18 Lakhs

  const [netProfitY1, setNetProfitY1] = useState<number>(0);
  const [profitMarginY1, setProfitMarginY1] = useState<number>(0);

  useEffect(() => {
    const profit = projectedRevenueY1 - projectedExpensesY1;
    const margin = projectedRevenueY1 > 0 ? (profit / projectedRevenueY1) * 100 : 0;

    setNetProfitY1(profit);
    setProfitMarginY1(margin);
  }, [projectedRevenueY1, projectedExpensesY1]);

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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Executive Business Plan Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Draft your executive business plan, outline strategic objectives, and project Year 1 financials in INR (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Form Fields - Hidden during Print */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6 print:hidden">
            <h2 className="text-xl font-bold text-slate-950">Operational Blueprint</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Business / Idea Name</label>
                <input
                  type="text"
                  id="bizplan-input-goals"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Mission Statement</label>
                <textarea
                  value={mission}
                  onChange={(e) => setMission(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-805 text-xs h-16"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Target Market Segments</label>
                <textarea
                  value={targetMarket}
                  onChange={(e) => setTargetMarket(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-805 text-xs h-16"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Competitive Edge / USP</label>
                <textarea
                  value={competitiveEdge}
                  onChange={(e) => setCompetitiveEdge(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-805 text-xs h-16"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Marketing & Sales Channels</label>
                <textarea
                  value={marketingStrategy}
                  onChange={(e) => setMarketingStrategy(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-805 text-xs h-16"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Projected Y1 Revenue (₹)</label>
                  <input
                    type="number"
                    value={projectedRevenueY1}
                    onChange={(e) => setProjectedRevenueY1(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl font-medium text-slate-800 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Projected Y1 Expenses (₹)</label>
                  <input
                    type="number"
                    value={projectedExpensesY1}
                    onChange={(e) => setProjectedExpensesY1(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl font-medium text-slate-800 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Business Plan Printable Document Sheet */}
          <div className="space-y-4">
            <div className="flex justify-between items-center print:hidden">
              <span className="text-xs font-black uppercase tracking-wider text-slate-400">Executive Plan Preview</span>
              <button
                type="button"
                id="bizplan-button-print"
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print Business Plan
              </button>
            </div>

            {/* Document sheet */}
            <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-2xl shadow-xl space-y-6 text-xs text-slate-800 leading-relaxed font-sans print:border-none print:shadow-none print:p-0">
              
              <div className="border-b border-slate-100 pb-4 text-slate-900 print:border-slate-300">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block">Executive Summary</span>
                <h3 className="text-xl sm:text-2xl font-black mt-1">{businessName} Business Plan</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="font-bold text-slate-900 uppercase tracking-wider block text-[10px] mb-1">I. Mission & Core Vision</span>
                  <p className="text-justify font-medium">{mission}</p>
                </div>

                <div>
                  <span className="font-bold text-slate-900 uppercase tracking-wider block text-[10px] mb-1">II. Target Market Description</span>
                  <p className="text-justify font-medium">{targetMarket}</p>
                </div>

                <div>
                  <span className="font-bold text-slate-900 uppercase tracking-wider block text-[10px] mb-1">III. Unique Value Proposition (USP)</span>
                  <p className="text-justify font-medium">{competitiveEdge}</p>
                </div>

                <div>
                  <span className="font-bold text-slate-900 uppercase tracking-wider block text-[10px] mb-1">IV. Marketing & Channels Blueprint</span>
                  <p className="text-justify font-medium">{marketingStrategy}</p>
                </div>

                {/* Financial Summary */}
                <div className="border-t border-slate-150 pt-4 mt-6">
                  <span className="font-bold text-slate-900 uppercase tracking-wider block text-[10px] mb-3">V. Projected Year 1 Financials</span>
                  <div className="grid grid-cols-3 gap-2 bg-slate-50 p-4 rounded-xl text-center border border-slate-100">
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 block uppercase">Projected Rev</span>
                      <span className="text-xs font-extrabold text-slate-850">₹{projectedRevenueY1.toLocaleString('en-IN')}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 block uppercase">Net Expenses</span>
                      <span className="text-xs font-extrabold text-slate-850">₹{projectedExpensesY1.toLocaleString('en-IN')}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 block uppercase">Net Profit Margin</span>
                      <span className={`text-xs font-extrabold block ${netProfitY1 >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                        {netProfitY1 >= 0 ? '+' : ''}₹{netProfitY1.toLocaleString('en-IN')} ({profitMarginY1.toFixed(1)}%)
                      </span>
                    </div>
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
