'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface CategorySlab {
  name: string;
  commission: number; // in %
}

const COMMISSION_SLABS: Record<string, CategorySlab> = {
  apparel: { name: 'Apparel & Clothing (15.5%)', commission: 15.5 },
  electronics: { name: 'Consumer Electronics (8.0%)', commission: 8.0 },
  home: { name: 'Home & Kitchen (12.5%)', commission: 12.5 },
  books: { name: 'Books & Media (10.0%)', commission: 10.0 },
  beauty: { name: 'Beauty & Personal Care (11.0%)', commission: 11.0 },
};

export default function AmazonProfitCalculator() {
  const [category, setCategory] = useState<string>('apparel');
  const [sellingPrice, setSellingPrice] = useState<number>(1500);
  const [cogs, setCogs] = useState<number>(450); // Cost of goods
  const [fulfillment, setFulfillment] = useState<'fba' | 'easyship' | 'selfship'>('easyship');
  const [shippingWeight, setShippingWeight] = useState<number>(0.8); // kg
  const [shippingZone, setShippingZone] = useState<'local' | 'regional' | 'national'>('national');
  const [returnRate, setReturnRate] = useState<number>(10); // % return rate

  // Outputs
  const [referralFee, setReferralFee] = useState<number>(0);
  const [closingFee, setClosingFee] = useState<number>(0);
  const [logisticsFee, setLogisticsFee] = useState<number>(0);
  const [gstOnFees, setGstOnFees] = useState<number>(0);
  const [totalAmazonFees, setTotalAmazonFees] = useState<number>(0);
  const [netProfit, setNetProfit] = useState<number>(0);
  const [profitMargin, setProfitMargin] = useState<number>(0);

  const calculateAmazonProfit = () => {
    // 1. Referral Commission
    const slab = COMMISSION_SLABS[category];
    const referral = sellingPrice * ((slab ? slab.commission : 10) / 100);
    setReferralFee(referral);

    // 2. Closing Fee (Slab-based on Selling Price in India)
    let closing = 0;
    if (sellingPrice <= 250) closing = 25;
    else if (sellingPrice <= 500) closing = 35;
    else if (sellingPrice <= 1000) closing = 60;
    else closing = 80;
    setClosingFee(closing);

    // 3. Shipping / Logistics Fee (FBA / Easy Ship vs Self Ship)
    let logistics = 0;
    if (fulfillment === 'selfship') {
      logistics = 40; // Flat estimate for self ship logistics partners
    } else {
      // Easy Ship / FBA slabs based on weight & zone
      // Base up to 500g: Local=₹45, Regional=₹55, National=₹75
      // Extra weight per 500g: Local=₹20, Regional=₹25, National=₹35
      const isFBA = fulfillment === 'fba';
      const baseWeight = 0.5;
      const rates = {
        local: { base: 45, extra: 20 },
        regional: { base: 55, extra: 25 },
        national: { base: 75, extra: 35 },
      };

      const zoneRate = rates[shippingZone];
      logistics = zoneRate.base;
      if (shippingWeight > baseWeight) {
        const extraUnits = Math.ceil((shippingWeight - baseWeight) / 0.5);
        logistics += extraUnits * zoneRate.extra;
      }

      if (isFBA) {
        logistics += 15; // Amazon FBA pick & pack fee
      }
    }
    setLogisticsFee(logistics);

    // 4. Returns Margin Adjustment (Return cost penalty: shipping charge + 10% processing fee applied to return fraction)
    const returnPenalty = (logistics * 1.5 + referral * 0.1) * (returnRate / 100);

    // 5. GST (18% applied to Amazon services: referral, closing, logistics)
    const subtotalFees = referral + closing + logistics + returnPenalty;
    const tax = subtotalFees * 0.18;
    setGstOnFees(tax);

    // Total Amazon service deductions
    const totalFeesSum = subtotalFees + tax;
    setTotalAmazonFees(totalFeesSum);

    // Net Profit: Selling Price - COGS - Amazon Fees
    const profit = sellingPrice - cogs - totalFeesSum;
    setNetProfit(profit);

    // Margin
    const margin = sellingPrice > 0 ? (profit / sellingPrice) * 100 : 0;
    setProfitMargin(margin);
  };

  useEffect(() => {
    calculateAmazonProfit();
  }, [category, sellingPrice, cogs, fulfillment, shippingWeight, shippingZone, returnRate]);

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
            Amazon Profit Calculator (INR)
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Estimate referral commissions, warehouse FBA logistic slabs, closing charges, return penalties, and profit margins in ₹.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs Column */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-5">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">Amazon Store Slabs</h2>

            {/* Product Category */}
            <div>
              <label htmlFor="amazon-input-category" className="block text-sm font-semibold text-slate-700 mb-1">
                Product Category
              </label>
              <select
                id="amazon-input-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold"
              >
                {Object.entries(COMMISSION_SLABS).map(([key, slab]) => (
                  <option key={key} value={key}>
                    {slab.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Selling Price & COGS */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="amazon-input-price" className="block text-xs font-semibold text-slate-700 mb-1">
                  Sale Price (₹)
                </label>
                <input
                  type="number"
                  id="amazon-input-price"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>

              <div>
                <label htmlFor="amazon-input-cogs" className="block text-xs font-semibold text-slate-700 mb-1">
                  COGS (₹)
                </label>
                <input
                  type="number"
                  id="amazon-input-cogs"
                  value={cogs}
                  onChange={(e) => setCogs(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>
            </div>

            {/* Fulfillment Channel */}
            <div>
              <label htmlFor="amazon-input-shipmode" className="block text-sm font-semibold text-slate-700 mb-1">
                Fulfillment Mode
              </label>
              <select
                id="amazon-input-shipmode"
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as any)}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold"
              >
                <option value="easyship">Amazon Easy Ship (Recommended)</option>
                <option value="fba">Amazon FBA Warehouse</option>
                <option value="selfship">Self Ship (Merchant Delivery)</option>
              </select>
            </div>

            {/* Shipping Weight & Zone */}
            {fulfillment !== 'selfship' && (
              <div className="space-y-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Logistics Details</span>
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label htmlFor="amazon-input-weight" className="block text-xxs font-bold text-slate-500 mb-0.5">Weight (kg)</label>
                    <input
                      type="number"
                      id="amazon-input-weight"
                      step="0.1"
                      min="0.1"
                      value={shippingWeight}
                      onChange={(e) => setShippingWeight(Math.max(0.1, parseFloat(e.target.value) || 0.1))}
                      className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="amazon-input-zone" className="block text-xxs font-bold text-slate-500 mb-0.5">Zone</label>
                    <select
                      id="amazon-input-zone"
                      value={shippingZone}
                      onChange={(e) => setShippingZone(e.target.value as any)}
                      className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                    >
                      <option value="local">Local</option>
                      <option value="regional">Regional</option>
                      <option value="national">National</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Return rate slider */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label htmlFor="amazon-input-returns" className="block text-sm font-semibold text-slate-700">
                  Est. Return Rate
                </label>
                <span className="text-sm font-bold text-rose-600">{returnRate}%</span>
              </div>
              <input
                type="range"
                id="amazon-input-returns"
                min="0"
                max="50"
                value={returnRate}
                onChange={(e) => setReturnRate(parseInt(e.target.value) || 0)}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          </div>

          {/* Results Summary */}
          <div className="md:col-span-2 space-y-6">
            {/* Total payout card */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Net Estimated Profit Margin</span>
              <div className="mt-2">
                <span className="text-5xl font-black text-slate-950 animate-pulse" id="amazon-output-profit">
                  ₹{Number(netProfit.toFixed(2)).toLocaleString('en-IN')}
                </span>
                <span className={`text-lg font-bold ml-2 ${netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  ({profitMargin.toFixed(1)}% margin)
                </span>
              </div>

              {/* Deductions banner */}
              <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col sm:flex-row justify-between gap-4 text-xs font-semibold text-slate-500">
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Store Revenue</span>
                  <span className="text-sm font-black text-slate-800">₹{sellingPrice.toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Manufacturing COGS</span>
                  <span className="text-sm font-black text-slate-800">-₹{cogs.toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Amazon Fees (incl. GST)</span>
                  <span className="text-sm font-black text-rose-600" id="amazon-output-fees">
                    -₹{Number(totalAmazonFees.toFixed(2)).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            {/* Bill Details */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 font-display">Amazon Deductions Itemized</h3>
              
              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Amazon Referral Commission ({COMMISSION_SLABS[category]?.commission}%)</span>
                <span className="font-bold text-slate-900">₹{Number(referralFee.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Fixed Closing Fee (selling price slab)</span>
                <span className="font-bold text-slate-900">₹{closingFee.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Shipping weight charge ({fulfillment === 'fba' ? 'FBA Mode' : 'Easy Ship'})</span>
                <span className="font-bold text-slate-900">₹{logisticsFee.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Return penalty buffer (scaled return risk)</span>
                <span className="font-bold text-rose-600">
                  ₹{((logisticsFee * 1.5 + referralFee * 0.1) * (returnRate / 100)).toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Amazon Fee Service GST (18%)</span>
                <span className="font-bold text-slate-900">₹{Number(gstOnFees.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>

              <div className="border-t border-slate-200 pt-4 flex justify-between items-center font-bold text-base">
                <span className="text-slate-900">Total Deductions</span>
                <span className="text-rose-600">₹{Number(totalAmazonFees.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
