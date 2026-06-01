'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SalesTargetCalculator() {
  const [targetProfit, setTargetProfit] = useState<number>(100000);
  const [fixedCosts, setFixedCosts] = useState<number>(40000);
  const [aov, setAov] = useState<number>(1500); // Average Order Value
  const [profitMargin, setProfitMargin] = useState<number>(60); // Gross Margin
  const [conversionRate, setConversionRate] = useState<number>(2.5); // Web conversion rate (%)

  const [requiredGrossProfit, setRequiredGrossProfit] = useState<number>(0);
  const [requiredRevenue, setRequiredRevenue] = useState<number>(0);
  const [requiredOrders, setRequiredOrders] = useState<number>(0);
  const [requiredTraffic, setRequiredTraffic] = useState<number>(0);

  useEffect(() => {
    const grossProfitReq = targetProfit + fixedCosts;
    const revenueReq = profitMargin > 0 ? (grossProfitReq / (profitMargin / 100)) : 0;
    const ordersReq = aov > 0 ? Math.ceil(revenueReq / aov) : 0;
    const trafficReq = conversionRate > 0 ? Math.ceil(ordersReq / (conversionRate / 100)) : 0;

    setRequiredGrossProfit(grossProfitReq);
    setRequiredRevenue(revenueReq);
    setRequiredOrders(ordersReq);
    setRequiredTraffic(trafficReq);
  }, [targetProfit, fixedCosts, aov, profitMargin, conversionRate]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Sales Target Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Plan your exact revenue goals, sales counts, and web traffic targets to hit your net profit benchmarks in INR (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Target Inputs</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Target Monthly Net Profit (₹)</label>
                <input
                  type="number"
                  id="sales-input-profit"
                  value={targetProfit}
                  onChange={(e) => setTargetProfit(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 100000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Fixed Monthly Overhead (₹)</label>
                <input
                  type="number"
                  value={fixedCosts}
                  onChange={(e) => setFixedCosts(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 40000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Average Order Value (AOV) (₹)</label>
                <input
                  type="number"
                  id="sales-input-aov"
                  value={aov}
                  onChange={(e) => setAov(Math.max(1, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 1500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Average Profit Margin (%)</label>
                <input
                  type="number"
                  value={profitMargin}
                  onChange={(e) => setProfitMargin(Math.min(100, Math.max(1, parseFloat(e.target.value) || 0)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 60"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Conversion Rate (%)</label>
                <input
                  type="number"
                  value={conversionRate}
                  onChange={(e) => setConversionRate(Math.max(0.01, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 2.5"
                  step="0.1"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Required Monthly Revenue</span>
                <div className="text-3xl font-black text-blue-600 mt-1">
                  ₹{Math.round(requiredRevenue).toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-slate-500 mt-2">Overall sales volume required to hit goal.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Required Traffic</span>
                <div className="text-3xl font-black text-emerald-600 mt-1" id="sales-output-traffic">
                  {requiredTraffic.toLocaleString('en-IN')} Visitors
                </div>
                <p className="text-xs text-slate-500 mt-2">Monthly website visits needed at {conversionRate}% rate.</p>
              </div>
            </div>

            {/* Funnel visualization */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-6">
              <h3 className="text-lg font-bold text-slate-950">Target Marketing Funnel</h3>
              
              <div className="space-y-4">
                {/* Traffic Level */}
                <div className="bg-slate-50 p-4 rounded-xl relative border-l-4 border-blue-500">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Step 1: Acquisition</span>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="font-extrabold text-slate-900 text-base">Traffic Target</span>
                    <span className="text-blue-600 font-black text-lg">{requiredTraffic.toLocaleString('en-IN')} Visits</span>
                  </div>
                </div>

                {/* Orders Level */}
                <div className="bg-slate-50 p-4 rounded-xl relative border-l-4 border-indigo-500" id="sales-output-orders">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Step 2: Conversion ({conversionRate}%)</span>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="font-extrabold text-slate-900 text-base">Required Orders</span>
                    <span className="text-indigo-600 font-black text-lg">{requiredOrders.toLocaleString('en-IN')} Purchases</span>
                  </div>
                </div>

                {/* Profit Level */}
                <div className="bg-emerald-50 p-4 rounded-xl relative border-l-4 border-emerald-500">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">Step 3: Profit Output ({profitMargin}% margin)</span>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="font-extrabold text-emerald-800 text-base">Net Profit Achieved</span>
                    <span className="text-emerald-600 font-black text-lg">₹{targetProfit.toLocaleString('en-IN')}</span>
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
