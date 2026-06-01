'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function EcommerceProfitCalculator() {
  const [costPrice, setCostPrice] = useState('20');
  const [sellingPrice, setSellingPrice] = useState('59');
  const [shippingCost, setShippingCost] = useState('5');
  const [cacCost, setCacCost] = useState('12');
  const [feeRate, setFeeRate] = useState('3'); // Transaction fee % (Stripe, Paypal etc.)

  const [netProfit, setNetProfit] = useState(0);
  const [marginPct, setMarginPct] = useState(0);
  const [breakEvenUnits, setBreakEvenUnits] = useState(0);

  useEffect(() => {
    const cp = parseFloat(costPrice) || 0;
    const sp = parseFloat(sellingPrice) || 0;
    const ship = parseFloat(shippingCost) || 0;
    const cac = parseFloat(cacCost) || 0;
    const fee = parseFloat(feeRate) || 0;

    const transactionFee = sp * (fee / 100);
    const totalExpenses = cp + ship + cac + transactionFee;

    const profit = sp - totalExpenses;
    const margin = sp > 0 ? (profit / sp) * 100 : 0;

    // Break even analysis for upfront ad burn
    // Supposing $1,000 fixed overheads (site build, software etc.)
    const breakEven = profit > 0 ? Math.ceil(1000 / profit) : 0;

    setNetProfit(Math.round(profit * 100) / 100);
    setMarginPct(Math.round(margin * 100) / 100);
    setBreakEvenUnits(breakEven);
  }, [costPrice, sellingPrice, shippingCost, cacCost, feeRate]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-400 hover:underline mb-4">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="ecom-calculator-title">E-commerce Profit Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Analyze unit margins, marketing cost customer acquisitions, transaction fees, and net profit margins under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-4">
            <h2 className="text-xl font-bold text-slate-950 mb-4 border-b border-slate-100 pb-2">Unit Details</h2>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Cost Price / COGS (₹)</label>
              <input
                type="number"
                id="ecom-input-cost"
                value={costPrice}
                onChange={(e) => setCostPrice(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                min="0"
                step="0.01"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Selling Price (₹)</label>
              <input
                type="number"
                id="ecom-input-selling"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                min="0"
                step="0.01"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Shipping Cost / Fulfillment (₹)</label>
              <input
                type="number"
                id="ecom-input-shipping"
                value={shippingCost}
                onChange={(e) => setShippingCost(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                min="0"
                step="0.01"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Ad CAC / CPA (₹)</label>
                <input
                  type="number"
                  id="ecom-input-cac"
                  value={cacCost}
                  onChange={(e) => setCacCost(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Gateways Fee (%)</label>
                <input
                  type="number"
                  id="ecom-input-fee"
                  value={feeRate}
                  onChange={(e) => setFeeRate(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0"
                  max="50"
                  step="0.1"
                  required
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6" id="ecom-results-panel">
            <h3 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3">Profit Analysis</h3>

            <div className="bg-slate-50 border-l-4 border-blue-600 rounded-xl p-5 text-center shadow-inner">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Unit Net Profit</span>
              <div className={`text-3xl sm:text-4xl font-black mt-1 ${netProfit >= 0 ? 'text-blue-600' : 'text-rose-500'}`} id="ecom-output-net">
                {netProfit >= 0 ? '+' : ''}₹{netProfit.toLocaleString()}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center border-b border-slate-100 pb-6">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Net Margin</span>
                <span className="text-base sm:text-lg font-bold text-slate-950" id="ecom-output-margin">{marginPct.toFixed(1)}%</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Break-Even Sales</span>
                <span className="text-base sm:text-lg font-bold text-blue-600" id="ecom-output-breakeven">{breakEvenUnits > 0 ? `${breakEvenUnits} Units` : 'N/A'}</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-xs p-4 bg-slate-50 border border-slate-100 rounded-xl font-bold uppercase tracking-wider text-slate-500">
              <span>Gateways fee per unit:</span>
              <span className="font-extrabold text-slate-950 text-xs" id="ecom-output-gateways-fee">₹{((parseFloat(sellingPrice) || 0) * (parseFloat(feeRate) || 0) / 100).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
