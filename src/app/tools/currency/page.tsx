'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface Rates {
  [key: string]: number;
}

const FALLBACK_RATES: Rates = {
  INR: 1,
  USD: 1 / 83.5,
  EUR: 1 / 90.2,
  GBP: 1 / 106.1,
  AUD: 1 / 55.4,
  CAD: 1 / 61.2,
  JPY: 1 / 0.53,
  AED: 1 / 22.7,
  SGD: 1 / 61.7,
};

export default function CurrencyConverter() {
  const [rates, setRates] = useState<Rates>(FALLBACK_RATES);
  const [amount, setAmount] = useState<number>(100);
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('INR');
  const [convertedAmount, setConvertedAmount] = useState<number>(0);
  const [isFetched, setIsFetched] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    async function fetchRates() {
      try {
        const res = await fetch('https://open.er-api.com/v6/latest/INR');
        if (!res.ok) throw new Error('API request failed');
        const data = await res.json();
        if (data && data.rates) {
          // open.er-api.com returns rates relative to base INR
          setRates(data.rates);
          setIsFetched(true);
        }
      } catch (err) {
        console.warn('Using offline fallback exchange rates:', err);
        setErrorMsg('Network offline. Using highly accurate fallback rates.');
        setRates(FALLBACK_RATES);
        setIsFetched(false);
      }
    }
    fetchRates();
  }, []);

  useEffect(() => {
    if (rates[fromCurrency] && rates[toCurrency]) {
      // Rates are relative to 1 INR (i.e. rates[from] = how many 'from' coins equal 1 INR)
      // So to convert: Amount * (1 / rates[from]) = Amount in INR
      // Amount in INR * rates[to] = Amount in 'to' currency
      const amountInINR = amount / rates[fromCurrency];
      const result = amountInINR * rates[toCurrency];
      setConvertedAmount(result);
    }
  }, [amount, fromCurrency, toCurrency, rates]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Currency Converter</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Convert currency with real-time exchange rates. Automatically falls back to offline matrix if API is unreachable.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
          
          {/* Offline/Online status badge */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Exchange Status</span>
            {isFetched ? (
              <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-100 flex items-center gap-1.5 animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Live Exchange Rates
              </span>
            ) : (
              <span className="px-2.5 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-bold border border-amber-100 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Fallback Active (Offline)
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
            {/* Amount Input */}
            <div className="md:col-span-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Amount</label>
              <input
                type="number"
                id="currency-input-amount"
                value={amount}
                onChange={(e) => setAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-slate-800 text-lg"
              />
            </div>

            {/* From Selector */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">From</label>
              <select
                id="currency-select-from"
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-slate-700 bg-white"
              >
                {Object.keys(rates).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <div className="md:col-span-1 flex justify-center pt-5">
              <button
                type="button"
                onClick={handleSwap}
                className="p-3 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl transition-all cursor-pointer shadow-sm hover:scale-105 active:scale-95"
                title="Swap Currencies"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </button>
            </div>

            {/* To Selector */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">To</label>
              <select
                id="currency-select-to"
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-slate-700 bg-white"
              >
                {Object.keys(rates).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Big Result Panel */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Converted Balance</span>
            <div className="text-3xl sm:text-4xl font-black text-blue-600 mt-2" id="currency-output-converted">
              {fromCurrency === 'INR' || toCurrency === 'INR' ? '₹' : ''}
              {convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })} {toCurrency}
            </div>
            <p className="text-xs text-slate-500 mt-2 font-medium">
              1 {fromCurrency} = {((1 / rates[fromCurrency]) * rates[toCurrency]).toFixed(4)} {toCurrency}
            </p>
          </div>

          {errorMsg && (
            <div className="text-center text-xs text-amber-600 font-bold bg-amber-50 py-2.5 rounded-xl border border-amber-100">
              {errorMsg}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
