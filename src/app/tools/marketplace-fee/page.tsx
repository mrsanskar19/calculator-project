'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface ChannelPreset {
  name: string;
  commission: number; // in %
  collectionFee: number; // in %
  fixedFee: number; // in INR
  shippingFee: number; // in INR
}

const PRESETS: Record<string, ChannelPreset> = {
  amazon: { name: 'Amazon India', commission: 12, collectionFee: 2, fixedFee: 30, shippingFee: 65 },
  flipkart: { name: 'Flipkart', commission: 10, collectionFee: 1.8, fixedFee: 25, shippingFee: 60 },
  myntra: { name: 'Myntra', commission: 18, collectionFee: 2.5, fixedFee: 40, shippingFee: 70 },
  custom: { name: 'Custom Portal', commission: 5, collectionFee: 2, fixedFee: 10, shippingFee: 50 },
};

export default function MarketplaceFeeCalculator() {
  const [channel, setChannel] = useState<string>('amazon');
  const [sellingPrice, setSellingPrice] = useState<number>(1200);

  // Editable parameters initialized from presets
  const [commissionPercent, setCommissionPercent] = useState<number>(12);
  const [collectionPercent, setCollectionPercent] = useState<number>(2);
  const [fixedFee, setFixedFee] = useState<number>(30);
  const [shippingFee, setShippingFee] = useState<number>(65);

  const [commissionAmount, setCommissionAmount] = useState<number>(0);
  const [collectionAmount, setCollectionAmount] = useState<number>(0);
  const [feesSubtotal, setFeesSubtotal] = useState<number>(0);
  const [gstAmount, setGstAmount] = useState<number>(0);
  const [totalMarketplaceFees, setTotalMarketplaceFees] = useState<number>(0);
  const [netPayout, setNetPayout] = useState<number>(0);

  // Update inputs when preset channel changes
  useEffect(() => {
    const preset = PRESETS[channel];
    if (preset) {
      setCommissionPercent(preset.commission);
      setCollectionPercent(preset.collectionFee);
      setFixedFee(preset.fixedFee);
      setShippingFee(preset.shippingFee);
    }
  }, [channel]);

  const calculateFees = () => {
    // commission charge
    const comm = sellingPrice * (commissionPercent / 100);
    setCommissionAmount(comm);

    // collection charge
    const coll = sellingPrice * (collectionPercent / 100);
    setCollectionAmount(coll);

    // subtotal of marketplace fees
    const subtotal = comm + coll + fixedFee + shippingFee;
    setFeesSubtotal(subtotal);

    // 18% GST applies to marketplace service fees in India
    const gst = subtotal * 0.18;
    setGstAmount(gst);

    // total fees
    const finalFeesSum = subtotal + gst;
    setTotalMarketplaceFees(finalFeesSum);

    // Net Payout
    const payout = Math.max(0, sellingPrice - finalFeesSum);
    setNetPayout(payout);
  };

  useEffect(() => {
    calculateFees();
  }, [sellingPrice, commissionPercent, collectionPercent, fixedFee, shippingFee]);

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
            Marketplace Fee Calculator (INR)
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Deduct commissions, fixed closing fees, shipping, and the mandatory 18% GST to calculate net seller payouts in ₹.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs Column */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-5">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">Sales Channel</h2>

            {/* Presets */}
            <div>
              <label htmlFor="mkt-input-channel" className="block text-sm font-semibold text-slate-700 mb-1">
                Select Platform Preset
              </label>
              <select
                id="mkt-input-channel"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold"
              >
                {Object.entries(PRESETS).map(([key, data]) => (
                  <option key={key} value={key}>
                    {data.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Selling Price */}
            <div>
              <label htmlFor="mkt-input-price" className="block text-sm font-semibold text-slate-700 mb-1">
                Customer Selling Price (₹)
              </label>
              <input
                type="number"
                id="mkt-input-price"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
              />
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-3">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Tweak Fee Slabs</span>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="mkt-input-commission" className="block text-xxs font-bold text-slate-500 mb-0.5">Commission (%)</label>
                  <input
                    type="number"
                    id="mkt-input-commission"
                    value={commissionPercent}
                    step="0.1"
                    onChange={(e) => setCommissionPercent(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="mkt-input-collection" className="block text-xxs font-bold text-slate-500 mb-0.5">Collection (%)</label>
                  <input
                    type="number"
                    id="mkt-input-collection"
                    value={collectionPercent}
                    step="0.1"
                    onChange={(e) => setCollectionPercent(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="mkt-input-fixed" className="block text-xxs font-bold text-slate-500 mb-0.5">Fixed Fee (₹)</label>
                  <input
                    type="number"
                    id="mkt-input-fixed"
                    value={fixedFee}
                    onChange={(e) => setFixedFee(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="mkt-input-shipping" className="block text-xxs font-bold text-slate-500 mb-0.5">Shipping (₹)</label>
                  <input
                    type="number"
                    id="mkt-input-shipping"
                    value={shippingFee}
                    onChange={(e) => setShippingFee(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="md:col-span-2 space-y-6">
            {/* Total payout card */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Net Estimated Payout to Seller</span>
              <div className="mt-2">
                <span className="text-5xl font-black text-slate-950" id="mkt-output-payout">
                  ₹{Number(netPayout.toFixed(2)).toLocaleString('en-IN')}
                </span>
                <span className="text-sm font-semibold text-slate-500 ml-2">
                  ({((netPayout / (sellingPrice || 1)) * 100).toFixed(1)}% of price)
                </span>
              </div>

              {/* Deductions banner */}
              <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col sm:flex-row justify-between gap-4 text-xs font-semibold text-slate-500">
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Gross Sale</span>
                  <span className="text-sm font-black text-slate-800">₹{sellingPrice.toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Deductions (incl. tax)</span>
                  <span className="text-sm font-black text-rose-600" id="mkt-output-fees">
                    -₹{Number(totalMarketplaceFees.toFixed(2)).toLocaleString('en-IN')}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Platform Tax (18% GST)</span>
                  <span className="text-sm font-black text-slate-800">₹{Number(gstAmount.toFixed(2)).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Bill Details */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 font-display">Itemized Marketplace Fees</h3>
              
              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Referral Commission ({commissionPercent}%)</span>
                <span className="font-bold text-slate-900">₹{Number(commissionAmount.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Collection processing ({collectionPercent}%)</span>
                <span className="font-bold text-slate-900">₹{Number(collectionAmount.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Fixed Handling / Closing charge</span>
                <span className="font-bold text-slate-900">₹{fixedFee.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Logistics Shipping Charge</span>
                <span className="font-bold text-slate-900">₹{shippingFee.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Platform GST (18%)</span>
                <span className="font-bold text-slate-900">₹{Number(gstAmount.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>

              <div className="border-t border-slate-200 pt-4 flex justify-between items-center font-bold text-base">
                <span className="text-slate-900">Total Deductions</span>
                <span className="text-rose-600">₹{Number(totalMarketplaceFees.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
