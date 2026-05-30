'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function BMICalculator() {
  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');
  
  // Metric States
  const [weightKg, setWeightKg] = useState('70');
  const [heightCm, setHeightCm] = useState('175');

  // Imperial States
  const [weightLbs, setWeightLbs] = useState('150');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('9');

  const [bmiResult, setBmiResult] = useState<number | null>(null);
  const [category, setCategory] = useState('');
  const [suggestion, setSuggestion] = useState('');

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    let weight = 0;
    let heightInches = 0;
    let bmi = 0;

    if (unitSystem === 'metric') {
      const w = parseFloat(weightKg);
      const h = parseFloat(heightCm) / 100;
      if (w > 0 && h > 0) {
        bmi = w / (h * h);
      }
    } else {
      const w = parseFloat(weightLbs);
      const ft = parseFloat(heightFt);
      const inch = parseFloat(heightIn);
      if (w > 0 && (ft > 0 || inch > 0)) {
        heightInches = (ft * 12) + inch;
        bmi = (w / (heightInches * heightInches)) * 703;
      }
    }

    if (bmi > 0) {
      const roundedBmi = Math.round(bmi * 100) / 100;
      setBmiResult(roundedBmi);

      if (roundedBmi < 18.5) {
        setCategory('Underweight');
        setSuggestion('Consider consulting a healthcare provider or a nutritionist to discuss balanced meal plans that promote healthy weight gain.');
      } else if (roundedBmi >= 18.5 && roundedBmi < 24.9) {
        setCategory('Normal Weight');
        setSuggestion('Excellent! Maintain your balanced diet, hydration, and regular exercise routine to stay in this healthy range.');
      } else if (roundedBmi >= 25 && roundedBmi < 29.9) {
        setCategory('Overweight');
        setSuggestion('Focus on lifestyle modifications, including portion control, aerobic exercises, and limiting refined carbohydrates.');
      } else {
        setCategory('Obese');
        setSuggestion('It is highly recommended to seek professional guidance from a doctor or dietitian to create a sustainable, medical-grade physical fitness plan.');
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-[#0a192f]">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-[#0a192f] via-[#0d223f] to-[#172a45] text-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-[#172a45]">
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-400 hover:underline mb-4" id="bmi-back-to-home">
            &larr; Back to Dashboard
          </Link>
          {/* Single H1 on Page */}
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2" id="bmi-calculator-title">BMI Calculator</h1>
          <p className="text-lg text-slate-300 max-w-xl mx-auto">
            Quickly measure your Body Mass Index under Taken Idea and read structured physical fitness recommendations.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Card */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold text-[#0a192f] mb-6">Enter Details</h2>
            
            {/* Unit System Switcher */}
            <div className="flex gap-2 border-b border-slate-100 mb-6">
              <button
                type="button"
                id="bmi-toggle-metric"
                onClick={() => { setUnitSystem('metric'); setBmiResult(null); }}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                  unitSystem === 'metric' ? 'border-[#0a192f] text-[#0a192f]' : 'border-transparent text-slate-400'
                }`}
              >
                Metric System
              </button>
              <button
                type="button"
                id="bmi-toggle-imperial"
                onClick={() => { setUnitSystem('imperial'); setBmiResult(null); }}
                className={`pb-3 text-sm font-bold border-b-2 ml-4 transition-all ${
                  unitSystem === 'imperial' ? 'border-[#0a192f] text-[#0a192f]' : 'border-transparent text-slate-400'
                }`}
              >
                Imperial System
              </button>
            </div>

            <form onSubmit={calculateBMI} className="space-y-5" id="bmi-calc-form">
              {unitSystem === 'metric' ? (
                <>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-2">Height (cm)</label>
                    <input
                      type="number"
                      id="bmi-input-height-cm"
                      value={heightCm}
                      onChange={(e) => setHeightCm(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-[#0a192f] focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                      placeholder="e.g. 175"
                      min="50"
                      max="300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-2">Weight (kg)</label>
                    <input
                      type="number"
                      id="bmi-input-weight-kg"
                      value={weightKg}
                      onChange={(e) => setWeightKg(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-[#0a192f] focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                      placeholder="e.g. 70"
                      min="10"
                      max="500"
                      required
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-2">Height</label>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <input
                          type="number"
                          id="bmi-input-height-ft"
                          value={heightFt}
                          onChange={(e) => setHeightFt(e.target.value)}
                          className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-[#0a192f] focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                          placeholder="ft"
                          min="1"
                          max="10"
                          required
                        />
                        <span className="text-[10px] font-bold text-slate-400 mt-1 block uppercase">Feet</span>
                      </div>
                      <div>
                        <input
                          type="number"
                          id="bmi-input-height-in"
                          value={heightIn}
                          onChange={(e) => setHeightIn(e.target.value)}
                          className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-[#0a192f] focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                          placeholder="in"
                          min="0"
                          max="11"
                          required
                        />
                        <span className="text-[10px] font-bold text-slate-400 mt-1 block uppercase">Inches</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-2">Weight (lbs)</label>
                    <input
                      type="number"
                      id="bmi-input-weight-lbs"
                      value={weightLbs}
                      onChange={(e) => setWeightLbs(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-[#0a192f] focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                      placeholder="e.g. 150"
                      min="10"
                      max="1000"
                      required
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                id="bmi-submit-btn"
                className="w-full py-3 bg-[#0a192f] hover:bg-[#172a45] active:bg-[#1b3a60] text-white font-bold rounded-xl shadow-md transition-colors duration-200 mt-4 cursor-pointer"
              >
                Compute BMI Value
              </button>
            </form>
          </div>

          {/* Results Side */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg min-h-[350px] flex flex-col justify-center" id="bmi-results-panel">
            {bmiResult === null ? (
              <div className="text-center text-slate-400">
                <svg className="w-16 h-16 mx-auto mb-4 opacity-40 text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="font-bold text-lg text-[#0a192f]">Awaiting Input</p>
                <p className="text-sm mt-1 text-slate-500">Enter your details and press compute to see results.</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-[#0a192f] mb-3">Computed Results</h3>
                  <div className="bg-slate-50 border-l-4 border-[#0a192f] rounded-xl p-4 sm:p-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Body Mass Index</span>
                    <div className="text-3xl sm:text-4xl font-black text-[#0a192f] mt-1" id="bmi-calculated-value">{bmiResult}</div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Health Category</span>
                  <div className={`text-xl font-extrabold mt-1 ${
                    category === 'Normal Weight' ? 'text-emerald-600' :
                    category === 'Underweight' ? 'text-amber-500' :
                    category === 'Overweight' ? 'text-orange-500' : 'text-rose-600'
                  }`} id="bmi-calculated-category">
                    {category}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Action Plan</span>
                  <p className="text-slate-600 text-sm mt-1.5 leading-relaxed" id="bmi-calculated-suggestion">
                    {suggestion}
                  </p>
                </div>

                {/* BMI Reference */}
                <div className="border-t border-slate-100 pt-4 text-xs space-y-1 bg-slate-50 p-4 rounded-xl">
                  <div className="font-bold text-[#0a192f] uppercase tracking-wider mb-2">BMI Scale Reference</div>
                  <div className="flex justify-between text-slate-500"><span className="font-semibold">&lt; 18.5</span> <span>Underweight</span></div>
                  <div className="flex justify-between text-slate-500"><span className="font-semibold">18.5 - 24.9</span> <span>Normal Weight</span></div>
                  <div className="flex justify-between text-slate-500"><span className="font-semibold">25.0 - 29.9</span> <span>Overweight</span></div>
                  <div className="flex justify-between text-slate-500"><span className="font-semibold">&ge; 30.0</span> <span>Obese</span></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
