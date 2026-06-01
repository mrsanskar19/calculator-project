'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ProfitCalculator() {
  const [calcMode, setCalcMode] = useState<'cp_sp' | 'cp_margin'>('cp_sp');
  
  // CP & SP Mode
  const [costPrice, setCostPrice] = useState('100');
  const [sellingPrice, setSellingPrice] = useState('125');

  // CP & Margin Mode
  const [targetMargin, setTargetMargin] = useState('20');

  // Outputs
  const [profitVal, setProfitVal] = useState(0);
  const [marginPct, setMarginPct] = useState(0);
  const [markupPct, setMarkupPct] = useState(0);
  const [calculatedSP, setCalculatedSP] = useState(0);

  useEffect(() => {
    const cp = parseFloat(costPrice) || 0;

    if (calcMode === 'cp_sp') {
      const sp = parseFloat(sellingPrice) || 0;
      const profit = sp - cp;
      
      const margin = sp > 0 ? (profit / sp) * 100 : 0;
      const markup = cp > 0 ? (profit / cp) * 100 : 0;

      setProfitVal(Math.round(profit * 100) / 100);
      setMarginPct(Math.round(margin * 100) / 100);
      setMarkupPct(Math.round(markup * 100) / 100);
      setCalculatedSP(sp);
    } else {
      const m = parseFloat(targetMargin) || 0;
      
      const marginFraction = m / 100;
      let sp = 0;
      if (marginFraction < 1) {
        sp = cp / (1 - marginFraction);
      }
      
      const profit = sp - cp;
      const markup = cp > 0 ? (profit / cp) * 100 : 0;

      setProfitVal(Math.round(profit * 100) / 100);
      setMarginPct(m);
      setMarkupPct(Math.round(markup * 100) / 100);
      setCalculatedSP(Math.round(sp * 100) / 100);
    }
  }, [calcMode, costPrice, sellingPrice, targetMargin]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-400 hover:underline mb-4" id="profit-back-to-home">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="profit-calculator-title">Profit & Margin Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Analyze business profitability, markup margins, and target pricing strategies dynamically under Calculix.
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
                id="profit-mode-cpsp"
                onClick={() => setCalcMode('cp_sp')}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                  calcMode === 'cp_sp' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'
                }`}
              >
                Cost & Selling
              </button>
              <button
                type="button"
                id="profit-mode-cpmargin"
                onClick={() => setCalcMode('cp_margin')}
                className={`pb-3 text-sm font-bold border-b-2 ml-4 transition-all ${
                  calcMode === 'cp_margin' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'
                }`}
              >
                Cost & Margin
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Cost Price (₹)</label>
                <input
                  type="number"
                  id="profit-input-cost"
                  value={costPrice}
                  onChange={(e) => setCostPrice(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              {calcMode === 'cp_sp' ? (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Selling Price (₹)</label>
                  <input
                    type="number"
                    id="profit-input-selling"
                    value={sellingPrice}
                    onChange={(e) => setSellingPrice(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Target Margin (%)</label>
                  <input
                    type="number"
                    id="profit-input-margin"
                    value={targetMargin}
                    onChange={(e) => setTargetMargin(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                    min="0"
                    max="99"
                    step="1"
                    required
                  />
                </div>
              )}
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6" id="profit-results-panel">
            <h3 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3">Profit Analysis</h3>

            <div className="bg-slate-50 border-l-4 border-blue-600 rounded-xl p-5 text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                {profitVal >= 0 ? 'Net Profit' : 'Net Loss'}
              </span>
              <div className={`text-3xl sm:text-4xl font-black mt-1 ${profitVal >= 0 ? 'text-emerald-600' : 'text-rose-500'}`} id="profit-calculated-net">
                {profitVal >= 0 ? '+' : ''}₹{profitVal.toLocaleString()}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center border-b border-slate-100 pb-6">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Gross Margin</span>
                <span className="text-base sm:text-lg font-bold text-slate-950" id="profit-calculated-margin">{marginPct.toFixed(1)}%</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Markup Multiplier</span>
                <span className="text-base sm:text-lg font-bold text-blue-600" id="profit-calculated-markup">{markupPct.toFixed(1)}%</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-sm p-4 bg-slate-50 border border-slate-100 rounded-xl shadow-inner font-semibold">
              <span className="font-bold text-slate-400 uppercase text-xs tracking-wider">Selling Price</span>
              <span className="font-black text-slate-950 text-lg" id="profit-calculated-selling">₹{calculatedSP.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
