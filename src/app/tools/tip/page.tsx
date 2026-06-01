'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function TipCalculator() {
  const [billAmount, setBillAmount] = useState('1200');
  const [tipPercentage, setTipPercentage] = useState('10');
  const [numberOfPeople, setNumberOfPeople] = useState('3');

  const [tipAmountTotal, setTipAmountTotal] = useState(120);
  const [tipAmountPerPerson, setTipAmountPerPerson] = useState(40);
  const [totalAmountTotal, setTotalAmountTotal] = useState(1320);
  const [totalAmountPerPerson, setTotalAmountPerPerson] = useState(440);

  const presets = ['5', '10', '12', '15', '20'];

  useEffect(() => {
    const bill = parseFloat(billAmount) || 0;
    const pct = parseFloat(tipPercentage) || 0;
    const people = parseInt(numberOfPeople) || 1;

    const totalTip = bill * (pct / 100);
    const totalBill = bill + totalTip;

    const tipPerPerson = totalTip / people;
    const billPerPerson = totalBill / people;

    setTipAmountTotal(Math.round(totalTip * 100) / 100);
    setTipAmountPerPerson(Math.round(tipPerPerson * 100) / 100);
    setTotalAmountTotal(Math.round(totalBill * 100) / 100);
    setTotalAmountPerPerson(Math.round(billPerPerson * 100) / 100);
  }, [billAmount, tipPercentage, numberOfPeople]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4" id="tip-back-to-home">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="tip-calculator-title">Tip Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Easily split dining or service bills, compute exact tips, and share total expenses fairly under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Inputs */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col justify-between">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Enter Details</h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Bill Amount (₹)</label>
                <input
                  type="number"
                  id="tip-input-bill"
                  value={billAmount}
                  onChange={(e) => setBillAmount(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Tip Percentage (%)</label>
                
                {/* Preset Buttons Grid */}
                <div className="grid grid-cols-5 gap-2 mb-3">
                  {presets.map((val) => (
                    <button
                      key={val}
                      type="button"
                      id={`tip-btn-preset-${val}`}
                      onClick={() => setTipPercentage(val)}
                      className={`py-2.5 text-xs font-extrabold rounded-lg border transition-all duration-150 cursor-pointer ${
                        tipPercentage === val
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
                  id="tip-input-percentage"
                  value={tipPercentage}
                  onChange={(e) => setTipPercentage(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="Custom percentage"
                  min="0"
                  max="100"
                  step="1"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Number of People</label>
                <input
                  type="number"
                  id="tip-input-people"
                  value={numberOfPeople}
                  onChange={(e) => setNumberOfPeople(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="1"
                  min="1"
                  step="1"
                  required
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-slate-50 border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col justify-between" id="tip-results-panel">
            <div>
              <h3 className="text-lg font-bold border-b border-slate-200 pb-3 mb-8 text-slate-950 tracking-wide">
                Payment Summary
              </h3>
              
              <div className="space-y-6">
                {/* Tip Per Person */}
                <div className="flex justify-between items-center gap-4">
                  <div>
                    <div className="font-bold text-sm text-slate-600">Tip Amount</div>
                    <div className="text-xs text-slate-400">per person</div>
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-blue-600" id="tip-amount-per-person">
                    ₹{tipAmountPerPerson.toFixed(2)}
                  </div>
                </div>

                {/* Total Per Person */}
                <div className="flex justify-between items-center gap-4">
                  <div>
                    <div className="font-bold text-sm text-slate-600">Total Bill</div>
                    <div className="text-xs text-slate-400">per person</div>
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-blue-600" id="tip-total-per-person">
                    ₹{totalAmountPerPerson.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom aggregate totals */}
            <div className="border-t border-slate-200 pt-6 mt-8 space-y-2 text-sm text-slate-600 font-medium">
              <div className="flex justify-between">
                <span>Total Tip (All People):</span>
                <span className="font-bold text-slate-900" id="tip-amount-total">₹{tipAmountTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Grand Total (All People):</span>
                <span className="font-bold text-slate-900" id="tip-grand-total">₹{totalAmountTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
