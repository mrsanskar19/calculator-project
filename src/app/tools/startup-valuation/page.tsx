'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function StartupValuationCalculator() {
  // Quantitative/VC Method states
  const [projectedRevY5, setProjectedRevY5] = useState<number>(50000000); // 5 Crore
  const [profitMarginY5, setProfitMarginY5] = useState<number>(20); // 20% Net Profit
  const [sectorMultiple, setSectorMultiple] = useState<number>(8); // 8x sector multiple
  const [discountRate, setDiscountRate] = useState<number>(25); // 25% discount rate

  // Berkus Method states (Values in Lakhs, max 25 Lakhs / 2,500,000 INR per metric)
  const [berkusIdea, setBerkusIdea] = useState<number>(2000000);
  const [berkusPrototype, setBerkusPrototype] = useState<number>(1500000);
  const [berkusTeam, setBerkusTeam] = useState<number>(2000000);
  const [berkusPartners, setBerkusPartners] = useState<number>(1000000);
  const [berkusRollout, setBerkusRollout] = useState<number>(1500000);

  const [vcValuation, setVcValuation] = useState<number>(0);
  const [berkusValuation, setBerkusValuation] = useState<number>(0);
  const [averageValuation, setAverageValuation] = useState<number>(0);

  useEffect(() => {
    // 1. Venture Capital (VC) Method
    // Exit Value = Year 5 Net Income * Sector Multiple
    const y5Income = projectedRevY5 * (profitMarginY5 / 100);
    const exitVal = y5Income * sectorMultiple;
    // Post-money Valuation = Exit Value / (1 + Discount Rate)^5
    const discountFactor = Math.pow(1 + discountRate / 100, 5);
    const vcVal = exitVal / discountFactor;

    // 2. Berkus Method
    const berkusVal = berkusIdea + berkusPrototype + berkusTeam + berkusPartners + berkusRollout;

    // 3. Average Valuation
    const average = (vcVal + berkusVal) / 2;

    setVcValuation(Math.round(vcVal));
    setBerkusValuation(berkusVal);
    setAverageValuation(Math.round(average));
  }, [projectedRevY5, profitMarginY5, sectorMultiple, discountRate, berkusIdea, berkusPrototype, berkusTeam, berkusPartners, berkusRollout]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Startup Valuation Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Analyze startup worth using Venture Capital and Berkus metrics in Indian Rupees (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Quantitative Inputs & Berkus Scorecard */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Quantitative (VC Method) Panel */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-4">
              <h2 className="text-lg font-bold text-slate-950 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                Venture Capital Method Parameters
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Projected Year 5 Revenue (₹)</label>
                  <input
                    type="number"
                    id="valuation-input-revenue"
                    value={projectedRevY5}
                    onChange={(e) => setProjectedRevY5(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Year 5 Profit Margin (%)</label>
                  <input
                    type="number"
                    value={profitMarginY5}
                    onChange={(e) => setProfitMarginY5(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Industry Valuation Multiple</label>
                  <input
                    type="number"
                    value={sectorMultiple}
                    onChange={(e) => setSectorMultiple(Math.max(1, parseFloat(e.target.value) || 1))}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Discount Rate / Cost of Capital (%)</label>
                  <input
                    type="number"
                    value={discountRate}
                    onChange={(e) => setDiscountRate(Math.max(1, parseFloat(e.target.value) || 1))}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Berkus Scorecard Panel */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-4">
              <h2 className="text-lg font-bold text-slate-950 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                Berkus Scorecard Metrics (Max ₹25L each)
              </h2>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Soundness of Core Idea (₹{berkusIdea.toLocaleString('en-IN')})</span>
                  </div>
                  <input type="range" min="0" max="2500000" step="100000" value={berkusIdea} onChange={(e) => setBerkusIdea(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Prototype & Product Quality (₹{berkusPrototype.toLocaleString('en-IN')})</span>
                  </div>
                  <input type="range" min="0" max="2500000" step="100000" value={berkusPrototype} onChange={(e) => setBerkusPrototype(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Management Team Strength (₹{berkusTeam.toLocaleString('en-IN')})</span>
                  </div>
                  <input type="range" min="0" max="2500000" step="100000" value={berkusTeam} onChange={(e) => setBerkusTeam(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Strategic Relationships & Alliance (₹{berkusPartners.toLocaleString('en-IN')})</span>
                  </div>
                  <input type="range" min="0" max="2500000" step="100000" value={berkusPartners} onChange={(e) => setBerkusPartners(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Product Rollout & Sales Pipeline (₹{berkusRollout.toLocaleString('en-IN')})</span>
                  </div>
                  <input type="range" min="0" max="2500000" step="100000" value={berkusRollout} onChange={(e) => setBerkusRollout(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>
              </div>
            </div>

          </div>

          {/* Results Side */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Main valuation numbers */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Average Pre-Money Valuation</span>
              <div className="text-3xl font-black text-blue-600 mt-2" id="valuation-output-average">
                ₹{averageValuation.toLocaleString('en-IN')}
              </div>
              
              <div className="border-t border-slate-100 pt-4 mt-6 space-y-3 font-medium text-xs text-slate-700">
                <div className="flex justify-between">
                  <span>VC Discounted Value:</span>
                  <span className="font-bold text-slate-900">₹{vcValuation.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Berkus Credit Value:</span>
                  <span className="font-bold text-slate-900">₹{berkusValuation.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Explanatory definitions */}
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-slate-950 uppercase tracking-wider">Methodology Explainer</h3>
              
              <div className="text-xs text-slate-500 space-y-2 leading-relaxed font-medium">
                <p>• <span className="font-bold text-slate-700">VC Method:</span> Projects exit valuations using multiplier multiples of Year 5 Earnings, then discounts the exit value backwards using pre-agreed hurdle/discount rates.</p>
                <p>• <span className="font-bold text-slate-700">Berkus Method:</span> Ranks pre-revenue tech startups by assigning specific pre-money value brackets across key operational milestones.</p>
              </div>
            </div>

          </div>
          
        </div>
      </section>
    </div>
  );
}
