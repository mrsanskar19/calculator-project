'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function BurnRateCalculator() {
  const [startingCash, setStartingCash] = useState<number>(1000000); // 10 Lakhs starting capital
  const [monthlyInflow, setMonthlyInflow] = useState<number>(150000); // Monthly income / revenue
  const [monthlyOutflow, setMonthlyOutflow] = useState<number>(300000); // Monthly expenses

  const [netBurnRate, setNetBurnRate] = useState<number>(0);
  const [runwayMonths, setRunwayMonths] = useState<number>(0);
  const [alertType, setAlertType] = useState<'green' | 'yellow' | 'red' | 'infinite'>('green');

  useEffect(() => {
    const netBurn = monthlyOutflow - monthlyInflow;
    setNetBurnRate(Math.max(0, netBurn));

    if (netBurn <= 0) {
      setRunwayMonths(Infinity);
      setAlertType('infinite');
    } else {
      const months = startingCash / netBurn;
      setRunwayMonths(months);

      if (months < 6) {
        setAlertType('red');
      } else if (months >= 6 && months <= 12) {
        setAlertType('yellow');
      } else {
        setAlertType('green');
      }
    }
  }, [startingCash, monthlyInflow, monthlyOutflow]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Burn Rate & Runway Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Calculate your company&apos;s monthly net cash burn rate and estimate cash runway survivability in INR (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Monthly Cash In/Out</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Starting Cash Reserves (₹)</label>
                <input
                  type="number"
                  id="burn-input-starting-cash"
                  value={startingCash}
                  onChange={(e) => setStartingCash(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 1000000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Monthly Cash Inflow / Sales (₹)</label>
                <input
                  type="number"
                  value={monthlyInflow}
                  onChange={(e) => setMonthlyInflow(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 150000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Monthly Cash Outflow / Rent / Salaries (₹)</label>
                <input
                  type="number"
                  id="burn-input-outflow"
                  value={monthlyOutflow}
                  onChange={(e) => setMonthlyOutflow(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 300000"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Monthly Net Burn Rate</span>
                <div className="text-3xl font-black text-rose-600 mt-1" id="burn-output-burn-rate">
                  ₹{netBurnRate.toLocaleString('en-IN')} / mo
                </div>
                <p className="text-xs text-slate-500 mt-2">Cash reserves depleted per calendar month.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Surviving Runway</span>
                <div className="text-3xl font-black text-blue-600 mt-1" id="burn-output-runway">
                  {runwayMonths === Infinity ? 'Infinite 🚀' : `${runwayMonths.toFixed(1)} Months`}
                </div>
                <p className="text-xs text-slate-500 mt-2">Time left until reserves are completely exhausted.</p>
              </div>
            </div>

            {/* Survival Alert Boxes */}
            {alertType === 'red' && (
              <div className="p-5 bg-rose-50 border border-rose-100 rounded-2xl text-rose-800 flex items-start gap-4 shadow-sm animate-pulse">
                <div className="p-2.5 bg-rose-100 rounded-xl text-rose-600 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="space-y-1 text-xs">
                  <h4 className="font-extrabold text-sm text-rose-950 uppercase tracking-wider">CRITICAL RISK WARNING</h4>
                  <p className="font-medium leading-relaxed">
                    Your startup has less than 6 months of survival runway. Immediate operational cost pruning or emergency funding/loan injection is recommended to prevent cash insolvency.
                  </p>
                </div>
              </div>
            )}

            {alertType === 'yellow' && (
              <div className="p-5 bg-amber-50 border border-amber-100 rounded-2xl text-amber-800 flex items-start gap-4 shadow-sm">
                <div className="p-2.5 bg-amber-100 rounded-xl text-amber-600 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="space-y-1 text-xs">
                  <h4 className="font-extrabold text-sm text-amber-950 uppercase tracking-wider">CAUTIONARY MILESTONE</h4>
                  <p className="font-medium leading-relaxed">
                    Runway is between 6 and 12 months. Begin planning your next seed/angel raise round now, or seek ways to boost high-margin sales and subscription models to bridge cash gaps.
                  </p>
                </div>
              </div>
            )}

            {alertType === 'green' && (
              <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-800 flex items-start gap-4 shadow-sm">
                <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-600 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="space-y-1 text-xs">
                  <h4 className="font-extrabold text-sm text-emerald-950 uppercase tracking-wider">HEALTHY SURVIVAL RUNWAY</h4>
                  <p className="font-medium leading-relaxed">
                    Excellent! You have a stable runway exceeding 12 months. Your finances are solid. This gives you freedom to scale product development, hire key staff, or optimize marketing strategies without near-term insolvency risks.
                  </p>
                </div>
              </div>
            )}

            {alertType === 'infinite' && (
              <div className="p-5 bg-blue-50 border border-blue-100 rounded-2xl text-blue-800 flex items-start gap-4 shadow-sm animate-pulse">
                <div className="p-2.5 bg-blue-100 rounded-xl text-blue-600 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="space-y-1 text-xs">
                  <h4 className="font-extrabold text-sm text-blue-950 uppercase tracking-wider">PROFITABLE NET CASH INFLOW</h4>
                  <p className="font-medium leading-relaxed">
                    Exceptional! Your monthly revenue outweighs your outflow, meaning your startup is self-sustaining and cash flow positive. Runway is infinite as you continue to accumulate cash reserves!
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
