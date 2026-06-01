'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SalaryHikeCalculator() {
  const [calcMode, setCalcMode] = useState<'new_salary' | 'hike_percent'>('new_salary');
  
  const [currentSalary, setCurrentSalary] = useState('600000');
  const [newSalary, setNewSalary] = useState('750000');
  const [hikePercent, setHikePercent] = useState('15');

  const [absoluteHike, setAbsoluteHike] = useState(0);
  const [calculatedPercent, setCalculatedPercent] = useState(0);
  const [calculatedSalary, setCalculatedSalary] = useState(0);

  useEffect(() => {
    const cur = parseFloat(currentSalary) || 0;

    if (calcMode === 'new_salary') {
      const nSal = parseFloat(newSalary) || 0;
      const hike = nSal - cur;
      const pct = cur > 0 ? (hike / cur) * 100 : 0;

      setAbsoluteHike(Math.round(hike * 100) / 100);
      setCalculatedPercent(Math.round(pct * 100) / 100);
      setCalculatedSalary(nSal);
    } else {
      const pct = parseFloat(hikePercent) || 0;
      const hike = cur * (pct / 100);
      const nSal = cur + hike;

      setAbsoluteHike(Math.round(hike * 100) / 100);
      setCalculatedPercent(pct);
      setCalculatedSalary(Math.round(nSal * 100) / 100);
    }
  }, [calcMode, currentSalary, newSalary, hikePercent]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4" id="hike-back-to-home">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="salary-hike-calculator-title">Salary Hike Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Calculate your absolute increment, hike percentage, and new monthly earnings under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Enter Details</h2>

            {/* Toggle Modes */}
            <div className="flex gap-2 border-b border-slate-100 mb-6">
              <button
                type="button"
                id="hike-mode-new-salary"
                onClick={() => setCalcMode('new_salary')}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                  calcMode === 'new_salary' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'
                }`}
              >
                By New Salary
              </button>
              <button
                type="button"
                id="hike-mode-percentage"
                onClick={() => setCalcMode('hike_percent')}
                className={`pb-3 text-sm font-bold border-b-2 ml-4 transition-all ${
                  calcMode === 'hike_percent' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'
                }`}
              >
                By Hike %
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Current Annual Salary (₹)</label>
                <input
                  type="number"
                  id="hike-input-current"
                  value={currentSalary}
                  onChange={(e) => setCurrentSalary(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0"
                  required
                />
              </div>

              {calcMode === 'new_salary' ? (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">New Annual Salary (₹)</label>
                  <input
                    type="number"
                    id="hike-input-new"
                    value={newSalary}
                    onChange={(e) => setNewSalary(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                    min="0"
                    required
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Hike Percentage (%)</label>
                  <input
                    type="number"
                    id="hike-input-percent"
                    value={hikePercent}
                    onChange={(e) => setHikePercent(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                    min="0"
                    max="1000"
                    step="0.1"
                    required
                  />
                </div>
              )}
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6" id="hike-results-panel">
            <h3 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3">Hike Projections</h3>

            <div className="bg-slate-50 border-l-4 border-blue-600 rounded-xl p-5 text-center shadow-inner">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Increment Percentage</span>
              <div className="text-3xl sm:text-4xl font-black text-blue-600 mt-1" id="hike-output-percent">
                +{calculatedPercent.toFixed(1)}%
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center border-b border-slate-100 pb-6">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Absolute Raise</span>
                <span className="text-base sm:text-lg font-bold text-slate-950" id="hike-output-absolute">₹{absoluteHike.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">New Monthly Pay</span>
                <span className="text-base sm:text-lg font-bold text-emerald-600" id="hike-output-monthly">₹{Math.round(calculatedSalary / 12).toLocaleString()}</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-sm p-4 bg-slate-50 border border-slate-100 rounded-xl font-semibold">
              <span className="font-bold text-slate-450 uppercase text-xs tracking-wider">New Annual Package</span>
              <span className="font-black text-slate-950 text-lg" id="hike-output-annual">₹{calculatedSalary.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
