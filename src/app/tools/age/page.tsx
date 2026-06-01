'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AgeCalculator() {
  const [dob, setDob] = useState<string>('1995-06-15');
  const [targetDate, setTargetDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  
  const [result, setResult] = useState<{
    years: number;
    months: number;
    weeks: number;
    days: number;
    totalDays: number;
    totalWeeks: number;
    totalMonths: number;
    nextBirthdayDays: number;
    bornDay: string;
    zodiac: string;
  } | null>(null);

  const calculateAge = () => {
    if (!dob || !targetDate) return;

    const birthDate = new Date(dob);
    const target = new Date(targetDate);

    if (birthDate > target) {
      // Handle birth date in future relative to target
      setResult(null);
      return;
    }

    const birthYear = birthDate.getFullYear();
    const birthMonth = birthDate.getMonth();
    const birthDay = birthDate.getDate();

    let targetYear = target.getFullYear();
    let targetMonth = target.getMonth();
    let targetDay = target.getDate();

    let years = targetYear - birthYear;
    let months = targetMonth - birthMonth;
    let days = targetDay - birthDay;

    if (days < 0) {
      months--;
      // Get days in the previous month of target
      const prevMonth = new Date(targetYear, targetMonth, 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    // Precise calculations
    const diffTime = Math.abs(target.getTime() - birthDate.getTime());
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = (years * 12) + months;

    // Day born on
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const bornDay = daysOfWeek[birthDate.getDay()];

    // Next Birthday Countdown
    const nextBirthday = new Date(targetYear, birthMonth, birthDay);
    if (nextBirthday < target) {
      nextBirthday.setFullYear(targetYear + 1);
    }
    const diffToNextBirthday = nextBirthday.getTime() - target.getTime();
    const nextBirthdayDays = Math.ceil(diffToNextBirthday / (1000 * 60 * 60 * 24));

    // Zodiac Sign
    const getZodiac = (d: number, m: number) => {
      // m is 0-indexed (0 = Jan, 11 = Dec)
      const month = m + 1;
      if ((month === 3 && d >= 21) || (month === 4 && d <= 19)) return 'Aries';
      if ((month === 4 && d >= 20) || (month === 5 && d <= 20)) return 'Taurus';
      if ((month === 5 && d >= 21) || (month === 6 && d <= 20)) return 'Gemini';
      if ((month === 6 && d >= 21) || (month === 7 && d <= 22)) return 'Cancer';
      if ((month === 7 && d >= 23) || (month === 8 && d <= 22)) return 'Leo';
      if ((month === 8 && d >= 23) || (month === 9 && d <= 22)) return 'Virgo';
      if ((month === 9 && d >= 23) || (month === 10 && d <= 22)) return 'Libra';
      if ((month === 10 && d >= 23) || (month === 11 && d <= 21)) return 'Scorpio';
      if ((month === 11 && d >= 22) || (month === 12 && d <= 21)) return 'Sagittarius';
      if ((month === 12 && d >= 22) || (month === 1 && d <= 19)) return 'Capricorn';
      if ((month === 1 && d >= 20) || (month === 2 && d <= 18)) return 'Aquarius';
      return 'Pisces';
    };

    const zodiac = getZodiac(birthDay, birthMonth);

    setResult({
      years,
      months,
      weeks: Math.floor(days / 7),
      days: days % 7,
      totalDays,
      totalWeeks,
      totalMonths,
      nextBirthdayDays,
      bornDay,
      zodiac
    });
  };

  useEffect(() => {
    calculateAge();
  }, [dob, targetDate]);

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
            Age Calculator
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Calculate your precise age in years, months, weeks, days, and discover your zodiac and birthday countdown.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition-all duration-200 hover:shadow-md">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Select Dates</h2>
            
            <div className="space-y-5">
              <div>
                <label htmlFor="age-input-dob" className="block text-sm font-semibold text-slate-700 mb-1">
                  Date of Birth
                </label>
                <input
                  type="date"
                  id="age-input-dob"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-medium"
                />
              </div>

              <div>
                <label htmlFor="age-input-target" className="block text-sm font-semibold text-slate-700 mb-1">
                  Age at the Date of
                </label>
                <input
                  type="date"
                  id="age-input-target"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-medium"
                />
              </div>

              <button
                id="age-btn-calculate"
                onClick={calculateAge}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                Calculate Age
              </button>
            </div>
          </div>

          {/* Results Display */}
          <div className="md:col-span-2 space-y-6">
            {result ? (
              <>
                {/* Main Age Card */}
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm transition-all duration-200 hover:shadow-md text-center md:text-left">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Current Age</span>
                  <div className="mt-2 flex flex-col md:flex-row md:items-baseline md:gap-4 justify-center md:justify-start">
                    <span className="text-5xl font-black text-slate-950" id="age-output-years">
                      {result.years} <span className="text-2xl font-semibold text-slate-500">years</span>
                    </span>
                    <span className="text-5xl font-black text-slate-950" id="age-output-months">
                      {result.months} <span className="text-2xl font-semibold text-slate-500">months</span>
                    </span>
                    <span className="text-5xl font-black text-slate-950" id="age-output-days">
                      {result.days} <span className="text-2xl font-semibold text-slate-500">days</span>
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-slate-500 font-medium">
                    Born on a <span className="text-slate-900 font-semibold">{result.bornDay}</span>. Your Zodiac sign is <span className="text-slate-900 font-semibold">{result.zodiac}</span>.
                  </p>
                </div>

                {/* Grid stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                    <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Months</span>
                    <span className="block mt-1 text-xl font-bold text-slate-900">{result.totalMonths.toLocaleString()}</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                    <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Weeks</span>
                    <span className="block mt-1 text-xl font-bold text-slate-900">{result.totalWeeks.toLocaleString()}</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                    <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Days</span>
                    <span className="block mt-1 text-xl font-bold text-slate-900" id="age-output-days-total">{result.totalDays.toLocaleString()}</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                    <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Hours Lived (approx)</span>
                    <span className="block mt-1 text-xl font-bold text-slate-900">{(result.totalDays * 24).toLocaleString()}</span>
                  </div>
                </div>

                {/* Countdown Card */}
                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-blue-900">Next Birthday Countdown</h3>
                    <p className="text-sm text-blue-700 mt-1">
                      See how many days are left until you celebrate your next birthday!
                    </p>
                  </div>
                  <div className="bg-white px-6 py-3 rounded-xl shadow-sm border border-blue-200 text-center min-w-[120px]">
                    <span className="block text-3xl font-black text-blue-600">{result.nextBirthdayDays}</span>
                    <span className="block text-xxs font-bold uppercase tracking-widest text-slate-500">Days Left</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-red-50 border border-red-100 p-6 rounded-2xl text-center">
                <span className="text-lg font-semibold text-red-800">Invalid Date Selection</span>
                <p className="text-sm text-red-600 mt-1">Please ensure your Date of Birth is set in the past relative to the Target Date.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
