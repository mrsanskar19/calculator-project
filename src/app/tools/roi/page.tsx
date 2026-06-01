'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ROICalculator() {
  const [investedAmount, setInvestedAmount] = useState<number>(100000);
  const [returnedAmount, setReturnedAmount] = useState<number>(150000);
  const [duration, setDuration] = useState<number>(3);
  const [durationType, setDurationType] = useState<'years' | 'months'>('years');

  const [netProfit, setNetProfit] = useState<number>(0);
  const [roiPercentage, setRoiPercentage] = useState<number>(0);
  const [annualizedRoi, setAnnualizedRoi] = useState<number>(0);

  useEffect(() => {
    const profit = returnedAmount - investedAmount;
    const roi = investedAmount > 0 ? (profit / investedAmount) * 100 : 0;
    
    // Annualized ROI = ((Returned / Invested) ^ (1 / Years) - 1) * 100
    let years = duration;
    if (durationType === 'months') {
      years = duration / 12;
    }

    let annualized = 0;
    if (investedAmount > 0 && returnedAmount > 0 && years > 0) {
      annualized = (Math.pow(returnedAmount / investedAmount, 1 / years) - 1) * 100;
    }

    setNetProfit(profit);
    setRoiPercentage(roi);
    setAnnualizedRoi(annualized);
  }, [investedAmount, returnedAmount, duration, durationType]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">ROI Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Analyze your returns with absolute profit, ROI percentage, and annualized compound growth rate (CAGR) in Indian Rupees (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Enter Investment Details</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Amount Invested (₹)</label>
                <input
                  type="number"
                  id="roi-input-invested"
                  value={investedAmount}
                  onChange={(e) => setInvestedAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 100000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Total Amount Returned (₹)</label>
                <input
                  type="number"
                  id="roi-input-returned"
                  value={returnedAmount}
                  onChange={(e) => setReturnedAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 150000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Investment Duration</label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    id="roi-input-duration"
                    value={duration}
                    onChange={(e) => setDuration(Math.max(0.1, parseFloat(e.target.value) || 0))}
                    className="col-span-2 px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                    placeholder="e.g. 3"
                    step="any"
                  />
                  <select
                    value={durationType}
                    onChange={(e) => setDurationType(e.target.value as 'years' | 'months')}
                    className="px-2 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-xs uppercase tracking-wider text-slate-700 bg-white"
                  >
                    <option value="years">Years</option>
                    <option value="months">Months</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Net Profit</span>
                <div className={`text-2xl font-black mt-1 ${netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`} id="roi-output-profit">
                  {netProfit >= 0 ? '+' : ''}₹{netProfit.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-slate-500 mt-2">Absolute earnings/loss on capital invested.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Total ROI</span>
                <div className={`text-2xl font-black mt-1 ${netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`} id="roi-output-roi">
                  {roiPercentage.toFixed(2)}%
                </div>
                <p className="text-xs text-slate-500 mt-2">Overall percentage growth of investment.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Annualized ROI</span>
                <div className={`text-2xl font-black mt-1 ${annualizedRoi >= 0 ? 'text-blue-600' : 'text-rose-600'}`} id="roi-output-annualized">
                  {isFinite(annualizedRoi) ? annualizedRoi.toFixed(2) : '0.00'}%
                </div>
                <p className="text-xs text-slate-500 mt-2">Compounded annual growth rate (CAGR).</p>
              </div>
            </div>

            {/* Graphic Ratio visualization */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-bold text-slate-950 mb-4">Investment Allocation</h3>
              <div className="space-y-4">
                <div className="h-6 w-full bg-slate-100 rounded-full overflow-hidden flex">
                  <div 
                    className="bg-blue-600 h-full flex items-center justify-center text-[10px] text-white font-extrabold transition-all"
                    style={{ width: `${Math.max(10, Math.min(90, (investedAmount / (investedAmount + Math.max(1, netProfit))) * 100))}%` }}
                  >
                    Principal
                  </div>
                  {netProfit > 0 && (
                    <div 
                      className="bg-emerald-500 h-full flex items-center justify-center text-[10px] text-white font-extrabold transition-all"
                      style={{ flex: 1 }}
                    >
                      Gain
                    </div>
                  )}
                </div>
                <div className="flex justify-between text-xs text-slate-500 font-medium">
                  <div className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-blue-600 inline-block"></span>
                    <span>Principal Invested: ₹{investedAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                    <span>Profit Gain: ₹{Math.max(0, netProfit).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Investment Summary */}
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-3">
              <h4 className="font-bold text-slate-900 text-sm">Performance Analysis</h4>
              <p className="text-slate-600 text-xs leading-relaxed font-medium">
                {netProfit > 0 
                  ? `Your investment of ₹${investedAmount.toLocaleString('en-IN')} returned ₹${returnedAmount.toLocaleString('en-IN')}, achieving an outstanding return rate. The compounding yearly equivalent is ${annualizedRoi.toFixed(2)}% ROI per year.`
                  : netProfit < 0 
                  ? `Your investment resulted in a capital loss of ₹${Math.abs(netProfit).toLocaleString('en-IN')}. Consider auditing market risk factors or diversification tactics.`
                  : `Your investment has hit break-even with zero absolute capital gains.`}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
