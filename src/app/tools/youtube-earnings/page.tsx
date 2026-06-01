'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function YouTubeEarningsCalculator() {
  const [dailyViews, setDailyViews] = useState(25000);
  const [cpmRate, setCpmRate] = useState('200'); // ₹ CPM benchmark in INR

  const [dailyMin, setDailyMin] = useState(0);
  const [dailyMax, setDailyMax] = useState(0);
  const [monthlyMin, setMonthlyMin] = useState(0);
  const [monthlyMax, setMonthlyMax] = useState(0);
  const [annualMin, setAnnualMin] = useState(0);
  const [annualMax, setAnnualMax] = useState(0);

  useEffect(() => {
    const views = dailyViews;
    const cpm = parseFloat(cpmRate) || 0;

    // Standard YouTube cut is 55% to creator (Google takes 45%)
    // revenue = (views / 1000) * cpm * 0.55
    const baseDaily = (views / 1000) * cpm * 0.55;
    
    // We provide a realistic range (Lower boundary at -20%, upper at +20% CPM fluctuations)
    const dMin = baseDaily * 0.8;
    const dMax = baseDaily * 1.2;

    setDailyMin(Math.round(dMin * 100) / 100);
    setDailyMax(Math.round(dMax * 100) / 100);

    setMonthlyMin(Math.round(dMin * 30.4));
    setMonthlyMax(Math.round(dMax * 30.4));

    setAnnualMin(Math.round(dMin * 365));
    setAnnualMax(Math.round(dMax * 365));
  }, [dailyViews, cpmRate]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="youtube-earnings-title">YouTube Earnings Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Estimate daily, monthly, and annual video ad revenue based on views and CPM scales under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Creator Metrics</h2>

            {/* Slider for Views */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Daily Video Views</label>
                <span className="font-mono font-black text-blue-600 text-lg">{dailyViews.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="1000000"
                step="5000"
                value={dailyViews}
                onChange={(e) => setDailyViews(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Slider for CPM */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Estimated CPM / RPM (₹)</label>
                <span className="font-mono font-black text-blue-600 text-lg">₹{cpmRate}</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="5"
                value={cpmRate}
                onChange={(e) => setCpmRate(e.target.value)}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <span className="text-[10px] text-slate-400 font-bold uppercase mt-2 block leading-relaxed">
                Cost Per Mille (CPM) represents ad revenue paid per 1,000 views.
              </span>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6" id="youtube-results-panel">
            <h3 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3">Earnings Projections</h3>

            <div className="bg-slate-50 border-l-4 border-blue-600 rounded-xl p-5 text-center shadow-inner">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Estimated Daily Earnings</span>
              <div className="text-2xl sm:text-3xl font-black text-blue-600 mt-1" id="youtube-output-daily">
                ₹{dailyMin.toFixed(2)} - ₹{dailyMax.toFixed(2)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center border-b border-slate-100 pb-6">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Estimated Monthly</span>
                <span className="text-base sm:text-lg font-bold text-slate-950" id="youtube-output-monthly">₹{monthlyMin.toLocaleString()} - ₹{monthlyMax.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Estimated Annual</span>
                <span className="text-base sm:text-lg font-bold text-emerald-600" id="youtube-output-annual">₹{annualMin.toLocaleString()} - ₹{annualMax.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-xs p-4 bg-slate-50 border border-slate-100 rounded-xl font-bold uppercase tracking-wider text-slate-500">
              <span>Standard Creator Share (Net 55%):</span>
              <span className="font-extrabold text-slate-950 text-xs">Included in Estimate</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
