'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function InventoryCalculator() {
  const [cogs, setCogs] = useState<number>(1200000); // Annual COGS in INR
  const [beginInventory, setBeginInventory] = useState<number>(250000); // Beginning Inventory
  const [endInventory, setEndInventory] = useState<number>(150000); // Ending Inventory

  // ROP parameters
  const [annualUnitsSold, setAnnualUnitsSold] = useState<number>(12000);
  const [leadTimeDays, setLeadTimeDays] = useState<number>(14); // supplier lead time in days
  const [maxDailySales, setMaxDailySales] = useState<number>(45); // max units sold in a single day
  const [maxLeadTimeDays, setMaxLeadTimeDays] = useState<number>(20); // max supplier lead time in days

  // Outputs
  const [avgInventory, setAvgInventory] = useState<number>(0);
  const [turnoverRatio, setTurnoverRatio] = useState<number>(0);
  const [dsi, setDsi] = useState<number>(0);
  
  const [dailySalesAvg, setDailySalesAvg] = useState<number>(0);
  const [safetyStock, setSafetyStock] = useState<number>(0);
  const [reorderPoint, setReorderPoint] = useState<number>(0);

  const calculateInventory = () => {
    // 1. Average Inventory
    const average = (beginInventory + endInventory) / 2;
    setAvgInventory(average);

    // 2. Turnover Ratio = COGS / Average Inventory
    const turnover = average > 0 ? cogs / average : 0;
    setTurnoverRatio(turnover);

    // 3. Days Sales in Inventory (DSI) = 365 / Turnover
    const daysSales = turnover > 0 ? 365 / turnover : 0;
    setDsi(daysSales);

    // 4. Daily Sales Average
    const dailyAvg = annualUnitsSold / 365;
    setDailySalesAvg(dailyAvg);

    // 5. Safety Stock = (Max Daily Sales * Max Lead Time) - (Avg Daily Sales * Avg Lead Time)
    const safety = (maxDailySales * maxLeadTimeDays) - (dailyAvg * leadTimeDays);
    const finalSafety = Math.max(0, Math.ceil(safety));
    setSafetyStock(finalSafety);

    // 6. Reorder Point (ROP) = (Avg Daily Sales * Lead Time) + Safety Stock
    const rop = (dailyAvg * leadTimeDays) + finalSafety;
    setReorderPoint(Math.ceil(rop));
  };

  useEffect(() => {
    calculateInventory();
  }, [cogs, beginInventory, endInventory, annualUnitsSold, leadTimeDays, maxDailySales, maxLeadTimeDays]);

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
            Inventory & Reorder Point Calculator
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Audit inventory turnover indexes, Days Sales of Inventory (DSI), Safety Stock levels, and precise replenishment Reorder Points (ROP) in ₹.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs Column */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-5">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">Financial Stock metrics</h2>

            {/* Annual COGS */}
            <div>
              <label htmlFor="inventory-input-cogs" className="block text-sm font-semibold text-slate-700 mb-1">
                Annual COGS (₹)
              </label>
              <input
                type="number"
                id="inventory-input-cogs"
                value={cogs}
                onChange={(e) => setCogs(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
              />
            </div>

            {/* Beginning & Ending Inventory */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="inventory-input-begin" className="block text-xxs font-bold text-slate-500 mb-0.5">Beginning Stock (₹)</label>
                <input
                  type="number"
                  id="inventory-input-begin"
                  value={beginInventory}
                  onChange={(e) => setBeginInventory(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>
              <div>
                <label htmlFor="inventory-input-end" className="block text-xxs font-bold text-slate-500 mb-0.5">Ending Stock (₹)</label>
                <input
                  type="number"
                  id="inventory-input-end"
                  value={endInventory}
                  onChange={(e) => setEndInventory(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-4">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Operational Demand</span>

              {/* Annual units sold */}
              <div>
                <label htmlFor="inventory-input-units" className="block text-sm font-semibold text-slate-700 mb-1">
                  Annual Units Sold
                </label>
                <input
                  type="number"
                  id="inventory-input-units"
                  value={annualUnitsSold}
                  onChange={(e) => setAnnualUnitsSold(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>

              {/* Lead Time & Max Daily Sales */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="inventory-input-lead" className="block text-xxs font-bold text-slate-500 mb-0.5">Lead Time (days)</label>
                  <input
                    type="number"
                    id="inventory-input-lead"
                    value={leadTimeDays}
                    onChange={(e) => setLeadTimeDays(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="inventory-input-maxlead" className="block text-xxs font-bold text-slate-500 mb-0.5">Max Lead (days)</label>
                  <input
                    type="number"
                    id="inventory-input-maxlead"
                    value={maxLeadTimeDays}
                    onChange={(e) => setMaxLeadTimeDays(Math.max(leadTimeDays, parseInt(e.target.value) || leadTimeDays))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inventory-input-maxsales" className="block text-sm font-semibold text-slate-700 mb-1">
                  Max Daily Sales (units)
                </label>
                <input
                  type="number"
                  id="inventory-input-maxsales"
                  value={maxDailySales}
                  onChange={(e) => setMaxDailySales(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="md:col-span-2 space-y-6">
            {/* Total rate display card */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Calculated Reorder Point (ROP)</span>
              <div className="mt-2 flex flex-col sm:flex-row sm:items-baseline sm:gap-4 justify-center md:justify-start">
                <span className="text-5xl font-black text-slate-950 animate-pulse" id="inventory-output-rop">
                  {reorderPoint} <span className="text-2xl font-semibold text-slate-500">units</span>
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-500">
                Place a new restock order immediately when warehouse stock balances drop to this quantity.
              </p>

              {/* stats overview */}
              <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col sm:flex-row justify-between gap-4 text-xs font-semibold text-slate-500">
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Average Daily Sales</span>
                  <span className="text-sm font-black text-slate-800">{dailySalesAvg.toFixed(1)} units</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Safety Stock Buffer</span>
                  <span className="text-sm font-black text-blue-600">{safetyStock} units</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Inventory Turnover</span>
                  <span className="text-sm font-black text-slate-800" id="inventory-output-turnover">{turnoverRatio.toFixed(2)}x / yr</span>
                </div>
              </div>
            </div>

            {/* Bill Details */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 font-display">Logistics & Asset Diagnostics</h3>
              
              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Average inventory valuation</span>
                <span className="font-bold text-slate-900">₹{avgInventory.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Days Sales of Inventory (DSI)</span>
                <span className="font-bold text-slate-900">{dsi.toFixed(1)} days</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Demand during lead time</span>
                <span className="font-bold text-slate-900">{Math.ceil(dailySalesAvg * leadTimeDays)} units</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1">
                <span className="font-semibold text-slate-500">Stock Turnover Health</span>
                <span className="font-bold text-emerald-600">
                  {turnoverRatio >= 8 ? 'Excellent (High Velocity)' : turnoverRatio >= 4 ? 'Good (Balanced)' : 'Slow (Capital Trapped)'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
