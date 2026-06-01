'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CACCalculator() {
  const [marketingSpend, setMarketingSpend] = useState<number>(50000);
  const [salesSpend, setSalesSpend] = useState<number>(20000);
  const [softwareCost, setSoftwareCost] = useState<number>(10000);
  const [teamSalaries, setTeamSalaries] = useState<number>(80000);
  const [overheadCost, setOverheadCost] = useState<number>(15000);
  const [customersAcquired, setCustomersAcquired] = useState<number>(250);

  const [totalCost, setTotalCost] = useState<number>(0);
  const [cacValue, setCacValue] = useState<number>(0);

  useEffect(() => {
    const total = marketingSpend + salesSpend + softwareCost + teamSalaries + overheadCost;
    const cac = customersAcquired > 0 ? (total / customersAcquired) : 0;
    
    setTotalCost(total);
    setCacValue(cac);
  }, [marketingSpend, salesSpend, softwareCost, teamSalaries, overheadCost, customersAcquired]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Customer Acquisition Cost (CAC) Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Calculate your exact CAC in Indian Rupees (₹) to audit unit economics and improve marketing efficiency.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Expense Parameters</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Marketing Spend (₹)</label>
                <input
                  type="number"
                  id="cac-input-marketing"
                  value={marketingSpend}
                  onChange={(e) => setMarketingSpend(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 50000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Sales Promotion Spend (₹)</label>
                <input
                  type="number"
                  value={salesSpend}
                  onChange={(e) => setSalesSpend(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 20000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Marketing Tools & SaaS (₹)</label>
                <input
                  type="number"
                  value={softwareCost}
                  onChange={(e) => setSoftwareCost(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 10000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Marketing & Sales Salaries (₹)</label>
                <input
                  type="number"
                  value={teamSalaries}
                  onChange={(e) => setTeamSalaries(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 80000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Overhead Costs (₹)</label>
                <input
                  type="number"
                  value={overheadCost}
                  onChange={(e) => setOverheadCost(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 15000"
                />
              </div>

              <div className="border-t border-slate-150 pt-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-750 mb-2">New Customers Acquired</label>
                <input
                  type="number"
                  id="cac-input-customers"
                  value={customersAcquired}
                  onChange={(e) => setCustomersAcquired(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 250"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Primary Calculations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Customer Acquisition Cost (CAC)</span>
                <div className="text-3xl font-black text-blue-600 mt-1" id="cac-output-cac">
                  ₹{cacValue.toFixed(2)}
                </div>
                <p className="text-xs text-slate-500 mt-2">Average marketing & sales spend to win 1 buyer.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Total Acquisition Investment</span>
                <div className="text-3xl font-black text-slate-800 mt-1">
                  ₹{totalCost.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-slate-500 mt-2">Combined expenditures across all divisions.</p>
              </div>
            </div>

            {/* Visual breakdown of spent components */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-4">
              <h3 className="text-lg font-bold text-slate-950">Expense Contribution Map</h3>
              
              <div className="h-6 w-full bg-slate-100 rounded-full overflow-hidden flex">
                <div className="bg-blue-600 h-full transition-all" style={{ width: `${(marketingSpend / Math.max(1, totalCost)) * 100}%` }} title="Direct Marketing" />
                <div className="bg-indigo-500 h-full transition-all" style={{ width: `${(salesSpend / Math.max(1, totalCost)) * 100}%` }} title="Sales Promotion" />
                <div className="bg-sky-400 h-full transition-all" style={{ width: `${(softwareCost / Math.max(1, totalCost)) * 100}%` }} title="SaaS/Tools" />
                <div className="bg-emerald-500 h-full transition-all" style={{ width: `${(teamSalaries / Math.max(1, totalCost)) * 100}%` }} title="Salaries" />
                <div className="bg-amber-500 h-full transition-all" style={{ width: `${(overheadCost / Math.max(1, totalCost)) * 100}%` }} title="Overheads" />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs text-slate-500 font-medium pt-2">
                <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>Marketing: {((marketingSpend / Math.max(1, totalCost)) * 100).toFixed(0)}%</div>
                <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>Sales Promo: {((salesSpend / Math.max(1, totalCost)) * 100).toFixed(0)}%</div>
                <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>SaaS Tools: {((softwareCost / Math.max(1, totalCost)) * 100).toFixed(0)}%</div>
                <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>Salaries: {((teamSalaries / Math.max(1, totalCost)) * 100).toFixed(0)}%</div>
                <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>Overhead: {((overheadCost / Math.max(1, totalCost)) * 100).toFixed(0)}%</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
