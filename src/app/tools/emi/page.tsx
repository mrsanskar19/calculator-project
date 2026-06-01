'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState('100000');
  const [interestRate, setInterestRate] = useState('8.5');
  const [tenureYears, setTenureYears] = useState('15');

  const [monthlyEmi, setMonthlyEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const [amortizationTable, setAmortizationTable] = useState<{ year: number; interestPaid: number; principalPaid: number; balance: number }[]>([]);

  useEffect(() => {
    const p = parseFloat(loanAmount) || 0;
    const annualRate = parseFloat(interestRate) || 0;
    const years = parseInt(tenureYears) || 1;

    const r = annualRate / 12 / 100;
    const n = years * 12;

    let emi = 0;
    if (p > 0 && years > 0) {
      if (r > 0) {
        emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      } else {
        emi = p / n;
      }
    }

    const totalPay = emi * n;
    const totalInt = Math.max(0, totalPay - p);

    setMonthlyEmi(Math.round(emi * 100) / 100);
    setTotalPayment(Math.round(totalPay * 100) / 100);
    setTotalInterest(Math.round(totalInt * 100) / 100);

    // Amortization calculation
    let remainingBalance = p;
    const schedule: { year: number; interestPaid: number; principalPaid: number; balance: number }[] = [];

    for (let yr = 1; yr <= years; yr++) {
      let yearlyInterest = 0;
      let yearlyPrincipal = 0;

      for (let month = 1; month <= 12; month++) {
        const monthlyInterest = remainingBalance * r;
        const monthlyPrincipal = emi - monthlyInterest;

        yearlyInterest += monthlyInterest;
        yearlyPrincipal += monthlyPrincipal;
        remainingBalance = Math.max(0, remainingBalance - monthlyPrincipal);
      }

      schedule.push({
        year: yr,
        interestPaid: Math.round(yearlyInterest),
        principalPaid: Math.round(yearlyPrincipal),
        balance: Math.round(remainingBalance),
      });
    }

    setAmortizationTable(schedule);
  }, [loanAmount, interestRate, tenureYears]);

  const principalPct = totalPayment > 0 ? ((parseFloat(loanAmount) || 0) / totalPayment) * 100 : 100;
  const interestPct = Math.max(0, 100 - principalPct);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4" id="emi-back-to-home">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="emi-calculator-title">EMI Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Simulate monthly loan EMIs, interest ratios, and detailed year-by-year balance schedules under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Enter Details</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Loan Amount (₹)</label>
                <input
                  type="number"
                  id="emi-input-amount"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="1000"
                  step="500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Annual Interest Rate (%)</label>
                <input
                  type="number"
                  id="emi-input-rate"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0.5"
                  max="50"
                  step="0.1"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Tenure (Years)</label>
                <input
                  type="number"
                  id="emi-input-tenure"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="1"
                  max="40"
                  required
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6" id="emi-results-panel">
            <h3 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3">Monthly Repayment</h3>

            <div className="bg-slate-50 border-l-4 border-blue-600 rounded-xl p-5 text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Estimated Monthly EMI</span>
              <div className="text-3xl sm:text-4xl font-black text-slate-950 mt-1" id="emi-monthly-value">₹{monthlyEmi.toLocaleString()}</div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center border-b border-slate-100 pb-6">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Total Interest</span>
                <span className="text-base sm:text-lg font-bold text-slate-950" id="emi-value-total-interest">₹{totalInterest.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Total Payment</span>
                <span className="text-base sm:text-lg font-bold text-blue-600" id="emi-value-total-payment">₹{totalPayment.toLocaleString()}</span>
              </div>
            </div>

            {/* Principal vs Interest Gauge */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-[#0a192f]">
                <span>Principal ({principalPct.toFixed(0)}%)</span>
                <span>Interest ({interestPct.toFixed(0)}%)</span>
              </div>
              <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden flex">
                <div className="h-full bg-blue-600" style={{ width: `${principalPct}%` }}></div>
                <div className="h-full bg-blue-400" style={{ width: `${interestPct}%` }}></div>
              </div>
              <div className="flex gap-4 text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wider">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded bg-blue-600"></div>
                  <span>Principal Amount</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded bg-blue-400"></div>
                  <span>Total Interest</span>
                </div>
              </div>
            </div>

            {/* Schedule */}
            {amortizationTable.length > 0 && (
              <div className="border-t border-slate-100 pt-4 overflow-x-auto">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Amortization Schedule</span>
                <table className="w-full text-xs text-left min-w-[280px]">
                  <thead>
                    <tr className="text-slate-400 font-bold border-b border-slate-100 uppercase tracking-wider text-[10px]">
                      <th className="pb-2">Year</th>
                      <th className="pb-2 text-right">Interest Paid</th>
                      <th className="pb-2 text-right">Principal Paid</th>
                      <th className="pb-2 text-right">Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-slate-600 font-mono">
                    {amortizationTable.map((row) => (
                      <tr key={row.year}>
                        <td className="py-2 font-medium">Year {row.year}</td>
                        <td className="py-2 text-right">₹{row.interestPaid.toLocaleString()}</td>
                        <td className="py-2 text-right">₹{row.principalPaid.toLocaleString()}</td>
                        <td className="py-2 text-right font-bold text-slate-950">₹{row.balance.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
