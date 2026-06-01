'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface ScopeItem {
  id: string;
  name: string;
  desc: string;
  price: number;
}

export default function ProposalGenerator() {
  const [providerName, setProviderName] = useState<string>('Apex Digital Solutions');
  const [providerEmail, setProviderEmail] = useState<string>('hello@apexdigital.in');
  const [clientName, setClientName] = useState<string>('Ramesh Kumar');
  const [clientCompany, setClientCompany] = useState<string>('Kumar Enterprises');
  const [clientEmail, setClientEmail] = useState<string>('ramesh@kumarent.com');
  const [proposalTitle, setProposalTitle] = useState<string>('Custom E-Commerce Portal Development');
  const [timeline, setTimeline] = useState<string>('6 Weeks');
  const [validUntil, setValidUntil] = useState<string>('2026-07-01');

  const [scopeItems, setScopeItems] = useState<ScopeItem[]>([
    { id: '1', name: 'Discovery & Wireframing', desc: 'User persona analysis, interactive UX wireframes', price: 25000 },
    { id: '2', name: 'UI Design & Prototyping', desc: 'High-fidelity layouts and clickable interactive prototypes', price: 45000 },
    { id: '3', name: 'Front-End Development', desc: 'Building responsive Next.js web application pages', price: 85000 },
    { id: '4', name: 'Payment Gateway Integration', desc: 'Integrating Razorpay / UPI checkouts', price: 15000 },
  ]);

  const [newItemName, setNewItemName] = useState<string>('');
  const [newItemDesc, setNewItemDesc] = useState<string>('');
  const [newItemPrice, setNewItemPrice] = useState<number>(10000);

  const [totalCost, setTotalCost] = useState<number>(0);

  useEffect(() => {
    const cost = scopeItems.reduce((sum, item) => sum + item.price, 0);
    setTotalCost(cost);
  }, [scopeItems]);

  const addScopeItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const newItem: ScopeItem = {
      id: Date.now().toString(),
      name: newItemName,
      desc: newItemDesc,
      price: newItemPrice,
    };
    setScopeItems([...scopeItems, newItem]);
    setNewItemName('');
    setNewItemDesc('');
    setNewItemPrice(10000);
  };

  const deleteScopeItem = (id: string) => {
    setScopeItems(scopeItems.filter((item) => item.id !== id));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in print:bg-white print:text-black">
      {/* Header Banner - Hidden during Print */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden print:hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Professional Proposal Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Draft, customize, and print pixel-perfect freelance or enterprise project proposals in INR (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Controls Form - Hidden during Print */}
          <div className="space-y-6 print:hidden">
            <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-4">
              <h2 className="text-xl font-bold text-slate-950">1. Proposal Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Provider Name</label>
                  <input
                    type="text"
                    value={providerName}
                    onChange={(e) => setProviderName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Provider Email</label>
                  <input
                    type="email"
                    value={providerEmail}
                    onChange={(e) => setProviderEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Client Name</label>
                  <input
                    type="text"
                    id="proposal-input-client"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Client Company</label>
                  <input
                    type="text"
                    value={clientCompany}
                    onChange={(e) => setClientCompany(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Proposal Title</label>
                  <input
                    type="text"
                    value={proposalTitle}
                    onChange={(e) => setProposalTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Timeline</label>
                  <input
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Valid Until</label>
                  <input
                    type="date"
                    value={validUntil}
                    onChange={(e) => setValidUntil(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Scope Builder */}
            <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-4">
              <h2 className="text-xl font-bold text-slate-950">2. Scope Items & Costs</h2>
              
              <form onSubmit={addScopeItem} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Item Title</label>
                  <input
                    type="text"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="e.g. Database Setup"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                  <textarea
                    value={newItemDesc}
                    onChange={(e) => setNewItemDesc(e.target.value)}
                    placeholder="Brief description of the deliverable..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium h-16"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Cost (₹)</label>
                  <input
                    type="number"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all"
                >
                  + Add Scope Item
                </button>
              </form>
            </div>
          </div>

          {/* Printable Proposal Preview */}
          <div className="space-y-4">
            <div className="flex justify-between items-center print:hidden">
              <span className="text-xs font-black uppercase tracking-wider text-slate-400">Live Preview</span>
              <button
                type="button"
                id="proposal-button-print"
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print Proposal / Save PDF
              </button>
            </div>

            {/* Proposal Document sheet */}
            <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-2xl shadow-xl space-y-8 print:border-none print:shadow-none print:p-0">
              {/* Proposal Header */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-6 print:border-slate-300">
                <div>
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block">Project Proposal</span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">{proposalTitle}</h3>
                </div>
                <div className="text-right">
                  <div className="font-extrabold text-sm text-slate-900">{providerName}</div>
                  <div className="text-xs text-slate-400 font-medium">{providerEmail}</div>
                </div>
              </div>

              {/* Stakeholders Info */}
              <div className="grid grid-cols-2 gap-6 text-xs text-slate-600">
                <div>
                  <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">Prepared For</span>
                  <div className="font-bold text-slate-800 text-sm">{clientName}</div>
                  <div>{clientCompany}</div>
                  <div>{clientEmail}</div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">Proposal Metrics</span>
                  <div><span className="font-bold text-slate-800">Timeline:</span> {timeline}</div>
                  <div><span className="font-bold text-slate-800">Valid Until:</span> {validUntil}</div>
                </div>
              </div>

              {/* Core Scope table */}
              <div className="space-y-4">
                <span className="font-bold text-xs text-slate-400 uppercase tracking-wider block">Deliverable Breakdown</span>
                
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 font-bold text-slate-400">
                      <th className="py-2">Item & Description</th>
                      <th className="py-2 text-right">Cost (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scopeItems.map((item) => (
                      <tr key={item.id} className="border-b border-slate-100">
                        <td className="py-3">
                          <div className="font-bold text-slate-800">{item.name}</div>
                          <div className="text-[11px] text-slate-500 font-medium">{item.desc}</div>
                        </td>
                        <td className="py-3 text-right font-bold text-slate-950 align-top">
                          ₹{item.price.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Total Quote & Sign-Off */}
              <div className="flex justify-between items-baseline pt-4 border-t border-slate-200">
                <span className="text-sm font-bold text-slate-800">Total Project Investment:</span>
                <span className="text-2xl font-black text-blue-600">₹{totalCost.toLocaleString('en-IN')}</span>
              </div>

              {/* Footer */}
              <div className="pt-8 border-t border-slate-100 text-[10px] text-slate-400 leading-relaxed font-medium print:mt-16">
                This proposal is dynamic and valid only until {validUntil}. All financial valuations are stated in Indian Rupees (₹).
              </div>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
