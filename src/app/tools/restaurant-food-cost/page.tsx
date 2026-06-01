'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function RestaurantFoodCostCalculator() {
  const [ingredientCost, setIngredientCost] = useState('150.00');
  const [targetCostPct, setTargetCostPct] = useState('30'); // standard food cost ratio 25-35%

  const [sellingPrice, setSellingPrice] = useState(0);
  const [grossProfit, setGrossProfit] = useState(0);
  const [markupMultiplier, setMarkupMultiplier] = useState(0);

  const presets = ['25', '30', '33', '35', '40'];

  useEffect(() => {
    const cost = parseFloat(ingredientCost) || 0;
    const pct = parseFloat(targetCostPct) || 1;

    // sp = cost / (pct_fraction)
    const sp = cost / (pct / 100);
    const profit = sp - cost;
    const markup = cost > 0 ? sp / cost : 0;

    setSellingPrice(Math.round(sp * 100) / 100);
    setGrossProfit(Math.round(profit * 100) / 100);
    setMarkupMultiplier(Math.round(markup * 10) / 10);
  }, [ingredientCost, targetCostPct]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="foodcost-calculator-title">Restaurant Food Cost Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Calculate target selling prices, plate margins, and ingredient costs under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col justify-between">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Enter Details</h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Raw Ingredient Cost (₹)</label>
                <input
                  type="number"
                  id="foodcost-input-cost"
                  value={ingredientCost}
                  onChange={(e) => setIngredientCost(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Target Food Cost (%)</label>
                
                {/* Presets Grid */}
                <div className="grid grid-cols-5 gap-2 mb-3">
                  {presets.map((val) => (
                    <button
                      key={val}
                      type="button"
                      id={`foodcost-btn-preset-${val}`}
                      onClick={() => setTargetCostPct(val)}
                      className={`py-2.5 text-xs font-extrabold rounded-lg border transition-all duration-150 cursor-pointer ${
                        targetCostPct === val
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {val}%
                    </button>
                  ))}
                </div>

                <input
                  type="number"
                  id="foodcost-input-pct"
                  value={targetCostPct}
                  onChange={(e) => setTargetCostPct(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="Custom cost %"
                  min="1"
                  max="100"
                  step="1"
                  required
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6" id="foodcost-results-panel">
            <h3 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3">Plate Margins</h3>

            <div className="bg-slate-50 border-l-4 border-blue-600 rounded-xl p-5 text-center shadow-inner">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Suggested Menu Price</span>
              <div className="text-3xl sm:text-4xl font-black text-blue-600 mt-1" id="foodcost-output-price">
                ₹{sellingPrice.toFixed(2)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center border-b border-slate-100 pb-6">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Gross Profit / Plate</span>
                <span className="text-base sm:text-lg font-bold text-slate-950" id="foodcost-output-profit">₹{grossProfit.toFixed(2)}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Markup Multiplier</span>
                <span className="text-base sm:text-lg font-bold text-blue-600" id="foodcost-output-markup">{markupMultiplier}x Price</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-xs p-4 bg-slate-50 border border-slate-100 rounded-xl font-bold uppercase tracking-wider text-slate-500">
              <span>Standard Cost benchmark:</span>
              <span className="font-extrabold text-slate-950 text-xs">28% - 35% Ideal Ratio</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
