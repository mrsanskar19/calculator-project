'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function BreakEvenCalculator() {
  const [fixedCosts, setFixedCosts] = useState<number>(50000);
  const [variableCost, setVariableCost] = useState<number>(150);
  const [sellingPrice, setSellingPrice] = useState<number>(250);
  const [expectedUnits, setExpectedUnits] = useState<number>(1000);

  const [breakEvenUnits, setBreakEvenUnits] = useState<number>(0);
  const [breakEvenRevenue, setBreakEvenRevenue] = useState<number>(0);
  const [contributionMargin, setContributionMargin] = useState<number>(0);
  const [marginRatio, setMarginRatio] = useState<number>(0);
  const [projectedRevenue, setProjectedRevenue] = useState<number>(0);
  const [projectedTotalCost, setProjectedTotalCost] = useState<number>(0);
  const [projectedProfit, setProjectedProfit] = useState<number>(0);

  useEffect(() => {
    const margin = Math.max(0, sellingPrice - variableCost);
    const ratio = sellingPrice > 0 ? (margin / sellingPrice) * 100 : 0;
    
    let beUnits = 0;
    if (margin > 0) {
      beUnits = Math.ceil(fixedCosts / margin);
    }
    const beRev = beUnits * sellingPrice;

    const projRev = expectedUnits * sellingPrice;
    const projCost = fixedCosts + (expectedUnits * variableCost);
    const projProfit = projRev - projCost;

    setContributionMargin(margin);
    setMarginRatio(ratio);
    setBreakEvenUnits(beUnits);
    setBreakEvenRevenue(beRev);
    setProjectedRevenue(projRev);
    setProjectedTotalCost(projCost);
    setProjectedProfit(projProfit);
  }, [fixedCosts, variableCost, sellingPrice, expectedUnits]);

  // Chart data calculations
  const maxUnitsChart = Math.max(breakEvenUnits * 1.5, expectedUnits * 1.2, 100);
  const chartFixedCostY = 120;
  const chartHeight = 180;
  const chartWidth = 320;

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Break-Even Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Calculate your break-even point in units and revenue (₹) to optimize pricing and cost strategies.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Inputs</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Fixed Costs (₹)</label>
                <input
                  type="number"
                  id="break-even-input-fixed"
                  value={fixedCosts}
                  onChange={(e) => setFixedCosts(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 50000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Variable Cost per Unit (₹)</label>
                <input
                  type="number"
                  id="break-even-input-variable"
                  value={variableCost}
                  onChange={(e) => setVariableCost(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 150"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Selling Price per Unit (₹)</label>
                <input
                  type="number"
                  id="break-even-input-selling"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 250"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Expected Sales (Units)</label>
                <input
                  type="number"
                  id="break-even-input-expected"
                  value={expectedUnits}
                  onChange={(e) => setExpectedUnits(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 1000"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Primary Calculations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Break-Even Point</span>
                <div className="text-3xl font-black text-blue-600 mt-1" id="break-even-output-units">
                  {breakEvenUnits.toLocaleString('en-IN')} Units
                </div>
                <p className="text-xs text-slate-500 mt-2">Minimum sales units required to cover all costs.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Break-Even Revenue</span>
                <div className="text-3xl font-black text-emerald-600 mt-1" id="break-even-output-revenue">
                  ₹{breakEvenRevenue.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-slate-500 mt-2">Sales revenue required to start generating profit.</p>
              </div>
            </div>

            {/* Visual Chart Graphic */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-bold text-slate-950 mb-4">Break-Even Visual Intersection</h3>
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-full md:w-3/5 bg-slate-50 p-4 rounded-xl flex items-center justify-center">
                  <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto overflow-visible">
                    {/* Gridlines */}
                    <line x1="40" y1="20" x2="40" y2="150" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3" />
                    <line x1="40" y1="150" x2="300" y2="150" stroke="#CBD5E1" strokeWidth="1" />
                    
                    {/* Fixed Cost Line */}
                    <line x1="40" y1={110} x2="300" y2={110} stroke="#94A3B8" strokeWidth="2" strokeDasharray="4" />
                    <text x="45" y="105" className="text-[10px] font-bold fill-slate-400">FIXED COSTS</text>

                    {/* Total Cost Line (Starts at Fixed Cost, goes up) */}
                    <line x1="40" y1="110" x2="280" y2="50" stroke="#EF4444" strokeWidth="2" />
                    <text x="220" y="45" className="text-[10px] font-bold fill-rose-500">TOTAL COSTS</text>

                    {/* Revenue Line (Starts at 0, goes up) */}
                    <line x1="40" y1="150" x2="280" y2="30" stroke="#10B981" strokeWidth="2" />
                    <text x="220" y="25" className="text-[10px] font-bold fill-emerald-500">REVENUE</text>

                    {/* Break Even Intersection Point */}
                    <circle cx="160" cy="80" r="5" className="fill-blue-600 animate-ping" />
                    <circle cx="160" cy="80" r="5" className="fill-blue-600" />
                    
                    {/* Labels */}
                    <text x="170" y="85" className="text-[11px] font-black fill-blue-600">Break-Even Point</text>
                  </svg>
                </div>
                <div className="w-full md:w-2/5 space-y-3 text-sm">
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Contrib. Margin:</span>
                    <span className="font-bold text-slate-800">₹{contributionMargin}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Margin Ratio:</span>
                    <span className="font-bold text-slate-800">{marginRatio.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Expected Sales:</span>
                    <span className="font-bold text-slate-800">{expectedUnits} Units</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Projected P&L:</span>
                    <span className={`font-bold ${projectedProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {projectedProfit >= 0 ? '+' : ''}₹{projectedProfit.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Insight Alerts */}
            <div className={`p-4 rounded-xl border flex items-start gap-3 ${
              projectedProfit >= 0 
                ? 'bg-emerald-50 border-emerald-100 text-emerald-800' 
                : 'bg-rose-50 border-rose-100 text-rose-800'
            }`}>
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className="font-bold text-sm">
                  {projectedProfit >= 0 ? 'Profitable Forecast' : 'Short of Break-Even'}
                </h4>
                <p className="text-xs opacity-90 mt-1">
                  {projectedProfit >= 0 
                    ? `Excellent! You are operating above the break-even point by ${(expectedUnits - breakEvenUnits).toLocaleString('en-IN')} units. Profit margin is positive.`
                    : `Warning: You need to sell at least ${(breakEvenUnits - expectedUnits).toLocaleString('en-IN')} more units to avoid operating at a loss. Optimize your pricing or reduce fixed costs.`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
