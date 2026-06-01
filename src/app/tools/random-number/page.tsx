'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function RandomNumberGenerator() {
  const [min, setMin] = useState<number>(1);
  const [max, setMax] = useState<number>(100);
  const [count, setCount] = useState<number>(5);
  const [allowDuplicates, setAllowDuplicates] = useState<boolean>(false);
  const [sortOrder, setSortOrder] = useState<'none' | 'asc' | 'desc'>('none');
  const [numbers, setNumbers] = useState<number[]>([12, 45, 78, 23, 56]);
  const [copied, setCopied] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const generateNumbers = () => {
    setErrorMsg(null);
    setCopied(false);

    if (min >= max) {
      setErrorMsg('Minimum bound must be less than the maximum bound.');
      return;
    }

    if (count <= 0) {
      setErrorMsg('Number count must be at least 1.');
      return;
    }

    // Check unique limits
    const range = max - min + 1;
    if (!allowDuplicates && count > range) {
      setErrorMsg(`Cannot generate ${count} unique numbers in a range of ${range} values.`);
      return;
    }

    const generated: number[] = [];
    const used = new Set<number>();

    while (generated.length < count) {
      const num = Math.floor(Math.random() * range) + min;
      if (!allowDuplicates) {
        if (!used.has(num)) {
          used.add(num);
          generated.push(num);
        }
      } else {
        generated.push(num);
      }
    }

    // Sorting
    if (sortOrder === 'asc') {
      generated.sort((a, b) => a - b);
    } else if (sortOrder === 'desc') {
      generated.sort((a, b) => b - a);
    }

    setNumbers(generated);
  };

  const copyToClipboard = () => {
    const text = numbers.join(', ');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 animate-fade-in text-slate-900">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/tools"
          className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4"
        >
          &larr; Back to Directory
        </Link>

        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Random Number Generator
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Generate highly customizable sequences of random integers. Control duplicate rules, range constraints, and sort criteria.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Controls Column */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6 font-display">Configure Bounds</h2>

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rng-input-min" className="block text-sm font-semibold text-slate-700 mb-1">
                    Min Bound
                  </label>
                  <input
                    type="number"
                    id="rng-input-min"
                    value={min}
                    onChange={(e) => setMin(parseInt(e.target.value) || 0)}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                  />
                </div>

                <div>
                  <label htmlFor="rng-input-max" className="block text-sm font-semibold text-slate-700 mb-1">
                    Max Bound
                  </label>
                  <input
                    type="number"
                    id="rng-input-max"
                    value={max}
                    onChange={(e) => setMax(parseInt(e.target.value) || 0)}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="rng-input-count" className="block text-sm font-semibold text-slate-700 mb-1">
                  How many numbers?
                </label>
                <input
                  type="number"
                  id="rng-input-count"
                  value={count}
                  min="1"
                  max="1000"
                  onChange={(e) => setCount(Math.min(1000, Math.max(1, parseInt(e.target.value) || 1)))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>

              <div>
                <label htmlFor="rng-input-sort" className="block text-sm font-semibold text-slate-700 mb-1">
                  Sort Result
                </label>
                <select
                  id="rng-input-sort"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as any)}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold"
                >
                  <option value="none">No sorting (as generated)</option>
                  <option value="asc">Ascending order</option>
                  <option value="desc">Descending order</option>
                </select>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="rng-input-duplicates"
                  checked={allowDuplicates}
                  onChange={(e) => setAllowDuplicates(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                />
                <label htmlFor="rng-input-duplicates" className="text-sm text-slate-700 font-semibold cursor-pointer select-none">
                  Allow duplicates
                </label>
              </div>

              {errorMsg && (
                <p className="text-xs font-semibold text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-100">
                  {errorMsg}
                </p>
              )}

              <button
                id="rng-btn-generate"
                onClick={generateNumbers}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                Generate Numbers
              </button>
            </div>
          </div>

          {/* Results Column */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col h-full justify-between">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Generated Sequence</span>
                  <button
                    id="rng-btn-copy"
                    onClick={copyToClipboard}
                    className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline"
                  >
                    {copied ? 'Copied!' : 'Copy List'}
                  </button>
                </div>

                <div 
                  id="rng-output-list"
                  className="bg-slate-50 border border-slate-100 rounded-xl p-6 min-h-[140px] flex flex-wrap gap-3 items-center justify-center font-display"
                >
                  {numbers.map((num, i) => (
                    <span 
                      key={i} 
                      className="px-4 py-2 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold text-lg shadow-sm transition-transform duration-200 hover:scale-105"
                    >
                      {num}
                    </span>
                  ))}
                </div>
              </div>

              {/* Graphic distribution */}
              <div className="mt-8 border-t border-slate-100 pt-6">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Relative Magnitude Scale</span>
                <div className="flex items-end justify-between h-24 gap-1.5 px-2 bg-slate-50/50 rounded-xl border border-slate-100 p-2">
                  {numbers.slice(0, 15).map((num, idx) => {
                    const ratio = max !== min ? (num - min) / (max - min) : 0.5;
                    const heightPercent = Math.max(10, Math.min(100, ratio * 100));
                    return (
                      <div
                        key={idx}
                        className="bg-blue-600/90 rounded-t w-full transition-all duration-500 ease-out hover:bg-blue-700 cursor-pointer"
                        style={{ height: `${heightPercent}%` }}
                        title={`Value: ${num}`}
                      />
                    );
                  })}
                </div>
                {numbers.length > 15 && (
                  <span className="block text-xxs font-semibold text-slate-400 mt-2 text-right">
                    * Showing relative scale for first 15 numbers
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
