'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function WebsiteCostCalculator() {
  const [pages, setPages] = useState(5);
  const [designLevel, setDesignLevel] = useState<'template' | 'custom' | 'premium'>('custom');
  
  // Feature Checkboxes
  const [hasAccounts, setHasAccounts] = useState(false);
  const [hasEcommerce, setHasEcommerce] = useState(false);
  const [hasCms, setHasCms] = useState(true);
  const [hasSeo, setHasSeo] = useState(true);

  const [minCost, setMinCost] = useState(0);
  const [maxCost, setMaxCost] = useState(0);
  const [hoursEstimate, setHoursEstimate] = useState(0);

  useEffect(() => {
    let baseRate = 1200; // standard hourly developer rate benchmark in INR
    let baseHours = pages * 8; // 8 hours per page baseline

    // Add hours for custom layout designs
    if (designLevel === 'custom') {
      baseHours += 15;
    } else if (designLevel === 'premium') {
      baseHours += 40;
      baseRate = 2000; // premium developer rate benchmark in INR
    }

    // Add hours for technical integrations
    if (hasAccounts) baseHours += 30;
    if (hasEcommerce) baseHours += 45;
    if (hasCms) baseHours += 20;
    if (hasSeo) baseHours += 12;

    const computedMin = baseHours * baseRate;
    const computedMax = Math.round(computedMin * 1.3); // add 30% margin for variability

    setMinCost(Math.round(computedMin));
    setMaxCost(Math.round(computedMax));
    setHoursEstimate(baseHours);
  }, [pages, designLevel, hasAccounts, hasEcommerce, hasCms, hasSeo]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4" id="webcost-back-to-home">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="website-cost-calculator-title">Website Cost Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Estimate website development project costs, time requirements, and feature overheads under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Project Specifications</h2>

            {/* Slider for Pages */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Estimated Page Count</label>
                <span className="font-mono font-black text-blue-600 text-lg">{pages} Pages</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={pages}
                onChange={(e) => setPages(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Design Level Select */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Design Complexity</label>
              <select
                value={designLevel}
                onChange={(e: any) => setDesignLevel(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 bg-white"
              >
                <option value="template">Standard Template (Theme Customization)</option>
                <option value="custom">Custom Web Layout (Branded CSS)</option>
                <option value="premium">Premium UX/UI Layout (Custom Graphics + Custom Assets)</option>
              </select>
            </div>

            {/* Feature Checkboxes */}
            <div className="space-y-3 pt-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">Technical Integrations</span>
              
              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center gap-2.5 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={hasAccounts}
                    onChange={(e) => setHasAccounts(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-50 accent-blue-600"
                  />
                  <span className="text-xs font-bold text-slate-700 uppercase">User Accounts</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={hasEcommerce}
                    onChange={(e) => setHasEcommerce(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-50 accent-blue-600"
                  />
                  <span className="text-xs font-bold text-slate-700 uppercase">E-Commerce</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={hasCms}
                    onChange={(e) => setHasCms(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-50 accent-blue-600"
                  />
                  <span className="text-xs font-bold text-slate-700 uppercase">CMS / Blog</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={hasSeo}
                    onChange={(e) => setHasSeo(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-50 accent-blue-600"
                  />
                  <span className="text-xs font-bold text-slate-700 uppercase">SEO Setup</span>
                </label>
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6" id="webcost-results-panel">
            <h3 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3">Cost Breakdown Projections</h3>

            <div className="bg-slate-50 border-l-4 border-blue-600 rounded-xl p-5 text-center shadow-inner">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Project Cost Benchmark</span>
              <div className="text-2xl sm:text-3xl font-black text-blue-600 mt-1" id="webcost-output-range">
                ₹{minCost.toLocaleString()} - ₹{maxCost.toLocaleString()}
              </div>
            </div>

            <div className="border-b border-slate-100 pb-4 text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Time Estimate</span>
              <span className="text-lg font-black text-slate-950" id="webcost-output-hours">{hoursEstimate} Billable Hours</span>
            </div>

            <div className="space-y-2 text-xs text-slate-500 font-medium">
              <div className="font-bold text-slate-950 uppercase tracking-wider mb-2">Technical Summary</div>
              <div className="flex justify-between"><span>Base hours (pages):</span> <span className="font-semibold">{pages * 8} hrs</span></div>
              <div className="flex justify-between"><span>Additional integrations:</span> <span className="font-semibold">{hoursEstimate - (pages * 8)} hrs</span></div>
              <div className="flex justify-between"><span>Developer standard rate:</span> <span className="font-semibold">₹{designLevel === 'premium' ? 2000 : 1200}/hr benchmark</span></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
