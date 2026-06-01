'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface ZoneRate {
  name: string;
  baseRate: number; // base rate per kg in INR
  minCharge: number; // minimum starting price in INR
}

const ZONE_RATES: Record<string, ZoneRate> = {
  local: { name: 'Within City (Local)', baseRate: 35, minCharge: 60 },
  regional: { name: 'Within State (Regional)', baseRate: 50, minCharge: 80 },
  metro: { name: 'Metro to Metro', baseRate: 70, minCharge: 110 },
  national: { name: 'National (Inter-State)', baseRate: 90, minCharge: 140 },
  remote: { name: 'Special Zone (Remote/NE/J&K)', baseRate: 140, minCharge: 220 },
};

export default function ShippingCostCalculator() {
  const [weight, setWeight] = useState<number>(1.5); // in kg
  const [length, setLength] = useState<number>(30); // in cm
  const [width, setWidth] = useState<number>(20); // in cm
  const [height, setHeight] = useState<number>(15); // in cm
  const [freightZone, setFreightZone] = useState<string>('metro');
  const [fuelMargin, setFuelMargin] = useState<number>(12); // %
  const [insurance, setInsurance] = useState<boolean>(false);

  const [volumetricWeight, setVolumetricWeight] = useState<number>(0);
  const [chargeableWeight, setChargeableWeight] = useState<number>(0);
  const [baseCost, setBaseCost] = useState<number>(0);
  const [fuelCost, setFuelCost] = useState<number>(0);
  const [insuranceCost, setInsuranceCost] = useState<number>(0);
  const [totalShippingCost, setTotalShippingCost] = useState<number>(0);

  const calculateShipping = () => {
    // Volumetric weight formula (Length * Width * Height) / 5000
    const volWeight = (length * width * height) / 5000;
    setVolumetricWeight(volWeight);

    // Chargeable weight is the greater of actual vs volumetric
    const finalWeight = Math.max(weight, volWeight);
    setChargeableWeight(finalWeight);

    // Cost calculations
    const selectedZone = ZONE_RATES[freightZone];
    if (selectedZone) {
      let cost = finalWeight * selectedZone.baseRate;
      if (cost < selectedZone.minCharge) {
        cost = selectedZone.minCharge;
      }
      setBaseCost(cost);

      // Fuel cost addition
      const fuelVal = cost * (fuelMargin / 100);
      setFuelCost(fuelVal);

      // Optional insurance: ₹50 or 1% of base cost, whichever is higher
      const insVal = insurance ? Math.max(50, cost * 0.01) : 0;
      setInsuranceCost(insVal);

      // Total Shipping sum
      setTotalShippingCost(cost + fuelVal + insVal);
    }
  };

  useEffect(() => {
    calculateShipping();
  }, [weight, length, width, height, freightZone, fuelMargin, insurance]);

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
            Shipping Cost Calculator (INR)
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Calculate accurate logistics and freight costs in ₹. Features volumetric weight logic, freight zones, and custom margins.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs Column */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-5">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">Package Metrics</h2>

            {/* Weight */}
            <div>
              <label htmlFor="shipping-input-weight" className="block text-sm font-semibold text-slate-700 mb-1">
                Dead Weight (kg)
              </label>
              <input
                type="number"
                id="shipping-input-weight"
                step="0.1"
                min="0.1"
                value={weight}
                onChange={(e) => setWeight(Math.max(0.1, parseFloat(e.target.value) || 0.1))}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
              />
            </div>

            {/* Dimensions */}
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label htmlFor="shipping-input-length" className="block text-xxs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Length (cm)
                </label>
                <input
                  type="number"
                  id="shipping-input-length"
                  min="1"
                  value={length}
                  onChange={(e) => setLength(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>

              <div>
                <label htmlFor="shipping-input-width" className="block text-xxs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Width (cm)
                </label>
                <input
                  type="number"
                  id="shipping-input-width"
                  min="1"
                  value={width}
                  onChange={(e) => setWidth(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>

              <div>
                <label htmlFor="shipping-input-height" className="block text-xxs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Height (cm)
                </label>
                <input
                  type="number"
                  id="shipping-input-height"
                  min="1"
                  value={height}
                  onChange={(e) => setHeight(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>
            </div>

            {/* Freight Zone */}
            <div>
              <label htmlFor="shipping-input-zone" className="block text-sm font-semibold text-slate-700 mb-1">
                Freight Zone
              </label>
              <select
                id="shipping-input-zone"
                value={freightZone}
                onChange={(e) => setFreightZone(e.target.value)}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold"
              >
                {Object.entries(ZONE_RATES).map(([key, zone]) => (
                  <option key={key} value={key}>
                    {zone.name} (₹{zone.baseRate}/kg)
                  </option>
                ))}
              </select>
            </div>

            {/* Fuel Margin Slider */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label htmlFor="shipping-input-fuel" className="block text-sm font-semibold text-slate-700">
                  Fuel Surcharge Margin
                </label>
                <span className="text-sm font-bold text-blue-600">{fuelMargin}%</span>
              </div>
              <input
                type="range"
                id="shipping-input-fuel"
                min="0"
                max="50"
                value={fuelMargin}
                onChange={(e) => setFuelMargin(parseInt(e.target.value) || 0)}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Insurance Checkbox */}
            <div className="flex items-center space-x-2 pt-2">
              <input
                type="checkbox"
                id="shipping-input-insurance"
                checked={insurance}
                onChange={(e) => setInsurance(e.target.checked)}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
              />
              <label htmlFor="shipping-input-insurance" className="text-sm text-slate-700 font-semibold cursor-pointer select-none">
                Add Package Protection (Insurance)
              </label>
            </div>
          </div>

          {/* Results Summary */}
          <div className="md:col-span-2 space-y-6">
            {/* Total quote display */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Calculated Logistics Cost</span>
              <div className="mt-2">
                <span className="text-5xl font-black text-slate-950" id="shipping-output-cost">
                  ₹{Number(totalShippingCost.toFixed(2)).toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-slate-500 font-semibold ml-2">Estimated Payout</span>
              </div>

              {/* Highlight weight warnings */}
              <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col sm:flex-row justify-between gap-4 text-xs font-semibold text-slate-500">
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Dead Weight</span>
                  <span className="text-sm font-black text-slate-800">{weight} kg</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Volumetric Weight</span>
                  <span className="text-sm font-black text-slate-800">{volumetricWeight.toFixed(2)} kg</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Chargeable Weight</span>
                  <span className="text-sm font-black text-blue-600">{chargeableWeight.toFixed(2)} kg</span>
                </div>
              </div>
            </div>

            {/* Bill Details */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Itemized Billing</h3>
              
              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-medium text-slate-500">Base Freight Price ({chargeableWeight.toFixed(2)} kg × ₹{ZONE_RATES[freightZone]?.baseRate})</span>
                <span className="font-bold text-slate-900">₹{Number(baseCost.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-medium text-slate-500">Fuel Surcharge ({fuelMargin}%)</span>
                <span className="font-bold text-slate-900">₹{Number(fuelCost.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1">
                <span className="font-medium text-slate-500">Insurance Cover</span>
                <span className="font-bold text-slate-900">₹{Number(insuranceCost.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>

              <div className="border-t border-slate-200 pt-4 flex justify-between items-center">
                <span className="text-base font-bold text-slate-900">Net Estimated Charge</span>
                <span className="text-xl font-extrabold text-blue-600">₹{Number(totalShippingCost.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Informational tips */}
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl text-xs text-blue-700 leading-relaxed font-semibold">
              💡 Volumetric weight calculates package bulk. To avoid high logistics costs, consider packing items in tighter boxes or custom wraps to match your real cargo mass!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
