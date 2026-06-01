'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AgencyPricingCalculator() {
  const [resourceCost, setResourceCost] = useState<number>(1000); // average hourly employee cost
  const [overheadMultiplier, setOverheadMultiplier] = useState<number>(1.5); // covers operational overheads
  const [marginPercent, setMarginPercent] = useState<number>(30); // target profit margin (%)
  const [resourceCount, setResourceCount] = useState<number>(3); // number of staff on the project
  const [hoursPerResource, setHoursPerResource] = useState<number>(120); // hours per employee

  const [directLaborCost, setDirectLaborCost] = useState<number>(0);
  const [totalOperationalCost, setTotalOperationalCost] = useState<number>(0);
  const [clientPrice, setClientPrice] = useState<number>(0);
  const [grossProfit, setGrossProfit] = useState<number>(0);
  const [impliedHourlyRate, setImpliedHourlyRate] = useState<number>(0);

  useEffect(() => {
    const totalHours = resourceCount * hoursPerResource;
    const directLabor = resourceCost * totalHours;
    const totalOpCost = directLabor * overheadMultiplier;
    
    // Price = Cost / (1 - Margin/100)
    let price = 0;
    if (marginPercent < 100) {
      price = totalOpCost / (1 - marginPercent / 100);
    } else {
      price = totalOpCost * 2; // Safeguard if margin is set to 100%
    }
    
    const profit = price - totalOpCost;
    const impliedRate = totalHours > 0 ? (price / totalHours) : 0;

    setDirectLaborCost(directLabor);
    setTotalOperationalCost(totalOpCost);
    setClientPrice(price);
    setGrossProfit(profit);
    setImpliedHourlyRate(impliedRate);
  }, [resourceCost, overheadMultiplier, marginPercent, resourceCount, hoursPerResource]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Agency Pricing Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Formulate professional agency quotes, incorporating employee labor rates, overhead multipliers, and margins in INR (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Pricing Parameters</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Resource Cost (₹/hr)</label>
                <input
                  type="number"
                  id="agency-input-cost"
                  value={resourceCost}
                  onChange={(e) => setResourceCost(Math.max(1, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 1000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Overhead Multiplier</label>
                <input
                  type="number"
                  value={overheadMultiplier}
                  onChange={(e) => setOverheadMultiplier(Math.max(1.0, parseFloat(e.target.value) || 1))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 1.5"
                  step="0.1"
                />
                <span className="text-[10px] text-slate-400 font-bold block mt-1">Multiplies direct costs to cover rent, SaaS, administrative etc.</span>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Desired Profit Margin (%)</label>
                <input
                  type="number"
                  id="agency-input-margin"
                  value={marginPercent}
                  onChange={(e) => setMarginPercent(Math.min(99, Math.max(1, parseFloat(e.target.value) || 0)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Number of Resources</label>
                <input
                  type="number"
                  value={resourceCount}
                  onChange={(e) => setResourceCount(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 3"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Hours per Resource</label>
                <input
                  type="number"
                  value={hoursPerResource}
                  onChange={(e) => setHoursPerResource(Math.max(1, parseFloat(e.target.value) || 1))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 120"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Recommended Price</span>
                <div className="text-2xl font-black text-blue-600 mt-1" id="agency-output-price">
                  ₹{Math.round(clientPrice).toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-slate-500 mt-2">Final recommended quote price to issue to client.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Agency Gross Profit</span>
                <div className="text-2xl font-black text-emerald-600 mt-1">
                  ₹{Math.round(grossProfit).toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-slate-500 mt-2">Profits after paying staff and overhead costs.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Effective Billing Rate</span>
                <div className="text-2xl font-black text-slate-800 mt-1">
                  ₹{Math.round(impliedHourlyRate).toLocaleString('en-IN')} / hr
                </div>
                <p className="text-xs text-slate-500 mt-2">Combined client billable hourly rate.</p>
              </div>
            </div>

            {/* Price Composition Chart */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-4">
              <h3 className="text-lg font-bold text-slate-950">Pricing Breakdown</h3>
              <div className="h-6 w-full bg-slate-100 rounded-full overflow-hidden flex">
                <div 
                  className="bg-slate-400 h-full flex items-center justify-center text-[10px] text-white font-extrabold transition-all"
                  style={{ width: `${(directLaborCost / Math.max(1, clientPrice)) * 100}%` }}
                >
                  Staff
                </div>
                <div 
                  className="bg-amber-500 h-full flex items-center justify-center text-[10px] text-white font-extrabold transition-all"
                  style={{ width: `${((totalOperationalCost - directLaborCost) / Math.max(1, clientPrice)) * 100}%` }}
                >
                  Overhead
                </div>
                <div 
                  className="bg-blue-600 h-full flex items-center justify-center text-[10px] text-white font-extrabold transition-all"
                  style={{ flex: 1 }}
                >
                  Margin
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-slate-500 font-medium pt-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-slate-400"></span>
                  <span>Direct Labor: ₹{directLaborCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                  <span>Overhead: ₹{(totalOperationalCost - directLaborCost).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-blue-600"></span>
                  <span>Agency Profit: ₹{Math.round(grossProfit).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
