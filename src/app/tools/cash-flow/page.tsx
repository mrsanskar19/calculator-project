'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CashFlowCalculator() {
  const [startingBalance, setStartingBalance] = useState<number>(500000);
  
  // Inflows
  const [salesRevenue, setSalesRevenue] = useState<number>(250000);
  const [otherInflow, setOtherInflow] = useState<number>(15000);
  const [assetSales, setAssetSales] = useState<number>(50000);
  const [equityFinancing, setEquityFinancing] = useState<number>(100000);

  // Outflows
  const [salariesRent, setSalariesRent] = useState<number>(120000);
  const [inventoryCost, setInventoryCost] = useState<number>(60000);
  const [equipmentPurchase, setEquipmentPurchase] = useState<number>(80000);
  const [debtRepayment, setDebtRepayment] = useState<number>(30000);

  const [netOperating, setNetOperating] = useState<number>(0);
  const [netInvesting, setNetInvesting] = useState<number>(0);
  const [netFinancing, setNetFinancing] = useState<number>(0);
  const [totalInflows, setTotalInflows] = useState<number>(0);
  const [totalOutflows, setTotalOutflows] = useState<number>(0);
  const [netCashFlow, setNetCashFlow] = useState<number>(0);
  const [endingBalance, setEndingBalance] = useState<number>(0);

  useEffect(() => {
    const totalIn = salesRevenue + otherInflow + assetSales + equityFinancing;
    const totalOut = salariesRent + inventoryCost + equipmentPurchase + debtRepayment;
    
    const operating = (salesRevenue + otherInflow) - (salariesRent + inventoryCost);
    const investing = assetSales - equipmentPurchase;
    const financing = equityFinancing - debtRepayment;

    const netChange = totalIn - totalOut;
    const ending = startingBalance + netChange;

    setTotalInflows(totalIn);
    setTotalOutflows(totalOut);
    setNetOperating(operating);
    setNetInvesting(investing);
    setNetFinancing(financing);
    setNetCashFlow(netChange);
    setEndingBalance(ending);
  }, [
    startingBalance, salesRevenue, otherInflow, assetSales, 
    equityFinancing, salariesRent, inventoryCost, equipmentPurchase, debtRepayment
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Cash Flow Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Monitor cash inflows and outflows across operating, investing, and financing divisions in Indian Rupees (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Inputs Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Opening Balance */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Beginning Cash Balance (₹)</label>
              <input
                type="number"
                id="cash-flow-input-beginning"
                value={startingBalance}
                onChange={(e) => setStartingBalance(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 text-lg"
              />
            </div>

            {/* Inflows Card */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-4">
              <h2 className="text-lg font-bold text-slate-950 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                Cash Inflows
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Sales & Operating Income (₹)</label>
                  <input
                    type="number"
                    id="cash-flow-input-inflows"
                    value={salesRevenue}
                    onChange={(e) => setSalesRevenue(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Other Operating Inflows (₹)</label>
                  <input
                    type="number"
                    value={otherInflow}
                    onChange={(e) => setOtherInflow(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Asset Sales / Investing Inflow (₹)</label>
                  <input
                    type="number"
                    value={assetSales}
                    onChange={(e) => setAssetSales(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Equity / Debt Financing Inflows (₹)</label>
                  <input
                    type="number"
                    value={equityFinancing}
                    onChange={(e) => setEquityFinancing(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Outflows Card */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-4">
              <h2 className="text-lg font-bold text-slate-950 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                Cash Outflows
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Salaries, Wages & Rent (₹)</label>
                  <input
                    type="number"
                    value={salariesRent}
                    onChange={(e) => setSalariesRent(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Inventory / Materials Outflow (₹)</label>
                  <input
                    type="number"
                    value={inventoryCost}
                    onChange={(e) => setInventoryCost(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Equipment / Asset Capital Purchases (₹)</label>
                  <input
                    type="number"
                    value={equipmentPurchase}
                    onChange={(e) => setEquipmentPurchase(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Debt Repayment / Dividends (₹)</label>
                  <input
                    type="number"
                    value={debtRepayment}
                    onChange={(e) => setDebtRepayment(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-medium"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-1 space-y-6">
            {/* Net Ending Balance */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Projected Ending Cash</span>
              <div className="text-3xl font-black text-blue-600 mt-1" id="cash-flow-output-ending">
                ₹{endingBalance.toLocaleString('en-IN')}
              </div>
              
              <div className="border-t border-slate-100 pt-4 mt-4 space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-500">Net Flow Change:</span>
                  <span className={`font-bold ${netCashFlow >= 0 ? 'text-emerald-600' : 'text-rose-500'}`} id="cash-flow-output-net">
                    {netCashFlow >= 0 ? '+' : ''}₹{netCashFlow.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            {/* Division Breakdown */}
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl shadow-md space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">Statement of Cash Flows</h3>
              
              <div className="space-y-3 text-xs font-medium text-slate-700">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span>Operating Net Flow:</span>
                  <span className={`font-bold ${netOperating >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                    ₹{netOperating.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span>Investing Net Flow:</span>
                  <span className={`font-bold ${netInvesting >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                    ₹{netInvesting.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between pb-2">
                  <span>Financing Net Flow:</span>
                  <span className={`font-bold ${netFinancing >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                    ₹{netFinancing.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-3 text-[11px] leading-relaxed text-slate-500">
                A healthy business generates positive operating cash flow. Financing inflow provides liquidity, while investing outflows signal expansion.
              </div>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
