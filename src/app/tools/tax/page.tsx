'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function TaxCalculator() {
  const [grossIncome, setGrossIncome] = useState('80000');
  const [deductions, setDeductions] = useState('12000');

  const [taxableIncome, setTaxableIncome] = useState(0);
  const [totalTax, setTotalTax] = useState(0);
  const [effectiveTaxRate, setEffectiveTaxRate] = useState(0);
  const [takeHomePay, setTakeHomePay] = useState(0);
  const [slabBreakdown, setSlabBreakdown] = useState<{ label: string; rate: number; taxableAmount: number; taxCalculated: number }[]>([]);

  const slabs = [
    { limit: 15000, rate: 0.1, label: 'Up to $15,000' },
    { limit: 50000, rate: 0.15, label: '$15,001 to $50,000' },
    { limit: 100000, rate: 0.25, label: '$50,001 to $100,000' },
    { limit: 200000, rate: 0.3, label: '$100,001 to $200,000' },
    { limit: Infinity, rate: 0.35, label: 'Above $200,000' },
  ];

  useEffect(() => {
    const gross = parseFloat(grossIncome) || 0;
    const deds = parseFloat(deductions) || 0;

    const taxable = Math.max(0, gross - deds);
    setTaxableIncome(taxable);

    let remainingTaxable = taxable;
    let calculatedTax = 0;
    let previousLimit = 0;
    const breakdown: { label: string; rate: number; taxableAmount: number; taxCalculated: number }[] = [];

    for (let i = 0; i < slabs.length; i++) {
      const slab = slabs[i];
      const slabSpan = slab.limit - previousLimit;

      if (remainingTaxable > 0) {
        const taxableInSlab = Math.min(remainingTaxable, slabSpan);
        const taxInSlab = taxableInSlab * slab.rate;

        calculatedTax += taxInSlab;
        remainingTaxable -= taxableInSlab;

        breakdown.push({
          label: slab.label,
          rate: slab.rate * 100,
          taxableAmount: Math.round(taxableInSlab),
          taxCalculated: Math.round(taxInSlab),
        });
      } else {
        breakdown.push({
          label: slab.label,
          rate: slab.rate * 100,
          taxableAmount: 0,
          taxCalculated: 0,
        });
      }

      previousLimit = slab.limit;
    }

    const net = Math.max(0, gross - calculatedTax);
    const rate = taxable > 0 ? (calculatedTax / gross) * 100 : 0;

    setTotalTax(Math.round(calculatedTax * 100) / 100);
    setTakeHomePay(Math.round(net * 100) / 100);
    setEffectiveTaxRate(Math.round(rate * 100) / 100);
    setSlabBreakdown(breakdown);
  }, [grossIncome, deductions]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-[#0a192f]">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-[#0a192f] via-[#0d223f] to-[#172a45] text-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-[#172a45]">
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-400 hover:underline mb-4" id="tax-back-to-home">
            &larr; Back to Dashboard
          </Link>
          {/* Single H1 on Page */}
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2" id="tax-calculator-title">Income Tax Calculator</h1>
          <p className="text-lg text-slate-300 max-w-xl mx-auto">
            Estimate your annual tax liability under standard progressive tax brackets and claim custom deductions under Taken Idea.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold text-[#0a192f] mb-6">Enter Details</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-2">Gross Annual Income ($)</label>
                <input
                  type="number"
                  id="tax-input-income"
                  value={grossIncome}
                  onChange={(e) => setGrossIncome(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-[#0a192f] focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0"
                  step="100"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-2">Deductions / Exemptions ($)</label>
                <input
                  type="number"
                  id="tax-input-deductions"
                  value={deductions}
                  onChange={(e) => setDeductions(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-[#0a192f] focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0"
                  step="50"
                  required
                />
                <span className="text-[10px] text-slate-400 font-bold uppercase mt-2 block">
                  Includes HSA, 401(k), Standard Deductions
                </span>
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6" id="tax-results-panel">
            <h3 className="text-lg font-bold text-[#0a192f] border-b border-slate-100 pb-3">Tax Summary</h3>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Taxable Income</div>
                <div className="text-lg font-extrabold text-[#0a192f] mt-1" id="tax-value-taxable-income">${taxableIncome.toLocaleString()}</div>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Effective Rate</div>
                <div className="text-lg font-extrabold text-blue-600 mt-1" id="tax-value-effective-rate">{effectiveTaxRate.toFixed(1)}%</div>
              </div>
            </div>

            <div className="bg-slate-50 border-l-4 border-[#0a192f] rounded-xl p-4 sm:p-5 grid grid-cols-2 gap-4 text-left shadow-inner">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Total Tax Owed</span>
                <div className="text-xl sm:text-2xl font-black text-rose-500 mt-0.5" id="tax-value-tax-owed">${totalTax.toLocaleString()}</div>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Take-Home Pay</span>
                <div className="text-xl sm:text-2xl font-black text-emerald-600 mt-0.5" id="tax-value-take-home">${takeHomePay.toLocaleString()}</div>
              </div>
            </div>

            {/* Slab Breakdown */}
            <div className="border-t border-slate-100 pt-4 overflow-x-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">Slab-wise Breakdown</span>
              <div className="space-y-2 text-xs min-w-[280px]">
                {slabBreakdown.map((slab, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50">
                    <div>
                      <div className="font-bold text-[#0a192f]">{slab.label}</div>
                      <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mt-0.5">Rate: {slab.rate}% | Portion: ${slab.taxableAmount.toLocaleString()}</div>
                    </div>
                    <div className="font-bold text-[#0a192f] font-mono text-sm">
                      ${slab.taxCalculated.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
