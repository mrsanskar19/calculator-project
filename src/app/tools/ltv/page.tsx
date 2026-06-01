'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function LTVCalculator() {
  const [purchaseValue, setPurchaseValue] = useState<number>(2000); // AOV (₹)
  const [frequency, setFrequency] = useState<number>(3); // purchase frequency
  const [frequencyType, setFrequencyType] = useState<'monthly' | 'yearly'>('monthly');
  const [lifespanYears, setLifespanYears] = useState<number>(5); // lifespan of customer
  const [marginPercent, setMarginPercent] = useState<number>(70); // Gross margin (%)
  const [optionalCac, setOptionalCac] = useState<number>(1000); // CAC (₹)

  const [customerValueYr, setCustomerValueYr] = useState<number>(0);
  const [grossLtv, setGrossLtv] = useState<number>(0);
  const [marginLtv, setMarginLtv] = useState<number>(0);
  const [ltvCacRatio, setLtvCacRatio] = useState<number>(0);

  useEffect(() => {
    const annualFreq = frequency * (frequencyType === 'monthly' ? 12 : 1);
    const valueYr = purchaseValue * annualFreq;
    const gLtv = valueYr * lifespanYears;
    const mLtv = gLtv * (marginPercent / 100);

    setCustomerValueYr(valueYr);
    setGrossLtv(gLtv);
    setMarginLtv(mLtv);

    if (optionalCac > 0) {
      setLtvCacRatio(mLtv / optionalCac);
    } else {
      setLtvCacRatio(0);
    }
  }, [purchaseValue, frequency, frequencyType, lifespanYears, marginPercent, optionalCac]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Customer Lifetime Value (LTV) Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Calculate customer lifetime values (LTV) and audit LTV to CAC ratios to drive sustainable expansion models in INR (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Purchase Ratios</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Average Purchase Value (AOV) (₹)</label>
                <input
                  type="number"
                  id="ltv-input-purchase"
                  value={purchaseValue}
                  onChange={(e) => setPurchaseValue(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 2000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Purchase Frequency</label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    id="ltv-input-frequency"
                    value={frequency}
                    onChange={(e) => setFrequency(Math.max(0.1, parseFloat(e.target.value) || 0))}
                    className="col-span-2 px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                    placeholder="e.g. 3"
                    step="any"
                  />
                  <select
                    value={frequencyType}
                    onChange={(e) => setFrequencyType(e.target.value as 'monthly' | 'yearly')}
                    className="px-2 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-xs uppercase tracking-wider text-slate-700 bg-white"
                  >
                    <option value="monthly">/ mo</option>
                    <option value="yearly">/ yr</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Customer Lifespan (Years)</label>
                <input
                  type="number"
                  value={lifespanYears}
                  onChange={(e) => setLifespanYears(Math.max(0.5, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 5"
                  step="any"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Gross Profit Margin (%)</label>
                <input
                  type="number"
                  value={marginPercent}
                  onChange={(e) => setMarginPercent(Math.min(100, Math.max(1, parseFloat(e.target.value) || 0)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 70"
                />
              </div>

              <div className="border-t border-slate-150 pt-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-750 mb-2">Acquisition Cost (CAC) (₹)</label>
                <input
                  type="number"
                  value={optionalCac}
                  onChange={(e) => setOptionalCac(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 1000"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Customer Lifetime Value (LTV)</span>
                <div className="text-3xl font-black text-blue-600 mt-1" id="ltv-output-ltv">
                  ₹{marginLtv.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-slate-500 mt-2">Net profit-based lifespan value of customer.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">LTV : CAC Ratio</span>
                <div className={`text-3xl font-black mt-1 ${
                  ltvCacRatio >= 3 ? 'text-emerald-600' :
                  ltvCacRatio >= 1 ? 'text-amber-500' : 'text-rose-600'
                }`}>
                  {ltvCacRatio > 0 ? `${ltvCacRatio.toFixed(1)}x` : 'N/A'}
                </div>
                <p className="text-xs text-slate-500 mt-2">Standard health ratio: 3.0x or higher is ideal.</p>
              </div>
            </div>

            {/* Strategic Overview */}
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-4">
              <h3 className="text-base font-bold text-slate-950 font-sans">Economics Audit</h3>
              <div className="text-xs text-slate-500 space-y-2 leading-relaxed font-medium">
                <p>• A single client generates <span className="font-bold text-slate-700">₹{customerValueYr.toLocaleString('en-IN')} in gross revenue</span> annually.</p>
                <p>• Cumulative gross lifecycle revenue is <span className="font-bold text-slate-750">₹{grossLtv.toLocaleString('en-IN')}</span> across {lifespanYears} years.</p>
                
                {optionalCac > 0 && (
                  <div className={`p-3.5 rounded-xl border mt-3 font-semibold ${
                    ltvCacRatio >= 3 
                      ? 'bg-emerald-50 border-emerald-100 text-emerald-800' 
                      : ltvCacRatio >= 1 
                      ? 'bg-amber-50 border-amber-100 text-amber-800' 
                      : 'bg-rose-50 border-rose-100 text-rose-800'
                  }`}>
                    {ltvCacRatio >= 3 
                      ? `Excellent! Your LTV:CAC of ${ltvCacRatio.toFixed(1)}x indicates healthy unit economics. You can safely afford to ramp up marketing spend.` 
                      : ltvCacRatio >= 1 
                      ? `Warning: Your LTV:CAC of ${ltvCacRatio.toFixed(1)}x is weak. Try decreasing CAC or extending customer lifespan metrics.` 
                      : `Critical: Your LTV:CAC is below 1.0x. You spend more winning clients than they return to you.`}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
