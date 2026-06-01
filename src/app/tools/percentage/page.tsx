'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PercentageCalculator() {
  // Calculator 1: What is X% of Y?
  const [c1X, setC1X] = useState<number>(15);
  const [c1Y, setC1Y] = useState<number>(200);
  const [c1Result, setC1Result] = useState<number>(30);

  // Calculator 2: X is what percentage of Y?
  const [c2X, setC2X] = useState<number>(50);
  const [c2Y, setC2Y] = useState<number>(250);
  const [c2Result, setC2Result] = useState<number>(20);

  // Calculator 3: Percentage increase/decrease from X to Y
  const [c3X, setC3X] = useState<number>(120);
  const [c3Y, setC3Y] = useState<number>(180);
  const [c3Result, setC3Result] = useState<{ value: number; type: 'increase' | 'decrease' | 'no-change' }>({
    value: 50,
    type: 'increase',
  });

  // Calculator 4: Y + or - X%
  const [c4X, setC4X] = useState<number>(10);
  const [c4Y, setC4Y] = useState<number>(500);
  const [c4AddResult, setC4AddResult] = useState<number>(550);
  const [c4SubResult, setC4SubResult] = useState<number>(450);

  useEffect(() => {
    setC1Result((c1X / 100) * c1Y);
  }, [c1X, c1Y]);

  useEffect(() => {
    if (c2Y === 0) {
      setC2Result(0);
    } else {
      setC2Result((c2X / c2Y) * 100);
    }
  }, [c2X, c2Y]);

  useEffect(() => {
    if (c3X === 0) {
      setC3Result({ value: 0, type: 'no-change' });
    } else {
      const diff = c3Y - c3X;
      const pct = (diff / c3X) * 100;
      if (pct > 0) {
        setC3Result({ value: pct, type: 'increase' });
      } else if (pct < 0) {
        setC3Result({ value: Math.abs(pct), type: 'decrease' });
      } else {
        setC3Result({ value: 0, type: 'no-change' });
      }
    }
  }, [c3X, c3Y]);

  useEffect(() => {
    const pctValue = (c4X / 100) * c4Y;
    setC4AddResult(c4Y + pctValue);
    setC4SubResult(c4Y - pctValue);
  }, [c4X, c4Y]);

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
            Percentage Calculator
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            A comprehensive suite of percentage solvers for everyday calculations, financial markups, and growth margins.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Box 1: What is X% of Y? */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div>
              <span className="text-xxs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">Simple Percentage</span>
              <h2 className="text-xl font-bold text-slate-900 mt-3 mb-4">What is X% of Y?</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="percentage-input-x1" className="block text-xs font-semibold text-slate-500 mb-1">X (%)</label>
                  <input
                    type="number"
                    id="percentage-input-x1"
                    value={c1X}
                    onChange={(e) => setC1X(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="percentage-input-y1" className="block text-xs font-semibold text-slate-500 mb-1">Y</label>
                  <input
                    type="number"
                    id="percentage-input-y1"
                    value={c1Y}
                    onChange={(e) => setC1Y(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mt-4 flex justify-between items-center">
              <span className="text-sm font-semibold text-slate-500">Result</span>
              <span className="text-2xl font-black text-slate-950" id="percentage-output-1">
                {Number(c1Result.toFixed(4))}
              </span>
            </div>
          </div>

          {/* Box 2: X is what percentage of Y? */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div>
              <span className="text-xxs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">Percentage Ratio</span>
              <h2 className="text-xl font-bold text-slate-900 mt-3 mb-4">X is what % of Y?</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="percentage-input-x2" className="block text-xs font-semibold text-slate-500 mb-1">X</label>
                  <input
                    type="number"
                    id="percentage-input-x2"
                    value={c2X}
                    onChange={(e) => setC2X(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="percentage-input-y2" className="block text-xs font-semibold text-slate-500 mb-1">Y</label>
                  <input
                    type="number"
                    id="percentage-input-y2"
                    value={c2Y}
                    onChange={(e) => setC2Y(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mt-4 flex justify-between items-center">
              <span className="text-sm font-semibold text-slate-500">Result</span>
              <span className="text-2xl font-black text-slate-950" id="percentage-output-2">
                {Number(c2Result.toFixed(4))}%
              </span>
            </div>
          </div>

          {/* Box 3: Percentage increase or decrease */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div>
              <span className="text-xxs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">Change Margin</span>
              <h2 className="text-xl font-bold text-slate-900 mt-3 mb-4">Difference from X to Y</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="percentage-input-x3" className="block text-xs font-semibold text-slate-500 mb-1">From X</label>
                  <input
                    type="number"
                    id="percentage-input-x3"
                    value={c3X}
                    onChange={(e) => setC3X(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="percentage-input-y3" className="block text-xs font-semibold text-slate-500 mb-1">To Y</label>
                  <input
                    type="number"
                    id="percentage-input-y3"
                    value={c3Y}
                    onChange={(e) => setC3Y(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                  />
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-xl border mt-4 flex justify-between items-center ${
              c3Result.type === 'increase' 
                ? 'bg-emerald-50 border-emerald-100 text-emerald-950' 
                : c3Result.type === 'decrease' 
                  ? 'bg-rose-50 border-rose-100 text-rose-950' 
                  : 'bg-slate-50 border-slate-100 text-slate-950'
            }`}>
              <span className="text-sm font-semibold">
                {c3Result.type === 'increase' ? 'Increase (+)' : c3Result.type === 'decrease' ? 'Decrease (-)' : 'Change'}
              </span>
              <span className="text-2xl font-black" id="percentage-output-3">
                {Number(c3Result.value.toFixed(4))}%
              </span>
            </div>
          </div>

          {/* Box 4: Add / Subtract percentage */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div>
              <span className="text-xxs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">Growth / Markdown</span>
              <h2 className="text-xl font-bold text-slate-900 mt-3 mb-4">Add or Subtract X% from Y</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="percentage-input-x4" className="block text-xs font-semibold text-slate-500 mb-1">X (%)</label>
                  <input
                    type="number"
                    id="percentage-input-x4"
                    value={c4X}
                    onChange={(e) => setC4X(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="percentage-input-y4" className="block text-xs font-semibold text-slate-500 mb-1">Y</label>
                  <input
                    type="number"
                    id="percentage-input-y4"
                    value={c4Y}
                    onChange={(e) => setC4Y(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2 mt-4">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase">Y + X%</span>
                <span className="text-lg font-black text-slate-950" id="percentage-output-4-add">
                  {Number(c4AddResult.toFixed(4))}
                </span>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase">Y - X%</span>
                <span className="text-lg font-black text-slate-950" id="percentage-output-4-sub">
                  {Number(c4SubResult.toFixed(4))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
