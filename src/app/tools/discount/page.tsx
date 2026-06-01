'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState<number>(1999);
  const [discountPercent, setDiscountPercent] = useState<number>(20);
  const [additionalDiscount, setAdditionalDiscount] = useState<number>(5);
  const [taxPercent, setTaxPercent] = useState<number>(18);

  const [savingAmount, setSavingAmount] = useState<number>(0);
  const [taxAmount, setTaxAmount] = useState<number>(0);
  const [finalPrice, setFinalPrice] = useState<number>(0);

  useEffect(() => {
    // Standard consecutive discounts: Price * (1 - D1) * (1 - D2)
    const firstDiscountPrice = originalPrice * (1 - discountPercent / 100);
    const finalDiscountPrice = firstDiscountPrice * (1 - additionalDiscount / 100);
    
    const savings = originalPrice - finalDiscountPrice;
    const tax = finalDiscountPrice * (taxPercent / 100);
    const total = finalDiscountPrice + tax;

    setSavingAmount(savings);
    setTaxAmount(tax);
    setFinalPrice(total);
  }, [originalPrice, discountPercent, additionalDiscount, taxPercent]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Discount Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Compute final purchase prices with double (stacked) discounts and GST calculations instantly in INR (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Discount Details</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Original Price (₹)</label>
                <input
                  type="number"
                  id="discount-input-original"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 1999"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Primary Discount (%)</label>
                <input
                  type="number"
                  id="discount-input-percent"
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 20"
                  max="100"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Additional Stacked Discount (%)</label>
                <input
                  type="number"
                  id="discount-input-additional"
                  value={additionalDiscount}
                  onChange={(e) => setAdditionalDiscount(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 5"
                  max="100"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Tax / GST (%)</label>
                <input
                  type="number"
                  id="discount-input-tax"
                  value={taxPercent}
                  onChange={(e) => setTaxPercent(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 18"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Total Price to Pay</span>
                <div className="text-3xl font-black text-blue-600 mt-1" id="discount-output-final">
                  ₹{finalPrice.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-slate-500 mt-2">Final net cost including tax adjustments.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Total Value Saved</span>
                <div className="text-3xl font-black text-emerald-600 mt-1" id="discount-output-savings">
                  ₹{savingAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-slate-500 mt-2">Combined direct coupon savings on original price.</p>
              </div>
            </div>

            {/* Detailed Ledger Receipt */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-bold text-slate-950 mb-4">Receipt Breakdown</h3>
              <div className="space-y-3 font-medium text-sm text-slate-700">
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span>Original Price:</span>
                  <span className="font-bold text-slate-900">₹{originalPrice.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2 text-emerald-600">
                  <span>Primary Discount ({discountPercent}%):</span>
                  <span>- ₹{(originalPrice * (discountPercent / 100)).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2 text-emerald-600">
                  <span>Additional Discount ({additionalDiscount}%):</span>
                  <span>- ₹{((originalPrice * (1 - discountPercent / 100)) * (additionalDiscount / 100)).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2 text-rose-500">
                  <span>GST / Tax ({taxPercent}%):</span>
                  <span>+ ₹{taxAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between pt-2 text-base">
                  <span className="font-bold text-slate-900">Net Payable Price:</span>
                  <span className="font-black text-blue-600">₹{finalPrice.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>

            {/* Savings Banner */}
            {savingAmount > 0 && (
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 flex items-center gap-3">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="text-xs">
                  <span className="font-bold">Fantastic Deal!</span> You are saving <span className="font-extrabold">{((savingAmount / originalPrice) * 100).toFixed(1)}%</span> off the original retail pricing.
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
