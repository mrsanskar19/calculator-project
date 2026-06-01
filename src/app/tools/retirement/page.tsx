'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function RetirementCalculator() {
  const [currentAge, setCurrentAge] = useState<number>(30);
  const [retirementAge, setRetirementAge] = useState<number>(60);
  const [lifeExpectancy, setLifeExpectancy] = useState<number>(85);
  const [monthlyExpense, setMonthlyExpense] = useState<number>(40000);
  const [inflationRate, setInflationRate] = useState<number>(6);
  const [preROI, setPreROI] = useState<number>(12); // pre retirement returns (%)
  const [postROI, setPostROI] = useState<number>(8); // post retirement returns (%)

  const [futureExpense, setFutureExpense] = useState<number>(0);
  const [corpusNeeded, setCorpusNeeded] = useState<number>(0);
  const [monthlySavings, setMonthlySavings] = useState<number>(0);

  useEffect(() => {
    const yearsToRetire = Math.max(1, retirementAge - currentAge);
    const retirementYears = Math.max(1, lifeExpectancy - retirementAge);
    
    // Future Monthly Expense = Current Expense * (1 + Inflation)^Years
    const fExpense = monthlyExpense * Math.pow(1 + inflationRate / 100, yearsToRetire);
    
    // Real Return Rate post retirement
    const realReturnRate = ((1 + postROI / 100) / (1 + inflationRate / 100) - 1) * 100;
    const monthlyRealRate = realReturnRate / 12 / 100;
    const totalRetirementMonths = retirementYears * 12;

    let corpus = 0;
    if (monthlyRealRate === 0) {
      corpus = fExpense * totalRetirementMonths;
    } else {
      corpus = fExpense * (1 - Math.pow(1 + monthlyRealRate, -totalRetirementMonths)) / monthlyRealRate;
    }

    // Monthly pre-retirement return rate
    const monthlyPreRate = preROI / 12 / 100;
    const totalAccumulationMonths = yearsToRetire * 12;

    let savings = 0;
    if (monthlyPreRate === 0) {
      savings = corpus / totalAccumulationMonths;
    } else {
      savings = (corpus * monthlyPreRate) / (Math.pow(1 + monthlyPreRate, totalAccumulationMonths) - 1);
    }

    setFutureExpense(Math.round(fExpense));
    setCorpusNeeded(Math.round(corpus));
    setMonthlySavings(Math.round(savings));
  }, [currentAge, retirementAge, lifeExpectancy, monthlyExpense, inflationRate, preROI, postROI]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Retirement Financial Planner</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Plan your retirement corpus (₹) based on age thresholds, inflation, and investment parameters.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-5">
            <h2 className="text-xl font-bold text-slate-950">Your Parameters</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Current Age (Years)</label>
                <input
                  type="number"
                  id="retirement-input-age"
                  value={currentAge}
                  onChange={(e) => setCurrentAge(Math.max(18, Math.min(100, parseInt(e.target.value) || 18)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Retirement Age (Years)</label>
                <input
                  type="number"
                  value={retirementAge}
                  onChange={(e) => setRetirementAge(Math.max(currentAge + 1, Math.min(100, parseInt(e.target.value) || 60)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Life Expectancy (Years)</label>
                <input
                  type="number"
                  value={lifeExpectancy}
                  onChange={(e) => setLifeExpectancy(Math.max(retirementAge + 1, Math.min(110, parseInt(e.target.value) || 85)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Current Monthly Expenses (₹)</label>
                <input
                  type="number"
                  id="retirement-input-expense"
                  value={monthlyExpense}
                  onChange={(e) => setMonthlyExpense(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Inflation Rate (% p.a.)</label>
                <input
                  type="number"
                  value={inflationRate}
                  onChange={(e) => setInflationRate(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Pre-Retirement Investment ROI (%)</label>
                <input
                  type="number"
                  value={preROI}
                  onChange={(e) => setPreROI(Math.max(1, parseFloat(e.target.value) || 1))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Post-Retirement Investment ROI (%)</label>
                <input
                  type="number"
                  value={postROI}
                  onChange={(e) => setPostROI(Math.max(1, parseFloat(e.target.value) || 1))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Retirement Corpus Needed</span>
                <div className="text-2xl sm:text-3xl font-black text-blue-600 mt-1" id="retirement-output-corpus">
                  ₹{corpusNeeded.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-slate-500 mt-2">Target savings amount needed by age {retirementAge}.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Monthly Savings Required</span>
                <div className="text-2xl sm:text-3xl font-black text-emerald-600 mt-1" id="retirement-output-savings">
                  ₹{monthlySavings.toLocaleString('en-IN')} / mo
                </div>
                <p className="text-xs text-slate-500 mt-2">Required monthly investment to hit target.</p>
              </div>
            </div>

            {/* Strategic Summary */}
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-4">
              <h3 className="text-base font-bold text-slate-950">Planning Summary</h3>
              <div className="space-y-2 text-xs font-medium text-slate-600 leading-relaxed">
                <p>• Due to inflation at {inflationRate}%, your current monthly expenses of ₹{monthlyExpense.toLocaleString('en-IN')} will compound to <span className="font-bold text-slate-800">₹{futureExpense.toLocaleString('en-IN')}</span> per month by the time you retire.</p>
                <p>• You need an overall retirement nest egg of <span className="font-bold text-slate-800">₹{corpusNeeded.toLocaleString('en-IN')}</span> to sustain your withdrawals for {lifeExpectancy - retirementAge} years (from age {retirementAge} to {lifeExpectancy}).</p>
                <p>• Investing <span className="font-bold text-emerald-600">₹{monthlySavings.toLocaleString('en-IN')} every month</span> at a pre-retirement compound return rate of {preROI}% will successfully accumulate your targeted nest egg.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
