'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

type UnitCategory = 'length' | 'weight' | 'area' | 'temperature';

interface UnitDefinition {
  label: string;
  value: string;
  // Conversion factors relative to base unit (base: meter, gram, sq meter)
  // For temperature, conversion is custom via function
  factor?: number;
}

const UNITS: Record<UnitCategory, UnitDefinition[]> = {
  length: [
    { label: 'Meters (m)', value: 'm', factor: 1 },
    { label: 'Kilometers (km)', value: 'km', factor: 1000 },
    { label: 'Centimeters (cm)', value: 'cm', factor: 0.01 },
    { label: 'Millimeters (mm)', value: 'mm', factor: 0.001 },
    { label: 'Miles (mi)', value: 'mi', factor: 1609.344 },
    { label: 'Yards (yd)', value: 'yd', factor: 0.9144 },
    { label: 'Feet (ft)', value: 'ft', factor: 0.3048 },
    { label: 'Inches (in)', value: 'in', factor: 0.0254 },
  ],
  weight: [
    { label: 'Grams (g)', value: 'g', factor: 1 },
    { label: 'Kilograms (kg)', value: 'kg', factor: 1000 },
    { label: 'Milligrams (mg)', value: 'mg', factor: 0.001 },
    { label: 'Pounds (lb)', value: 'lb', factor: 453.59237 },
    { label: 'Ounces (oz)', value: 'oz', factor: 28.3495231 },
    { label: 'Metric Tons (t)', value: 't', factor: 1000000 },
  ],
  area: [
    { label: 'Square Meters (m²)', value: 'm2', factor: 1 },
    { label: 'Square Kilometers (km²)', value: 'km2', factor: 1000000 },
    { label: 'Square Feet (ft²)', value: 'ft2', factor: 0.09290304 },
    { label: 'Acres (ac)', value: 'ac', factor: 4046.85642 },
    { label: 'Hectares (ha)', value: 'ha', factor: 10000 },
    { label: 'Square Inches (in²)', value: 'in2', factor: 0.00064516 },
  ],
  temperature: [
    { label: 'Celsius (°C)', value: 'C' },
    { label: 'Fahrenheit (°F)', value: 'F' },
    { label: 'Kelvin (K)', value: 'K' },
  ],
};

export default function UnitConverter() {
  const [category, setCategory] = useState<UnitCategory>('length');
  const [inputValue, setInputValue] = useState<number>(1);
  const [fromUnit, setFromUnit] = useState<string>('');
  const [toUnit, setToUnit] = useState<string>('');
  const [convertedValue, setConvertedValue] = useState<number>(0);
  const [quickConversions, setQuickConversions] = useState<{ unit: string; label: string; value: number }[]>([]);

  // Initialize dropdowns when category changes
  useEffect(() => {
    const list = UNITS[category];
    if (list && list.length >= 2) {
      setFromUnit(list[0].value);
      setToUnit(list[1].value);
    }
  }, [category]);

  const convertTemperature = (value: number, from: string, to: string): number => {
    let tempInC = value;
    // To Celsius
    if (from === 'F') {
      tempInC = (value - 32) * (5 / 9);
    } else if (from === 'K') {
      tempInC = value - 273.15;
    }

    // From Celsius
    if (to === 'C') {
      return tempInC;
    } else if (to === 'F') {
      return tempInC * (9 / 5) + 32;
    } else if (to === 'K') {
      return tempInC + 273.15;
    }
    return value;
  };

  const handleConversion = () => {
    if (category === 'temperature') {
      const result = convertTemperature(inputValue, fromUnit, toUnit);
      setConvertedValue(result);

      // Populate quick grid
      const otherList = UNITS.temperature.map((u) => ({
        unit: u.value,
        label: u.label,
        value: convertTemperature(inputValue, fromUnit, u.value),
      }));
      setQuickConversions(otherList);
      return;
    }

    const list = UNITS[category];
    const fromDef = list.find((u) => u.value === fromUnit);
    const toDef = list.find((u) => u.value === toUnit);

    if (fromDef?.factor && toDef?.factor) {
      // Convert to base, then to target
      const valueInBase = inputValue * fromDef.factor;
      const result = valueInBase / toDef.factor;
      setConvertedValue(result);

      // Populate quick conversions grid
      const listConversions = list.map((u) => {
        const factor = u.factor || 1;
        return {
          unit: u.value,
          label: u.label,
          value: valueInBase / factor,
        };
      });
      setQuickConversions(listConversions);
    }
  };

  useEffect(() => {
    handleConversion();
  }, [category, inputValue, fromUnit, toUnit]);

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
            Multi-Unit Converter
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Convert length, weight, area, and temperature values. Explore quick reference matrices instantly.
          </p>
        </header>

        {/* Tab selection */}
        <div className="flex border-b border-slate-200 mb-8 overflow-x-auto gap-2">
          {(['length', 'weight', 'area', 'temperature'] as UnitCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`py-3 px-6 text-sm font-bold uppercase tracking-wider border-b-2 whitespace-nowrap transition-all duration-200 ${
                category === cat
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs Column */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Convert Value</h2>

            <div className="space-y-5">
              <div>
                <label htmlFor="unit-converter-value" className="block text-sm font-semibold text-slate-700 mb-1">
                  Enter Value
                </label>
                <input
                  type="number"
                  id="unit-converter-value"
                  value={inputValue}
                  onChange={(e) => setInputValue(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>

              <div>
                <label htmlFor="unit-converter-from" className="block text-sm font-semibold text-slate-700 mb-1">
                  From Unit
                </label>
                <select
                  id="unit-converter-from"
                  value={fromUnit}
                  onChange={(e) => setFromUnit(e.target.value)}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold"
                >
                  {UNITS[category].map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    const temp = fromUnit;
                    setFromUnit(toUnit);
                    setToUnit(temp);
                  }}
                  className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-all"
                  title="Swap units"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                </button>
              </div>

              <div>
                <label htmlFor="unit-converter-to" className="block text-sm font-semibold text-slate-700 mb-1">
                  To Unit
                </label>
                <select
                  id="unit-converter-to"
                  value={toUnit}
                  onChange={(e) => setToUnit(e.target.value)}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold"
                >
                  {UNITS[category].map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results display */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Calculated Result</span>
              <div className="mt-2">
                <span className="text-sm font-semibold text-slate-500">
                  {inputValue} {UNITS[category].find((u) => u.value === fromUnit)?.label} =
                </span>
                <div className="text-4xl font-black text-slate-950 mt-1" id="unit-converter-output">
                  {Number(convertedValue.toFixed(6)).toLocaleString(undefined, { maximumFractionDigits: 6 })}{' '}
                  <span className="text-2xl font-semibold text-slate-500">
                    {UNITS[category].find((u) => u.value === toUnit)?.label.split(' ')[0]}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick matrix grid */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3">
                Full Equivalents Matrix
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {quickConversions.map((item) => (
                  <div key={item.unit} className="p-3 bg-slate-50 border border-slate-100 rounded-lg flex justify-between items-center text-sm">
                    <span className="font-semibold text-slate-600">{item.label}</span>
                    <span className="font-bold text-slate-950">
                      {Number(item.value.toFixed(6)).toLocaleString(undefined, { maximumFractionDigits: 6 })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
