'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function LoanEligibilityCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState<number>(75000);
  const [coIncome, setCoIncome] = useState<number>(0);
  const [existingEmi, setExistingEmi] = useState<number>(10000);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [foirPercent, setFoirPercent] = useState<number>(50); // Banking Standard (50%)

  const [maxEmiEligible, setMaxEmiEligible] = useState<number>(0);
  const [maxLoanAmount, setMaxLoanAmount] = useState<number>(0);
  const [estimatedTotalRepayment, setEstimatedTotalRepayment] = useState<number>(0);

  useEffect(() => {
    const totalNetIncome = monthlyIncome + coIncome;
    // Max monthly EMI eligible based on FOIR, minus existing EMIs
    const rawMaxEmi = (totalNetIncome * (foirPercent / 100)) - existingEmi;
    const maxEmi = Math.max(0, rawMaxEmi);

    // Calculate Eligible Principal Loan Amount from EMI
    // Principal (P) = EMI * [((1+R)^N)-1] / [R x (1+R)^N]
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = tenureYears * 12;

    let loanAmount = 0;
    if (monthlyRate > 0 && totalMonths > 0 && maxEmi > 0) {
      const compoundFactor = Math.pow(1 + monthlyRate, totalMonths);
      loanAmount = maxEmi * (compoundFactor - 1) / (monthlyRate * compoundFactor);
    }

    const totalRepay = maxEmi * totalMonths;

    setMaxEmiEligible(maxEmi);
    setMaxLoanAmount(Math.round(loanAmount));
    setEstimatedTotalRepayment(Math.round(totalRepay));
  }, [monthlyIncome, coIncome, existingEmi, interestRate, tenureYears, foirPercent]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Loan Eligibility Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Find out your eligible borrowing power, maximum EMI, and loan principal amount according to banking parameters.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Eligibility Criteria</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Your Monthly Net Income (₹)</label>
                <input
                  type="number"
                  id="loan-input-income"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 75000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Co-Applicant Income (₹)</label>
                <input
                  type="number"
                  value={coIncome}
                  onChange={(e) => setCoIncome(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 0"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Existing Monthly EMIs (₹)</label>
                <input
                  type="number"
                  value={existingEmi}
                  onChange={(e) => setExistingEmi(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 10000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Interest Rate (% p.a.)</label>
                <input
                  type="number"
                  id="loan-input-rate"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Math.max(0.1, parseFloat(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 8.5"
                  step="0.1"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Tenure (Years)</label>
                <input
                  type="number"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">FOIR Target Percentage (%)</label>
                <input
                  type="number"
                  value={foirPercent}
                  onChange={(e) => setFoirPercent(Math.min(100, Math.max(10, parseFloat(e.target.value) || 0)))}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. 50"
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Eligible Loan Amount</span>
                <div className="text-3xl font-black text-blue-600 mt-1" id="loan-output-amount">
                  ₹{maxLoanAmount.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-slate-500 mt-2">Maximum loan sanction value you qualify to borrow.</p>
              </div>

              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Maximum Eligible EMI</span>
                <div className="text-3xl font-black text-emerald-600 mt-1" id="loan-output-emi">
                  ₹{maxEmiEligible.toLocaleString('en-IN')} / mo
                </div>
                <p className="text-xs text-slate-500 mt-2">Affordable monthly budget constraint calculated.</p>
              </div>
            </div>

            {/* Financial Health Scale */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-4">
              <h3 className="text-lg font-bold text-slate-950">Repayment Overview</h3>
              <div className="grid grid-cols-3 gap-4 text-center py-2 bg-slate-50 rounded-xl">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Tenure Months</span>
                  <span className="text-sm font-extrabold text-slate-800">{tenureYears * 12}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Net Repayment</span>
                  <span className="text-sm font-extrabold text-slate-800">₹{estimatedTotalRepayment.toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Interest Share</span>
                  <span className="text-sm font-extrabold text-rose-500">₹{Math.max(0, estimatedTotalRepayment - maxLoanAmount).toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="text-xs text-slate-500 space-y-2 leading-relaxed font-medium">
                <p>• <span className="font-bold text-slate-700">What is FOIR?</span> Financial Obligation Income Ratio is the ratio of your monthly debt obligations to net income. Banks restrict it to {foirPercent}% to prevent defaults.</p>
                <p>• Adding a co-applicant raises the cumulative household income, exponentially boosting overall loan capacity.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
