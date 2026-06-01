'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function InvoiceGenerator() {
  const [invoiceId, setInvoiceId] = useState('INV-2026-001');
  const [invoiceDate, setInvoiceDate] = useState('2026-06-01');
  const [senderName, setSenderName] = useState('Sanskarut Tech Agency');
  const [senderEmail, setSenderEmail] = useState('support@sanskarut.qzz.io');
  const [clientName, setClientName] = useState('Client Solutions Ltd');
  const [clientEmail, setClientEmail] = useState('billing@clientsolutions.com');

  const [items, setItems] = useState<{ id: number; desc: string; qty: number; price: number }[]>([
    { id: 1, desc: 'Web Application Development', qty: 1, price: 85000 },
    { id: 2, desc: 'SEO Search Optimization Setup', qty: 1, price: 25000 },
  ]);

  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemQty, setNewItemQty] = useState('1');
  const [newItemPrice, setNewItemPrice] = useState('10000');

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemDesc.trim()) return;

    setItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        desc: newItemDesc,
        qty: parseInt(newItemQty) || 1,
        price: parseFloat(newItemPrice) || 0,
      },
    ]);

    setNewItemDesc('');
    setNewItemQty('1');
    setNewItemPrice('10000');
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const taxRate = 18; // default GST percentage
  const taxAmount = subtotal * (taxRate / 100);
  const grandTotal = subtotal + taxAmount;

  const triggerPrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in print:bg-white print:text-black">
      {/* Header Banner - hidden on print */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden print:hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Invoice Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Fill in the billing sheets below to generate fully calculated commercial invoices and print to PDF under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Form Side - hidden on print */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg lg:col-span-1 print:hidden space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Billing Settings</h2>

            <div className="space-y-4 text-xs font-bold uppercase tracking-wider">
              <div>
                <label className="block text-slate-700 mb-1.5">Invoice ID</label>
                <input
                  type="text"
                  value={invoiceId}
                  onChange={(e) => setInvoiceId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-800 font-semibold"
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1.5">Invoice Date</label>
                <input
                  type="date"
                  value={invoiceDate}
                  onChange={(e) => setInvoiceDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-800 font-semibold"
                />
              </div>
              <div className="border-t border-slate-100 pt-4">
                <label className="block text-slate-700 mb-1.5">From Name</label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-800 font-semibold"
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1.5">From Email</label>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-800 font-semibold"
                />
              </div>
              <div className="border-t border-slate-100 pt-4">
                <label className="block text-slate-700 mb-1.5">To Client Name</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-800 font-semibold"
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1.5">Client Email</label>
                <input
                  type="email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-800 font-semibold"
                />
              </div>
            </div>

            {/* Add Item form */}
            <form onSubmit={addItem} className="border-t border-slate-100 pt-4 space-y-3 font-bold uppercase tracking-wider text-xs">
              <h3 className="text-sm font-bold text-slate-950 mb-1 font-sans">Add Invoice Item</h3>
              <div>
                <label className="block text-slate-700 mb-1">Item Description</label>
                <input
                  type="text"
                  value={newItemDesc}
                  onChange={(e) => setNewItemDesc(e.target.value)}
                  placeholder="e.g. Design Consulting"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-blue-600 text-slate-800 font-semibold"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-700 mb-1">Qty</label>
                  <input
                    type="number"
                    value={newItemQty}
                    onChange={(e) => setNewItemQty(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-blue-600 text-slate-800 font-semibold"
                    min="1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg outline-none focus:border-blue-600 text-slate-800 font-semibold"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg cursor-pointer transition-colors"
              >
                Add Item
              </button>
            </form>
          </div>

          {/* Invoice Display Page - matches printing layout */}
          <div className="bg-white border border-slate-100 p-8 sm:p-12 rounded-2xl shadow-xl lg:col-span-2 flex flex-col justify-between print:border-none print:shadow-none min-h-[600px]">
            <div>
              {/* Top Meta info */}
              <div className="flex justify-between items-start gap-4 border-b border-slate-100 pb-8">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="h-7 w-7 rounded bg-blue-600 text-white flex items-center justify-center font-black text-sm shadow-md">
                      C
                    </span>
                    <span className="font-black text-lg tracking-tight text-slate-950">
                      CALCUL<span className="text-blue-600 font-light">IX</span>
                    </span>
                  </div>
                  <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Commercial Invoice</div>
                </div>
                <div className="text-right text-xs text-slate-500 font-medium">
                  <div><strong>Invoice ID:</strong> {invoiceId}</div>
                  <div><strong>Date:</strong> {invoiceDate}</div>
                </div>
              </div>

              {/* Addresses */}
              <div className="grid grid-cols-2 gap-8 py-8 border-b border-slate-100 text-xs">
                <div>
                  <span className="font-bold text-slate-400 uppercase tracking-widest block mb-2">Issued By</span>
                  <div className="text-slate-900 font-extrabold text-sm">{senderName}</div>
                  <div className="text-slate-500 font-semibold mt-1">{senderEmail}</div>
                </div>
                <div>
                  <span className="font-bold text-slate-400 uppercase tracking-widest block mb-2">Issued To</span>
                  <div className="text-slate-900 font-extrabold text-sm">{clientName}</div>
                  <div className="text-slate-500 font-semibold mt-1">{clientEmail}</div>
                </div>
              </div>

              {/* Items Table */}
              <div className="py-8 overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[400px]">
                  <thead>
                    <tr className="text-slate-400 font-bold uppercase tracking-widest border-b border-slate-100 pb-2">
                      <th className="pb-2">Description</th>
                      <th className="pb-2 text-center">Qty</th>
                      <th className="pb-2 text-right">Unit Price</th>
                      <th className="pb-2 text-right">Total Price</th>
                      <th className="pb-2 text-center print:hidden">Remove</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td className="py-4 font-bold text-slate-900">{item.desc}</td>
                        <td className="py-4 text-center font-mono">{item.qty}</td>
                        <td className="py-4 text-right font-mono">₹{item.price.toLocaleString()}</td>
                        <td className="py-4 text-right font-mono font-bold text-slate-950">₹{(item.qty * item.price).toLocaleString()}</td>
                        <td className="py-4 text-center print:hidden">
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-red-500 hover:text-red-700 font-bold cursor-pointer"
                          >
                            &times;
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Invoicing aggregates */}
            <div className="border-t border-slate-100 pt-8 mt-8 flex justify-between items-end gap-4 text-xs font-semibold">
              <div className="print:hidden">
                <button
                  onClick={triggerPrint}
                  className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md cursor-pointer flex items-center gap-1.5 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Print / Save to PDF
                </button>
              </div>
              <div className="text-right space-y-1.5 w-64 ml-auto text-slate-500">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-slate-900">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST ({taxRate}%):</span>
                  <span className="font-bold text-slate-900">₹{taxAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 text-sm">
                  <span className="font-extrabold text-slate-900">Total Price:</span>
                  <span className="font-black text-blue-600 text-lg">₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
