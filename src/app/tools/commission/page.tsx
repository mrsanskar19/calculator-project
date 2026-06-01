'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CommissionCalculator() {
  const [salesAmount, setSalesAmount] = useState('10000');
  const [rate, setRate] = useState('10');
  const [mode, setMode] = useState<'flat' | 'tiered'>('flat');

  const [totalCommission, setTotalCommission] = useState(0);
  const [netRevenue, setNetRevenue] = useState(0);

  const rates = ['5', '8', '10', '15', '20'];

  useEffect(() => {
    const sales = parseFloat(salesAmount) || 0;
    const commRate = parseFloat(rate) || 0;

    let commission = 0;

    if (mode === 'flat') {
      commission = sales * (commRate / 100);
    } else {
      // Tiered rate calculation simulation
      // Up to 5k: 5%
      // 5k to 20k: commRate%
      // Above 20k: commRate + 5%
      if (sales <= 5000) {
        commission = sales * 0.05;
      } else if (sales <= 20000) {
        commission = (5000 * 0.05) + ((sales - 5000) * (commRate / 100));
      } else {
        commission = (5000 * 0.05) + (15000 * (commRate / 100)) + ((sales - 20000) * ((commRate + 5) / 100));
      }
    }

    setTotalCommission(Math.round(commission * 100) / 100);
    setNetRevenue(Math.round((sales - commission) * 100) / 100);
  }, [salesAmount, rate, mode]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-400 hover:underline mb-4">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="commission-calculator-title">Commission Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Calculate sales agent commissions, tiered rate structures, and net agency revenue under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Inputs */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col justify-between">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Enter Details</h2>

            <div className="space-y-5">
              {/* Flat or Tiered Switcher */}
              <div className="flex gap-2 border-b border-slate-100 mb-6">
                <button
                  type="button"
                  id="comm-toggle-flat"
                  onClick={() => setMode('flat')}
                  className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                    mode === 'flat' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'
                  }`}
                >
                  Flat Rate
                </button>
                <button
                  type="button"
                  id="comm-toggle-tiered"
                  onClick={() => setMode('tiered')}
                  className={`pb-3 text-sm font-bold border-b-2 ml-4 transition-all ${
                    mode === 'tiered' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'
                  }`}
                >
                  Tiered Structure
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Total Sales Amount (₹)</label>
                <input
                  type="number"
                  id="commission-input-sales"
                  value={salesAmount}
                  onChange={(e) => setSalesAmount(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Commission Rate (%)</label>
                
                {/* Presets */}
                <div className="grid grid-cols-5 gap-2 mb-3">
                  {rates.map((rateVal) => (
                    <button
                      key={rateVal}
                      type="button"
                      id={`commission-preset-${rateVal}`}
                      onClick={() => setRate(rateVal)}
                      className={`py-2.5 text-xs font-extrabold rounded-lg border transition-all duration-150 cursor-pointer ${
                        rate === rateVal
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {rateVal}%
                    </button>
                  ))}
                </div>

                <input
                  type="number"
                  id="commission-input-rate"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0"
                  max="100"
                  step="0.1"
                  required
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-slate-50 border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col justify-between" id="commission-results-panel">
            <div>
              <h3 className="text-lg font-bold border-b border-slate-200 pb-3 mb-8 text-slate-950 tracking-wide">
                Commission Summary
              </h3>
              
              <div className="space-y-6">
                <div className="flex justify-between items-center gap-4">
                  <div>
                    <div className="font-bold text-sm text-slate-600">Payout Commission</div>
                    <div className="text-xs text-slate-400">Total earned by agent</div>
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-blue-600" id="commission-output-total">
                    ₹{totalCommission.toLocaleString()}
                  </div>
                </div>

                <div className="flex justify-between items-center gap-4">
                  <div>
                    <div className="font-bold text-sm text-slate-600">Net Revenue</div>
                    <div className="text-xs text-slate-400">Retained after commissions</div>
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-blue-600" id="commission-output-net">
                    ₹{netRevenue.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom metadata */}
            {mode === 'tiered' && (
              <div className="border-t border-slate-200 pt-6 mt-8 text-xs text-slate-400 font-bold uppercase tracking-wider space-y-1">
                <div>Tiered Structure reference:</div>
                <div className="flex justify-between font-medium font-mono text-slate-500 mt-1"><span>₹0 - ₹5k:</span> <span>5%</span></div>
                <div className="flex justify-between font-medium font-mono text-slate-500"><span>₹5k - ₹20k:</span> <span>{rate}%</span></div>
                <div className="flex justify-between font-medium font-mono text-slate-500"><span>Above ₹20k:</span> <span>{(parseFloat(rate) + 5 || 0)}%</span></div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
