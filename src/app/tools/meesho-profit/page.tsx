'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function MeeshoProfitCalculator() {
  const [sellingPrice, setSellingPrice] = useState<number>(450); // Meesho prices are typically low
  const [cogs, setCogs] = useState<number>(180);
  const [forwardShipping, setForwardShipping] = useState<number>(55);
  const [adsExpense, setAdsExpense] = useState<number>(30); // Ads are crucial on Meesho
  const [gstPercent, setGstPercent] = useState<number>(12); // Product GST percentage

  // Return dynamics (Meesho has high return rates, sometimes split into RTO and Customer Return)
  const [customerReturnRate, setCustomerReturnRate] = useState<number>(15); // % customer returned
  const [rtoRate, setRtoRate] = useState<number>(10); // % returned to origin (unclaimed)
  const [reverseShippingFee, setReverseShippingFee] = useState<number>(120); // Penalty for customer return

  const [productGstPaid, setProductGstPaid] = useState<number>(0);
  const [forwardShippingGst, setForwardShippingGst] = useState<number>(0);
  const [returnLossBuffer, setReturnLossBuffer] = useState<number>(0);
  const [netProfit, setNetProfit] = useState<number>(0);
  const [netMargin, setNetMargin] = useState<number>(0);

  const calculateMeeshoProfit = () => {
    // 1. GST calculations on Selling Price (inclusive of GST on Meesho)
    // Inclusive GST formula: GST Amount = Price - (Price / (1 + GST% / 100))
    const gstPaid = sellingPrice - (sellingPrice / (1 + gstPercent / 100));
    setProductGstPaid(gstPaid);

    // Forward shipping GST (usually inclusive or 18% extra depending on tier, let's treat it as a pure outflow)
    const shipGst = forwardShipping * 0.18;
    setForwardShippingGst(shipGst);

    // 2. Return Loss Buffer calculation
    // RTO (Return to Origin) - Forward shipping is wasted, but no reverse shipping penalty is charged
    const rtoOutflow = (forwardShipping + forwardShippingGst) * (rtoRate / 100);

    // Customer Return - Forward shipping is wasted, and customer reverse logistics penalty (e.g. ₹120) is charged.
    // Plus, the item might be slightly damaged or repackaging is needed (e.g. 10% of COGS)
    const returnOverhead = forwardShipping + forwardShippingGst + reverseShippingFee + (cogs * 0.1);
    const customerReturnOutflow = returnOverhead * (customerReturnRate / 100);

    const totalReturnBuffer = rtoOutflow + customerReturnOutflow;
    setReturnLossBuffer(totalReturnBuffer);

    // 3. Profit Calculation
    // Payout from Meesho = Selling Price (inclusive) - Forward Shipping - return buffer
    // Profit = Payout - COGS - Ads - GST Paid to Gov
    const finalProfit = sellingPrice - forwardShipping - totalReturnBuffer - cogs - adsExpense - gstPaid;
    setNetProfit(finalProfit);

    const margin = sellingPrice > 0 ? (finalProfit / sellingPrice) * 100 : 0;
    setNetMargin(margin);
  };

  useEffect(() => {
    calculateMeeshoProfit();
  }, [sellingPrice, cogs, forwardShipping, adsExpense, gstPercent, customerReturnRate, rtoRate, reverseShippingFee]);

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
            Meesho Profit Calculator (INR)
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Deduct product GST splits, marketing ads, and account for the RTO/Customer returns shipping penalties at zero commission.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-5">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">Meesho Cost Slabs</h2>

            {/* Price & COGS */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="meesho-input-price" className="block text-xs font-semibold text-slate-700 mb-1">
                  Sale Price (₹)
                </label>
                <input
                  type="number"
                  id="meesho-input-price"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>

              <div>
                <label htmlFor="meesho-input-cogs" className="block text-xs font-semibold text-slate-700 mb-1">
                  COGS (₹)
                </label>
                <input
                  type="number"
                  id="meesho-input-cogs"
                  value={cogs}
                  onChange={(e) => setCogs(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>
            </div>

            {/* Shipping & Ads */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="meesho-input-shipping" className="block text-xxs font-bold text-slate-500 mb-0.5">Shipping (₹)</label>
                <input
                  type="number"
                  id="meesho-input-shipping"
                  value={forwardShipping}
                  onChange={(e) => setForwardShipping(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>

              <div>
                <label htmlFor="meesho-input-ads" className="block text-xxs font-bold text-slate-500 mb-0.5">Ads Budget (₹)</label>
                <input
                  type="number"
                  id="meesho-input-ads"
                  value={adsExpense}
                  onChange={(e) => setAdsExpense(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>
            </div>

            {/* GST Rate */}
            <div>
              <label htmlFor="meesho-input-gst" className="block text-sm font-semibold text-slate-700 mb-1">
                Inclusive GST Rate (%)
              </label>
              <select
                id="meesho-input-gst"
                value={gstPercent}
                onChange={(e) => setGstPercent(parseInt(e.target.value) || 0)}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold"
              >
                <option value="5">5% (Sarees/Apparel &lt; ₹1000)</option>
                <option value="12">12% (Apparel &gt; ₹1000 / Home)</option>
                <option value="18">18% (Electronics/Cosmetics)</option>
                <option value="0">0% (GST Exempt)</option>
              </select>
            </div>

            {/* Return Rates */}
            <div className="space-y-4 pt-3 border-t border-slate-100">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Logistics Return Risks</span>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="meesho-input-returns" className="block text-xs font-semibold text-slate-700">
                    Customer Return Rate
                  </label>
                  <span className="text-xs font-bold text-rose-600">{customerReturnRate}%</span>
                </div>
                <input
                  type="range"
                  id="meesho-input-returns"
                  min="0"
                  max="50"
                  value={customerReturnRate}
                  onChange={(e) => setCustomerReturnRate(parseInt(e.target.value) || 0)}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="meesho-input-rto" className="block text-xs font-semibold text-slate-700">
                    RTO (Unclaimed) Rate
                  </label>
                  <span className="text-xs font-bold text-amber-600">{rtoRate}%</span>
                </div>
                <input
                  type="range"
                  id="meesho-input-rto"
                  min="0"
                  max="50"
                  value={rtoRate}
                  onChange={(e) => setRtoRate(parseInt(e.target.value) || 0)}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div>
                <label htmlFor="meesho-input-reverse" className="block text-xxs font-bold text-slate-500 mb-0.5">
                  Customer Return Penalty (₹/pkg)
                </label>
                <input
                  type="number"
                  id="meesho-input-reverse"
                  value={reverseShippingFee}
                  onChange={(e) => setReverseShippingFee(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="md:col-span-2 space-y-6">
            {/* Total payout card */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Net Estimated Profit (Per Sale)</span>
              <div className="mt-2">
                <span className="text-5xl font-black text-slate-950" id="meesho-output-profit">
                  ₹{Number(netProfit.toFixed(2)).toLocaleString('en-IN')}
                </span>
                <span className={`text-lg font-bold ml-2 ${netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`} id="meesho-output-margin">
                  ({netMargin.toFixed(1)}% margin)
                </span>
              </div>

              {/* Deductions banner */}
              <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col sm:flex-row justify-between gap-4 text-xs font-semibold text-slate-500">
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Product Selling Price</span>
                  <span className="text-sm font-black text-slate-800">₹{sellingPrice.toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Return Loss Buffer</span>
                  <span className="text-sm font-black text-rose-600">
                    -₹{Number(returnLossBuffer.toFixed(2)).toLocaleString('en-IN')}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-400 font-bold uppercase text-[10px] tracking-wider">Product GST (Inclusive)</span>
                  <span className="text-sm font-black text-slate-800">₹{Number(productGstPaid.toFixed(2)).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Bill Details */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 font-display">Meesho Financial Deductions</h3>
              
              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Meesho Listing Commission</span>
                <span className="font-bold text-emerald-600">₹0 (Zero Commission)</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Forward Logistics Charge</span>
                <span className="font-bold text-slate-900">₹{forwardShipping.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">GST Paid to Government on Product ({gstPercent}%)</span>
                <span className="font-bold text-slate-900">₹{Number(productGstPaid.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Marketing / Ads Outflow buffer</span>
                <span className="font-bold text-slate-900">₹{adsExpense.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between items-center text-sm py-1 border-b border-slate-50">
                <span className="font-semibold text-slate-500">Return Loss Buffer (Customer returns + RTO risk)</span>
                <span className="font-bold text-rose-600">₹{Number(returnLossBuffer.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>

              <div className="border-t border-slate-200 pt-4 flex justify-between items-center font-bold text-base">
                <span className="text-slate-900">Net Estimated Profit After Slabs</span>
                <span className="text-blue-600">₹{Number(netProfit.toFixed(2)).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
