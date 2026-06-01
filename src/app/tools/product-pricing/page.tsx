'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ProductPricingCalculator() {
  const [cogs, setCogs] = useState<number>(350); // Cost of Goods Sold in INR
  const [shipping, setShipping] = useState<number>(60);
  const [marketing, setMarketing] = useState<number>(50);
  const [packaging, setPackaging] = useState<number>(20);
  const [overhead, setOverhead] = useState<number>(30);

  const [markupPercent, setMarkupPercent] = useState<number>(35); // Desired markup percentage
  const [gstPercent, setGstPercent] = useState<number>(18); // GST / Tax rate

  const [totalCost, setTotalCost] = useState<number>(0);
  const [recommendedPrice, setRecommendedPrice] = useState<number>(0);
  const [gstAmount, setGstAmount] = useState<number>(0);
  const [finalPriceWithTax, setFinalPriceWithTax] = useState<number>(0);
  const [profit, setProfit] = useState<number>(0);
  const [marginPercent, setMarginPercent] = useState<number>(0);

  const calculatePricing = () => {
    // Total expense sum
    const expenses = cogs + shipping + marketing + packaging + overhead;
    setTotalCost(expenses);

    // Selling price = Total Cost * (1 + markupPercent / 100)
    const rawPrice = expenses * (1 + markupPercent / 100);
    setRecommendedPrice(rawPrice);

    // GST Amount
    const tax = rawPrice * (gstPercent / 100);
    setGstAmount(tax);

    // Final Retail Price (including tax)
    const finalPrice = rawPrice + tax;
    setFinalPriceWithTax(finalPrice);

    // Profit is rawPrice - expenses (excluding tax since tax is paid to government)
    const grossProfit = rawPrice - expenses;
    setProfit(grossProfit);

    // Profit margin = (Profit / rawPrice) * 100
    const margin = rawPrice > 0 ? (grossProfit / rawPrice) * 100 : 0;
    setMarginPercent(margin);
  };

  useEffect(() => {
    calculatePricing();
  }, [cogs, shipping, marketing, packaging, overhead, markupPercent, gstPercent]);

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 animate-fade-in text-slate-900">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/tools"
          className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4"
        >
          &larr; Back to Directory
        </Link>

        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Product Pricing Calculator (INR)
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Determine the perfect sales price in ₹. Input raw manufacturing COGS, operational expenses, GST splits, and markup targets.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs Column */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-5">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">Item Cost Matrix</h2>

            {/* COGS */}
            <div>
              <label htmlFor="pricing-input-cogs" className="block text-sm font-semibold text-slate-700 mb-1">
                Cost of Goods Sold (COGS) (₹)
              </label>
              <input
                type="number"
                id="pricing-input-cogs"
                value={cogs}
                onChange={(e) => setCogs(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
              />
            </div>

            {/* Miscellaneous Expenses */}
            <div className="space-y-3">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Other Expenses</span>
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="pricing-input-shipping" className="block text-xxs font-bold text-slate-500 mb-0.5">Shipping (₹)</label>
                  <input
                    type="number"
                    id="pricing-input-shipping"
                    value={shipping}
                    onChange={(e) => setShipping(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="pricing-input-marketing" className="block text-xxs font-bold text-slate-500 mb-0.5">Marketing/Ads (₹)</label>
                  <input
                    type="number"
                    id="pricing-input-marketing"
                    value={marketing}
                    onChange={(e) => setMarketing(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="pricing-input-packaging" className="block text-xxs font-bold text-slate-500 mb-0.5">Packaging (₹)</label>
                  <input
                    type="number"
                    id="pricing-input-packaging"
                    value={packaging}
                    onChange={(e) => setPackaging(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="pricing-input-overhead" className="block text-xxs font-bold text-slate-500 mb-0.5">Overheads (₹)</label>
                  <input
                    type="number"
                    id="pricing-input-overhead"
                    value={overhead}
                    onChange={(e) => setOverhead(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Markup Slider */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label htmlFor="pricing-input-markup" className="block text-sm font-semibold text-slate-700">
                  Target Markup Percentage
                </label>
                <span className="text-sm font-bold text-blue-600">{markupPercent}%</span>
              </div>
              <input
                type="range"
                id="pricing-input-markup"
                min="0"
                max="200"
                value={markupPercent}
                onChange={(e) => setMarkupPercent(parseInt(e.target.value) || 0)}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* GST Rate */}
            <div>
              <label htmlFor="pricing-input-gst" className="block text-sm font-semibold text-slate-700 mb-1">
                GST Tax Rate (%)
              </label>
              <select
                id="pricing-input-gst"
                value={gstPercent}
                onChange={(e) => setGstPercent(parseInt(e.target.value) || 0)}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold"
              >
                <option value="0">0% (Exempt)</option>
                <option value="5">5% (Essential)</option>
                <option value="12">12% (Standard)</option>
                <option value="18">18% (Standard Plus)</option>
                <option value="28">28% (Luxury)</option>
              </select>
            </div>
          </div>

          {/* Results Summary */}
          <div className="md:col-span-2 space-y-6">
            {/* Main pricing card */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Recommended Sale Price (Net)</span>
              <div className="mt-2 flex flex-col sm:flex-row sm:items-baseline sm:gap-4 justify-center md:justify-start">
                <span className="text-5xl font-black text-slate-950" id="pricing-output-price">
                  ₹{Number(recommendedPrice.toFixed(2)).toLocaleString('en-IN')}
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  (₹{Number(finalPriceWithTax.toFixed(2)).toLocaleString('en-IN')} incl. GST)
                </span>
              </div>

              {/* Cost margins layout */}
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                <div>
                  <span className="block text-xxs font-bold text-slate-400 uppercase tracking-wider">Total Base Cost</span>
                  <span className="block mt-1 text-lg font-bold text-slate-900">₹{Number(totalCost.toFixed(2)).toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="block text-xxs font-bold text-slate-400 uppercase tracking-wider">Gross Profit</span>
                  <span className="block mt-1 text-lg font-bold text-emerald-600" id="pricing-output-profit">
                    ₹{Number(profit.toFixed(2)).toLocaleString('en-IN')}
                  </span>
                </div>
                <div>
                  <span className="block text-xxs font-bold text-slate-400 uppercase tracking-wider">Profit Margin</span>
                  <span className="block mt-1 text-lg font-bold text-blue-600">{marginPercent.toFixed(1)}%</span>
                </div>
              </div>
            </div>

            {/* Bill Details */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 font-display">Profitability Breakdown</h3>
              
              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Markup applied</span>
                <span className="font-bold text-slate-900">{markupPercent}%</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">GST Collected ({gstPercent}%)</span>
                <span className="font-bold text-slate-900">₹{Number(gstAmount.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1">
                <span className="font-semibold text-slate-500">Operating Cost Ratio</span>
                <span className="font-bold text-slate-900">
                  {recommendedPrice > 0 ? ((totalCost / recommendedPrice) * 100).toFixed(1) : 0}% of sales
                </span>
              </div>
            </div>

            {/* Graphical Ratio visualizer */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <h4 className="text-sm font-bold text-slate-900 mb-3">Cost vs Profit Distribution</h4>
              <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden flex">
                <div 
                  className="bg-blue-600 h-full" 
                  style={{ width: `${recommendedPrice > 0 ? (cogs / recommendedPrice) * 100 : 50}%` }}
                  title="COGS Ratio"
                />
                <div 
                  className="bg-amber-400 h-full" 
                  style={{ width: `${recommendedPrice > 0 ? ((shipping + marketing + packaging + overhead) / recommendedPrice) * 100 : 25}%` }}
                  title="Expenses Ratio"
                />
                <div 
                  className="bg-emerald-500 h-full" 
                  style={{ width: `${recommendedPrice > 0 ? (profit / recommendedPrice) * 100 : 25}%` }}
                  title="Profit Ratio"
                />
              </div>
              <div className="flex flex-wrap justify-between text-xxs font-bold uppercase tracking-wider text-slate-500 mt-3 gap-2">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block"></span>
                  COGS ({recommendedPrice > 0 ? ((cogs / recommendedPrice) * 100).toFixed(0) : 50}%)
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
                  Expenses ({recommendedPrice > 0 ? (((shipping + marketing + packaging + overhead) / recommendedPrice) * 100).toFixed(0) : 25}%)
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                  Net Profit ({marginPercent.toFixed(0)}%)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
