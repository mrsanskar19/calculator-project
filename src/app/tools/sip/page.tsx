'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SIPCalculator() {
  const [calcType, setCalcType] = useState<'sip' | 'lumpsum'>('sip');
  const [principal, setPrincipal] = useState('5000'); // Monthly for SIP, Lump Sum for Lumpsum
  const [interestRate, setInterestRate] = useState('12');
  const [timePeriod, setTimePeriod] = useState('10'); // Years

  const [totalInvested, setTotalInvested] = useState(0);
  const [wealthGained, setWealthGained] = useState(0);
  const [totalMaturity, setTotalMaturity] = useState(0);
  const [yearlyData, setYearlyData] = useState<{ year: number; invested: number; total: number }[]>([]);

  useEffect(() => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(interestRate) || 0;
    const y = parseInt(timePeriod) || 1;

    let investedVal = 0;
    let maturityVal = 0;
    const data: { year: number; invested: number; total: number }[] = [];

    if (calcType === 'sip') {
      const monthlyRate = r / 12 / 100;
      investedVal = p * y * 12;

      for (let currentYear = 1; currentYear <= y; currentYear++) {
        const totalMonths = currentYear * 12;
        let runningTotal = 0;
        if (monthlyRate > 0) {
          runningTotal = p * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate);
        } else {
          runningTotal = p * totalMonths;
        }
        data.push({
          year: currentYear,
          invested: p * totalMonths,
          total: Math.round(runningTotal),
        });
      }
      maturityVal = data[data.length - 1]?.total || 0;
    } else {
      // Lump Sum
      investedVal = p;
      const rateFraction = r / 100;

      for (let currentYear = 1; currentYear <= y; currentYear++) {
        const runningTotal = p * Math.pow(1 + rateFraction, currentYear);
        data.push({
          year: currentYear,
          invested: p,
          total: Math.round(runningTotal),
        });
      }
      maturityVal = data[data.length - 1]?.total || 0;
    }

    setTotalInvested(Math.round(investedVal));
    setTotalMaturity(Math.round(maturityVal));
    setWealthGained(Math.max(0, Math.round(maturityVal - investedVal)));
    setYearlyData(data);
  }, [calcType, principal, interestRate, timePeriod]);

  // Generate SVG Path for visual curve
  const generateSvgPath = () => {
    if (yearlyData.length === 0) return '';
    const width = 400;
    const height = 150;
    const padding = 15;

    const maxVal = Math.max(...yearlyData.map((d) => d.total));
    const minVal = 0;

    const points = yearlyData.map((d, index) => {
      const x = padding + (index / (yearlyData.length - 1)) * (width - 2 * padding);
      const y = height - padding - ((d.total - minVal) / (maxVal - minVal)) * (height - 2 * padding);
      return `${x},${y}`;
    });

    return `M ${points.join(' L ')}`;
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4" id="invest-back-to-home">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="sip-calculator-title">SIP Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Simulate compound monthly SIP plans or lumpsum wealth compounding over custom periods under Calculix.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Simulation controls */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Simulation Controls</h2>

            {/* Toggle Modes */}
            <div className="flex gap-2 border-b border-slate-100 mb-6">
              <button
                type="button"
                id="invest-toggle-sip"
                onClick={() => setCalcType('sip')}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                  calcType === 'sip' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'
                }`}
              >
                SIP (Monthly)
              </button>
              <button
                type="button"
                id="invest-toggle-lumpsum"
                onClick={() => setCalcType('lumpsum')}
                className={`pb-3 text-sm font-bold border-b-2 ml-4 transition-all ${
                  calcType === 'lumpsum' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'
                }`}
              >
                Lump Sum
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  {calcType === 'sip' ? 'Monthly SIP Investment (₹)' : 'Lump Sum Investment (₹)'}
                </label>
                <input
                  type="number"
                  id="invest-input-amount"
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="1"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Annual Expected Return Rate (%)</label>
                <input
                  type="number"
                  id="invest-input-rate"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0.1"
                  max="100"
                  step="0.1"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Time Period (Years)</label>
                <input
                  type="number"
                  id="invest-input-period"
                  value={timePeriod}
                  onChange={(e) => setTimePeriod(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="1"
                  max="50"
                  required
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6" id="invest-results-panel">
            <h3 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3">Projection Summary</h3>

            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Invested</div>
                <div className="text-xs sm:text-sm font-extrabold text-slate-950 mt-1" id="invest-value-total-invested">₹{totalInvested.toLocaleString()}</div>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Returns</div>
                <div className="text-xs sm:text-sm font-extrabold text-emerald-600 mt-1" id="invest-value-wealth-gained">₹{wealthGained.toLocaleString()}</div>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl">
                <div className="text-[10px] text-blue-600 font-bold uppercase">Total Value</div>
                <div className="text-xs sm:text-sm font-black text-blue-700 mt-1" id="invest-value-total-maturity">₹{totalMaturity.toLocaleString()}</div>
              </div>
            </div>

            {/* Custom SVG line curve */}
            {yearlyData.length > 1 && (
              <div className="bg-slate-950 rounded-xl p-4 shadow-inner text-white">
                <div className="flex justify-between items-center text-[10px] sm:text-xs text-slate-400 mb-2 font-semibold">
                  <span>Growth projection</span>
                  <span>Year {timePeriod}</span>
                </div>
                <div className="relative h-[150px] w-full">
                  <svg className="w-full h-full" viewBox="0 0 400 150" preserveAspectRatio="none">
                    <line x1="0" y1="75" x2="400" y2="75" stroke="#1e293b" strokeDasharray="4" strokeWidth="1" />
                    <line x1="0" y1="135" x2="400" y2="135" stroke="#1e293b" strokeWidth="1" />

                    <defs>
                      <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563eb" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    <path
                      d={`${generateSvgPath()} L 385,135 L 15,135 Z`}
                      fill="url(#curveGradient)"
                    />

                    <path
                      d={generateSvgPath()}
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="3"
                    />
                  </svg>
                </div>
                <div className="flex justify-between text-[9px] text-slate-500 mt-1 font-mono uppercase font-semibold">
                  <span>Year 1</span>
                  <span>Year {Math.round(parseInt(timePeriod) / 2)}</span>
                  <span>Year {timePeriod}</span>
                </div>
              </div>
            )}

            {/* Compounding table */}
            <div className="border-t border-slate-100 pt-4 overflow-x-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Compounding Breakdown</span>
              <table className="w-full text-xs text-left min-w-[280px]">
                <thead>
                  <tr className="text-slate-400 font-bold border-b border-slate-100 uppercase tracking-wider text-[10px]">
                    <th className="pb-2">Year</th>
                    <th className="pb-2 text-right">Total Invested</th>
                    <th className="pb-2 text-right">Maturity Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-slate-600 font-mono">
                  {yearlyData.filter((_, i) => i === 0 || i === yearlyData.length - 1 || (i + 1) % 5 === 0).map((d) => (
                    <tr key={d.year}>
                      <td className="py-2 font-medium">Year {d.year}</td>
                      <td className="py-2 text-right">₹{d.invested.toLocaleString()}</td>
                      <td className="py-2 text-right font-bold text-slate-950">₹{d.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
