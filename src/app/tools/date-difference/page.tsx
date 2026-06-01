'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DateDifferenceCalculator() {
  const [startDateStr, setStartDateStr] = useState<string>('2026-01-01');
  const [endDateStr, setEndDateStr] = useState<string>('2026-12-31');
  const [includeEndDate, setIncludeEndDate] = useState<boolean>(true);

  const [result, setResult] = useState<{
    days: number;
    weeks: number;
    remainingDays: number;
    months: number;
    remainingDaysInMonth: number;
    years: number;
    remainingMonths: number;
    remainingDaysInYear: number;
    workingDays: number;
    weekendDays: number;
  } | null>(null);

  const calculateDifference = () => {
    if (!startDateStr || !endDateStr) return;

    const start = new Date(startDateStr);
    const end = new Date(endDateStr);

    // Order dates if start is after end
    const isSwapped = start > end;
    const date1 = isSwapped ? end : start;
    const date2 = isSwapped ? start : end;

    // Time difference
    let diffMs = date2.getTime() - date1.getTime();
    let totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (includeEndDate) {
      totalDays += 1;
    }

    if (totalDays < 0) {
      setResult(null);
      return;
    }

    // Breakdown years, months, days
    let years = date2.getFullYear() - date1.getFullYear();
    let months = date2.getMonth() - date1.getMonth();
    let days = date2.getDate() - date1.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(date2.getFullYear(), date2.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    if (includeEndDate) {
      days += 1;
      // Adjust if days overflows the month length
      const daysInTargetMonth = new Date(date2.getFullYear(), date2.getMonth() + 1, 0).getDate();
      if (days >= daysInTargetMonth) {
        days -= daysInTargetMonth;
        months++;
        if (months >= 12) {
          months -= 12;
          years++;
        }
      }
    }

    // Working days vs Weekends
    let workingDays = 0;
    let weekendDays = 0;
    const current = new Date(date1);
    const limit = new Date(date2);
    if (includeEndDate) {
      limit.setDate(limit.getDate() + 1);
    }

    while (current < limit) {
      const day = current.getDay();
      if (day === 0 || day === 6) {
        weekendDays++;
      } else {
        workingDays++;
      }
      current.setDate(current.getDate() + 1);
    }

    setResult({
      days: totalDays,
      weeks: Math.floor(totalDays / 7),
      remainingDays: totalDays % 7,
      months: (years * 12) + months,
      remainingDaysInMonth: days,
      years,
      remainingMonths: months,
      remainingDaysInYear: days,
      workingDays,
      weekendDays,
    });
  };

  useEffect(() => {
    calculateDifference();
  }, [startDateStr, endDateStr, includeEndDate]);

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
            Date Difference Calculator
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Measure the exact duration between two dates in days, weeks, months, years, and working days.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Form inputs */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Select Range</h2>

            <div className="space-y-5">
              <div>
                <label htmlFor="date-diff-start" className="block text-sm font-semibold text-slate-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  id="date-diff-start"
                  value={startDateStr}
                  onChange={(e) => setStartDateStr(e.target.value)}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-medium"
                />
              </div>

              <div>
                <label htmlFor="date-diff-end" className="block text-sm font-semibold text-slate-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  id="date-diff-end"
                  value={endDateStr}
                  onChange={(e) => setEndDateStr(e.target.value)}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-medium"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="date-diff-include-end"
                  checked={includeEndDate}
                  onChange={(e) => setIncludeEndDate(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                />
                <label htmlFor="date-diff-include-end" className="text-sm text-slate-700 font-semibold select-none cursor-pointer">
                  Include end date (Add 1 day)
                </label>
              </div>

              <button
                onClick={calculateDifference}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                Recalculate
              </button>
            </div>
          </div>

          {/* Results display */}
          <div className="md:col-span-2 space-y-6">
            {result ? (
              <>
                {/* Main difference metrics */}
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Total Duration</span>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                      <span className="block text-3xl font-black text-slate-950" id="date-diff-result-days">
                        {result.days}
                      </span>
                      <span className="block mt-1 text-xs font-bold text-slate-500 uppercase tracking-wider">Total Days</span>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                      <span className="block text-3xl font-black text-slate-950" id="date-diff-result-weeks">
                        {result.weeks}
                      </span>
                      <span className="block mt-1 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        {result.remainingDays > 0 ? `Weeks & ${result.remainingDays} Days` : 'Weeks'}
                      </span>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                      <span className="block text-3xl font-black text-slate-950" id="date-diff-result-months">
                        {result.months}
                      </span>
                      <span className="block mt-1 text-xs font-bold text-slate-500 uppercase tracking-wider">Total Months</span>
                    </div>
                  </div>
                </div>

                {/* Detailed Breakdowns */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Detailed Breakdowns</h3>
                  
                  <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                    <span className="font-medium text-slate-500">Calendar breakdown</span>
                    <span className="font-bold text-slate-900">
                      {result.years > 0 ? `${result.years} year(s), ` : ''}
                      {result.remainingMonths} month(s), {result.remainingDaysInMonth} day(s)
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                    <span className="font-medium text-slate-500">Working days (Mon-Fri)</span>
                    <span className="font-bold text-blue-600">{result.workingDays} days</span>
                  </div>

                  <div className="flex justify-between items-center text-sm py-1">
                    <span className="font-medium text-slate-500">Weekend days (Sat-Sun)</span>
                    <span className="font-bold text-slate-700">{result.weekendDays} days</span>
                  </div>
                </div>

                {/* SVG Visual Scale */}
                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
                  <h4 className="text-sm font-bold text-blue-900 mb-2">Calendar Proportion</h4>
                  <div className="w-full bg-blue-200/50 rounded-full h-3 overflow-hidden flex">
                    <div 
                      className="bg-blue-600 h-full" 
                      style={{ width: `${(result.workingDays / (result.days || 1)) * 100}%` }}
                      title={`Working Days: ${result.workingDays}`}
                    />
                    <div 
                      className="bg-amber-400 h-full" 
                      style={{ width: `${(result.weekendDays / (result.days || 1)) * 100}%` }}
                      title={`Weekend Days: ${result.weekendDays}`}
                    />
                  </div>
                  <div className="flex justify-between text-xxs font-bold uppercase tracking-wider text-blue-700 mt-2">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block"></span>
                      Working Days ({Math.round((result.workingDays / (result.days || 1)) * 100)}%)
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
                      Weekends ({Math.round((result.weekendDays / (result.days || 1)) * 100)}%)
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-red-50 border border-red-100 p-6 rounded-2xl text-center">
                <span className="text-lg font-semibold text-red-800">Invalid Date Selection</span>
                <p className="text-sm text-red-600 mt-1">Please specify valid start and end dates.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
