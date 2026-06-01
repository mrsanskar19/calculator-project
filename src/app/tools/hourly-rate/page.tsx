'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HourlyRateCalculator() {
  const [desiredIncome, setDesiredIncome] = useState<number>(1200000); // 12 Lakhs desired net income
  const [businessExpenses, setBusinessExpenses] = useState<number>(150000); // Business costs (software, laptop, etc.)
  const [taxRate, setTaxRate] = useState<number>(20); // Income Tax Rate (%)
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState<number>(30);
  const [vacationWeeks, setVacationWeeks] = useState<number>(4); // Weeks off per year
  const [adminOverheadPercent, setAdminOverheadPercent] = useState<number>(25); // Non-billable overhead (%)

  const [grossRequiredIncome, setGrossRequiredIncome] = useState<number>(0);
  const [totalAnnualTarget, setTotalAnnualTarget] = useState<number>(0);
  const [billableWeeks, setBillableWeeks] = useState<number>(0);
  const [billableHoursPerYear, setBillableHoursPerYear] = useState<number>(0);
  const [requiredHourlyRate, setRequiredHourlyRate] = useState<number>(0);
  const [requiredMonthlyRevenue, setRequiredMonthlyRevenue] = useState<number>(0);

  useEffect(() => {
    // Net Income / (1 - TaxRate/100) = Gross Income required
    let grossIncome = desiredIncome;
    if (taxRate < 100) {
      grossIncome = desiredIncome / (1 - taxRate / 100);
    }

    const totalAnnual = grossIncome + businessExpenses;
    const activeWeeks = Math.max(1, 52 - vacationWeeks);
    const rawHours = activeWeeks * billableHoursPerWeek;
    
    // Adjust for non-billable administrative hours (bookkeeping, pitches, breaks)
    const activeHours = rawHours * (1 - adminOverheadPercent / 100);
    
    const hourly = activeHours > 0 ? (totalAnnual / activeHours) : 0;
    const monthly = totalAnnual / 12;

    setGrossRequiredIncome(grossIncome);
    setTotalAnnualTarget(totalAnnual);
    setBillableWeeks(activeWeeks);
    setBillableHoursPerYear(Math.round(activeHours));
    setRequiredHourlyRate(Math.ceil(hourly));
    setRequiredMonthlyRevenue(Math.round(monthly));
  }, [desiredIncome, businessExpenses, taxRate, billableHoursPerWeek, vacationWeeks, adminOverheadPercent]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Hourly Rate Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Calculate your minimum sustainable hourly rate and monthly billing milestones in INR (₹) to hit your net earnings goal.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Financial Goals</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Target Net Salary / Yr (₹)</label>
                <input
                  type="number"
                  id="hourly-input-income"
                  value={desiredIncome}
                  onChange={(e) => setDesiredIncome(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 1200000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Annual Business Expenses (₹)</label>
                <input
                  type="number"
                  id="hourly-input-expenses"
                  value={businessExpenses}
                  onChange={(e) => setBusinessExpenses(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 150000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Income Tax Rate (%)</label>
                <input
                  type="number"
                  value={taxRate}
                  onChange={(e) => setTaxRate(Math.min(99, Math.max(0, parseFloat(e.target.value) || 0)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Billable Hours per Week</label>
                <input
                  type="number"
                  value={billableHoursPerWeek}
                  onChange={(e) => setBillableHoursPerWeek(Math.max(1, parseFloat(e.target.value) || 1))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Vacation Weeks off / Yr</label>
                <input
                  type="number"
                  value={vacationWeeks}
                  onChange={(e) => setVacationWeeks(Math.min(51, Math.max(0, parseInt(e.target.value) || 0)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 4"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Admin/Non-Billable time (%)</label>
                <input
                  type="number"
                  value={adminOverheadPercent}
                  onChange={(e) => setAdminOverheadPercent(Math.min(90, Math.max(0, parseFloat(e.target.value) || 0)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 25"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Required Hourly Rate</span>
                <div className="text-3xl font-black text-blue-600 mt-1" id="hourly-output-rate">
                  ₹{requiredHourlyRate.toLocaleString('en-IN')} / hr
                </div>
                <p className="text-xs text-slate-500 mt-2">Minimum billing rate to charge clients.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Required Monthly Revenue</span>
                <div className="text-3xl font-black text-emerald-600 mt-1">
                  ₹{requiredMonthlyRevenue.toLocaleString('en-IN')} / mo
                </div>
                <p className="text-xs text-slate-500 mt-2">Milestone target to sustain salary and tax margins.</p>
              </div>
            </div>

            {/* Strategic Overview */}
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-4">
              <h3 className="text-base font-bold text-slate-950">Annual Income Map</h3>
              <div className="grid grid-cols-3 gap-4 text-center py-2 bg-white rounded-xl border border-slate-100">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Billable Weeks</span>
                  <span className="text-sm font-extrabold text-slate-800">{billableWeeks}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Net Billable Hours</span>
                  <span className="text-sm font-extrabold text-slate-800">{billableHoursPerYear}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Gross Goal</span>
                  <span className="text-sm font-extrabold text-slate-800">₹{Math.round(totalAnnualTarget).toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="text-xs text-slate-500 space-y-2 leading-relaxed font-medium">
                <p>• Your <span className="font-bold text-slate-700">Gross Goal of ₹{Math.round(totalAnnualTarget).toLocaleString('en-IN')}</span> includes your net income target, ₹{Math.round(grossRequiredIncome - desiredIncome).toLocaleString('en-IN')} in tax reservations, and ₹{businessExpenses.toLocaleString('en-IN')} in business overheads.</p>
                <p>• Adjusting for your vacation ({vacationWeeks} weeks) and administrative non-billable overheads ({adminOverheadPercent}%), you work <span className="font-bold text-slate-700">{billableHoursPerYear} billable hours</span> per year.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
