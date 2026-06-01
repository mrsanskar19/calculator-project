'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface LineItem {
  id: string;
  name: string;
  hours: number;
  rate: number;
}

export default function ProjectQuoteCalculator() {
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: '1', name: 'UI/UX Wireframing & Design', hours: 20, rate: 1200 },
    { id: '2', name: 'Front-End Development', hours: 40, rate: 1500 },
    { id: '3', name: 'Back-End API Integration', hours: 30, rate: 1800 },
  ]);

  const [newItemName, setNewItemName] = useState<string>('');
  const [newItemHours, setNewItemHours] = useState<number>(10);
  const [newItemRate, setNewItemRate] = useState<number>(1000);

  const [materialOverhead, setMaterialOverhead] = useState<number>(15000); // Templates, servers, etc.
  const [markupPercent, setMarkupPercent] = useState<number>(20);
  const [gstPercent, setGstPercent] = useState<number>(18);

  const [laborCost, setLaborCost] = useState<number>(0);
  const [subtotal, setSubtotal] = useState<number>(0);
  const [markupCost, setMarkupCost] = useState<number>(0);
  const [gstAmount, setGstAmount] = useState<number>(0);
  const [totalQuote, setTotalQuote] = useState<number>(0);

  useEffect(() => {
    const labor = lineItems.reduce((sum, item) => sum + (item.hours * item.rate), 0);
    const sub = labor + materialOverhead;
    const markup = sub * (markupPercent / 100);
    const withMarkup = sub + markup;
    const gst = withMarkup * (gstPercent / 100);
    const total = withMarkup + gst;

    setLaborCost(labor);
    setSubtotal(sub);
    setMarkupCost(markup);
    setGstAmount(gst);
    setTotalQuote(total);
  }, [lineItems, materialOverhead, markupPercent, gstPercent]);

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const newItem: LineItem = {
      id: Date.now().toString(),
      name: newItemName,
      hours: newItemHours,
      rate: newItemRate,
    };
    setLineItems([...lineItems, newItem]);
    setNewItemName('');
    setNewItemHours(10);
    setNewItemRate(1000);
  };

  const deleteItem = (id: string) => {
    setLineItems(lineItems.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Project Quote Builder</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Draft precise freelance or client project quotes with custom line items, markups, and GST values in INR (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Quote Details & Scope Builder */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Scope Items List */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-4">
              <h2 className="text-lg font-bold text-slate-950">Scope of Work Line Items</h2>
              
              {lineItems.length === 0 ? (
                <p className="text-sm text-slate-400 font-medium">No scope items added yet. Use the form below to add work parameters.</p>
              ) : (
                <div className="space-y-3">
                  {lineItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div>
                        <div className="font-bold text-sm text-slate-800">{item.name}</div>
                        <div className="text-xs text-slate-400 font-medium">
                          {item.hours} hours @ ₹{item.rate}/hr
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-extrabold text-sm text-slate-900">₹{(item.hours * item.rate).toLocaleString('en-IN')}</span>
                        <button
                          type="button"
                          onClick={() => deleteItem(item.id)}
                          className="text-rose-500 hover:text-rose-700 transition-all font-bold text-xs"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add New Line Item Form */}
              <form onSubmit={addItem} className="border-t border-slate-100 pt-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Scope Title</label>
                  <input
                    type="text"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="e.g. API Development"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Hours</label>
                  <input
                    type="number"
                    id="project-quote-input-hours"
                    value={newItemHours}
                    onChange={(e) => setNewItemHours(Math.max(1, parseInt(e.target.value) || 0))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Rate (₹/hr)</label>
                  <input
                    type="number"
                    id="project-quote-input-rate"
                    value={newItemRate}
                    onChange={(e) => setNewItemRate(Math.max(1, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-xs font-medium"
                  />
                </div>
                <div className="md:col-span-4 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-md cursor-pointer"
                  >
                    + Add Scope Item
                  </button>
                </div>
              </form>
            </div>

            {/* Additional Project Settings */}
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-4">
              <h3 className="text-sm font-bold text-slate-950 uppercase tracking-wider">Third-Party & Profit Overlays</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Material Overhead (₹)</label>
                  <input
                    type="number"
                    value={materialOverhead}
                    onChange={(e) => setMaterialOverhead(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Profit Markup (%)</label>
                  <input
                    type="number"
                    value={markupPercent}
                    onChange={(e) => setMarkupPercent(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">GST/Tax (%)</label>
                  <input
                    type="number"
                    value={gstPercent}
                    onChange={(e) => setGstPercent(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm font-medium"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Results Side */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-lg text-slate-900">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Total Final Quote</span>
              <div className="text-3xl font-black text-blue-600 mt-2" id="project-quote-output-total">
                ₹{Math.round(totalQuote).toLocaleString('en-IN')}
              </div>

              {/* Detailed Breakdown */}
              <div className="border-t border-slate-100 pt-4 mt-6 space-y-3 font-medium text-xs text-slate-700">
                <div className="flex justify-between">
                  <span>Scope Labor Cost:</span>
                  <span className="font-bold text-slate-900">₹{laborCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Material Overhead:</span>
                  <span className="font-bold text-slate-900">₹{materialOverhead.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-slate-900">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-emerald-600">
                  <span>Profit Markup ({markupPercent}%):</span>
                  <span className="font-bold">+ ₹{Math.round(markupCost).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-rose-500">
                  <span>GST/Tax ({gstPercent}%):</span>
                  <span className="font-bold">+ ₹{Math.round(gstAmount).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
