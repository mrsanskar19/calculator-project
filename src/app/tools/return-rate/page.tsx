'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ReturnRateCalculator() {
  const [salesVolume, setSalesVolume] = useState<number>(500); // units sold
  const [sellingPrice, setSellingPrice] = useState<number>(800); // ₹
  const [cogs, setCogs] = useState<number>(300); // ₹

  const [returnedUnits, setReturnedUnits] = useState<number>(65); // units returned
  const [reverseShippingFee, setReverseShippingFee] = useState<number>(90); // ₹ reverse fee per return
  const [repackagingFee, setRepackagingFee] = useState<number>(30); // ₹ refurbish fee per return
  const [salvageRate, setSalvageRate] = useState<number>(80); // % of returned units resellable

  // Outputs
  const [returnRate, setReturnRate] = useState<number>(0);
  const [grossRevenue, setGrossRevenue] = useState<number>(0);
  const [netRevenue, setNetRevenue] = useState<number>(0);
  const [expectedProfitPreReturn, setExpectedProfitPreReturn] = useState<number>(0);
  const [actualProfitPostReturn, setActualProfitPostReturn] = useState<number>(0);
  const [totalReturnCost, setTotalReturnCost] = useState<number>(0);
  const [profitErosion, setProfitErosion] = useState<number>(0);

  const calculateReturnRate = () => {
    // 1. Return Rate %
    const rate = salesVolume > 0 ? (returnedUnits / salesVolume) * 100 : 0;
    setReturnRate(rate);

    // 2. Revenues
    const grossRev = salesVolume * sellingPrice;
    setGrossRevenue(grossRev);

    // Net Revenue = Gross - (Returned Units * Selling Price) (refunded to customer)
    const netRev = Math.max(0, grossRev - (returnedUnits * sellingPrice));
    setNetRevenue(netRev);

    // 3. Expected Profit (If zero returns occurred)
    const preProfit = salesVolume * (sellingPrice - cogs);
    setExpectedProfitPreReturn(preProfit);

    // 4. Return Penalties
    // Logistics penalty
    const logisticsPenalty = returnedUnits * reverseShippingFee;
    // Repackaging/refurbish cost
    const refurbishCost = returnedUnits * repackagingFee;
    // Damaged inventory cost (non-salvageable COGS is purely lost)
    const damagedUnitsCount = returnedUnits * (1 - salvageRate / 100);
    const inventoryLoss = damagedUnitsCount * cogs;

    const returnLoss = logisticsPenalty + refurbishCost + inventoryLoss;
    setTotalReturnCost(returnLoss);

    // 5. Post return actual profit
    // COGS for sold and kept items = (Sales - Returned) * COGS
    // COGS for returned resellable units = Resellable * COGS (re-inventoried, so not lost, just refurbished)
    // COGS for damaged = Damaged * COGS (fully lost, already added to returnLoss)
    // Actual profit = Net Revenue - (Sales - Returned)*COGS - returnLoss
    const soldAndKeptUnits = salesVolume - returnedUnits;
    const actualProfit = netRev - (soldAndKeptUnits * cogs) - returnLoss;
    setActualProfitPostReturn(actualProfit);

    // 6. Profit Erosion Index (how much profit was lost due to returns!)
    const erosion = preProfit > 0 ? ((preProfit - actualProfit) / preProfit) * 100 : 0;
    setProfitErosion(erosion);
  };

  useEffect(() => {
    calculateReturnRate();
  }, [salesVolume, sellingPrice, cogs, returnedUnits, reverseShippingFee, repackagingFee, salvageRate]);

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
            Return Rate & Profit Erosion Calculator
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Measure how product returns impact your e-commerce bottom line in ₹. Estimate reverse shipping, restock labor, and inventory write-offs.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs Column */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-5">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">E-commerce Sales</h2>

            {/* Sales Volume */}
            <div>
              <label htmlFor="return-input-sales" className="block text-sm font-semibold text-slate-700 mb-1">
                Total Units Sold
              </label>
              <input
                type="number"
                id="return-input-sales"
                value={salesVolume}
                onChange={(e) => setSalesVolume(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
              />
            </div>

            {/* Selling Price & COGS */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="return-input-price" className="block text-xs font-semibold text-slate-700 mb-1">
                  Sale Price (₹)
                </label>
                <input
                  type="number"
                  id="return-input-price"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>

              <div>
                <label htmlFor="return-input-cogs" className="block text-xs font-semibold text-slate-700 mb-1">
                  COGS (₹)
                </label>
                <input
                  type="number"
                  id="return-input-cogs"
                  value={cogs}
                  onChange={(e) => setCogs(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-4">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Return Incident Details</span>

              {/* Returned Units */}
              <div>
                <label htmlFor="return-input-returned" className="block text-sm font-semibold text-slate-700 mb-1">
                  Returned Units
                </label>
                <input
                  type="number"
                  id="return-input-returned"
                  value={returnedUnits}
                  onChange={(e) => setReturnedUnits(Math.min(salesVolume, Math.max(0, parseInt(e.target.value) || 0)))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>

              {/* Penalties */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="return-input-penalty" className="block text-xxs font-bold text-slate-500 mb-0.5">Reverse Ship (₹)</label>
                  <input
                    type="number"
                    id="return-input-penalty"
                    value={reverseShippingFee}
                    onChange={(e) => setReverseShippingFee(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="return-input-repack" className="block text-xxs font-bold text-slate-500 mb-0.5">Restocking (₹)</label>
                  <input
                    type="number"
                    id="return-input-repack"
                    value={repackagingFee}
                    onChange={(e) => setRepackagingFee(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
              </div>

              {/* Salvage rate slider */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="return-input-salvage" className="block text-xs font-semibold text-slate-700">
                    Inventory Salvage Rate
                  </label>
                  <span className="text-xs font-bold text-blue-600">{salvageRate}%</span>
                </div>
                <input
                  type="range"
                  id="return-input-salvage"
                  min="0"
                  max="100"
                  value={salvageRate}
                  onChange={(e) => setSalvageRate(parseInt(e.target.value) || 0)}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="md:col-span-2 space-y-6">
            {/* Total rate display card */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Calculated Return Incident Rate</span>
              <div className="mt-2 flex flex-col sm:flex-row sm:items-baseline sm:gap-4 justify-center md:justify-start">
                <span className="text-5xl font-black text-slate-950" id="return-output-rate">
                  {returnRate.toFixed(1)}%
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  ({returnedUnits} out of {salesVolume} units)
                </span>
              </div>

              {/* Return cost summary */}
              <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col sm:flex-row justify-between gap-4 text-xs font-semibold text-slate-500">
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Gross Profits Expected</span>
                  <span className="text-sm font-black text-slate-800">₹{expectedProfitPreReturn.toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Actual Profits Realized</span>
                  <span className="text-sm font-black text-emerald-600">₹{Number(actualProfitPostReturn.toFixed(2)).toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Return Expenses Outflow</span>
                  <span className="text-sm font-black text-rose-600" id="return-output-loss">
                    -₹{Number(totalReturnCost.toFixed(2)).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            {/* Bill Details */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 font-display">Profit Erosion Indicators</h3>
              
              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Reverse shipping costs</span>
                <span className="font-bold text-slate-900">₹{(returnedUnits * reverseShippingFee).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Repackaging & restocking fee</span>
                <span className="font-bold text-slate-900">₹{(returnedUnits * repackagingFee).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Damaged inventory loss ({100 - salvageRate}% of returns)</span>
                <span className="font-bold text-slate-900">
                  ₹{(returnedUnits * (1 - salvageRate / 100) * cogs).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Refunded Sales Volume</span>
                <span className="font-bold text-slate-900">₹{(returnedUnits * sellingPrice).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1">
                <span className="font-semibold text-slate-500">Profit Erosion Score</span>
                <span className="font-bold text-rose-600">{profitErosion.toFixed(1)}% of profits eaten</span>
              </div>
            </div>

            {/* Graphic erosion visualizer */}
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
              <h4 className="text-sm font-bold text-blue-900 mb-2">Erosion Impact Scale</h4>
              <div className="w-full bg-blue-200/50 rounded-full h-3 overflow-hidden flex">
                <div 
                  className="bg-blue-600 h-full" 
                  style={{ width: `${Math.max(0, 100 - profitErosion)}%` }}
                  title="Remaining profit"
                />
                <div 
                  className="bg-rose-500 h-full" 
                  style={{ width: `${Math.min(100, profitErosion)}%` }}
                  title="Eroded profit"
                />
              </div>
              <div className="flex justify-between text-xxs font-bold uppercase tracking-wider text-blue-700 mt-2">
                <span>Healthy Realized Profit ({Math.round(100 - profitErosion)}%)</span>
                <span>Eroded Loss Margin ({Math.round(profitErosion)}%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
