'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function GSTCalculator() {
  const [amount, setAmount] = useState('1000');
  const [gstRate, setGstRate] = useState('18');
  const [mode, setMode] = useState<'add' | 'remove'>('add');

  const [netAmount, setNetAmount] = useState(0);
  const [gstAmount, setGstAmount] = useState(0);
  const [cgst, setCgst] = useState(0);
  const [sgst, setSgst] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  const rates = ['5', '12', '18', '28'];

  useEffect(() => {
    const amt = parseFloat(amount) || 0;
    const rate = parseFloat(gstRate) || 0;

    let net = 0;
    let tax = 0;
    let total = 0;

    if (mode === 'add') {
      net = amt;
      tax = amt * (rate / 100);
      total = amt + tax;
    } else {
      total = amt;
      net = amt / (1 + rate / 100);
      tax = amt - net;
    }

    setNetAmount(Math.round(net * 100) / 100);
    setGstAmount(Math.round(tax * 100) / 100);
    setCgst(Math.round((tax / 2) * 100) / 100);
    setSgst(Math.round((tax / 2) * 100) / 100);
    setTotalAmount(Math.round(total * 100) / 100);
  }, [amount, gstRate, mode]);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4" id="gst-back-to-home">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="gst-calculator-title">GST Calculator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Quickly add or remove GST with custom percentages and CGST/SGST breakdowns under Calculix.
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
              {/* Add or Remove GST Toggle */}
              <div className="flex gap-2 border-b border-slate-100 mb-6">
                <button
                  type="button"
                  id="gst-toggle-add"
                  onClick={() => setMode('add')}
                  className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                    mode === 'add' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'
                  }`}
                >
                  Add GST (+)
                </button>
                <button
                  type="button"
                  id="gst-toggle-remove"
                  onClick={() => setMode('remove')}
                  className={`pb-3 text-sm font-bold border-b-2 ml-4 transition-all ${
                    mode === 'remove' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'
                  }`}
                >
                  Remove GST (-)
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  {mode === 'add' ? 'Net Amount (₹)' : 'Total Price (incl. GST) (₹)'}
                </label>
                <input
                  type="number"
                  id="gst-input-amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">GST Rate (%)</label>
                
                {/* Presets */}
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {rates.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      id={`gst-preset-${rate}`}
                      onClick={() => setGstRate(rate)}
                      className={`py-2.5 text-xs font-extrabold rounded-lg border transition-all duration-150 cursor-pointer ${
                        gstRate === rate
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {rate}%
                    </button>
                  ))}
                </div>

                <input
                  type="number"
                  id="gst-input-rate"
                  value={gstRate}
                  onChange={(e) => setGstRate(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  min="0.1"
                  max="100"
                  step="0.1"
                  required
                />
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-slate-50 border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col justify-between" id="gst-results-panel">
            <div>
              <h3 className="text-lg font-bold border-b border-slate-200 pb-3 mb-6 text-slate-950 tracking-wide">
                Tax Invoice Simulation
              </h3>
              
              <div className="space-y-4 text-sm font-semibold">
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">Base Price (Net Amount):</span>
                  <span className="text-slate-900" id="gst-val-net">₹{netAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">CGST ({(parseFloat(gstRate)/2 || 0).toFixed(1)}%):</span>
                  <span className="text-slate-900" id="gst-val-cgst">₹{cgst.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">SGST ({(parseFloat(gstRate)/2 || 0).toFixed(1)}%):</span>
                  <span className="text-slate-900" id="gst-val-sgst">₹{sgst.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">Total Tax (GST):</span>
                  <span className="text-rose-500" id="gst-val-tax">₹{gstAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 mt-6">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">Final Price (Total Amount)</span>
              <div className="text-3xl sm:text-4xl font-black text-blue-600" id="gst-val-total">
                ₹{totalAmount.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
