'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ContractGenerator() {
  const [providerName, setProviderName] = useState<string>('Apex Digital Solutions Private Limited');
  const [providerAddress, setProviderAddress] = useState<string>('Andheri East, Mumbai, MH');
  const [clientName, setClientName] = useState<string>('Kumar Enterprises');
  const [clientAddress, setClientAddress] = useState<string>('Indiranagar, Bengaluru, KA');
  const [effectiveDate, setEffectiveDate] = useState<string>('2026-06-01');
  const [governingState, setGoverningState] = useState<string>('Maharashtra');
  const [servicesSummary, setServicesSummary] = useState<string>(
    'Providing custom e-commerce software maintenance, hosting, API debugging, and cloud infrastructure setup services.'
  );
  const [paymentTerms, setPaymentTerms] = useState<string>(
    '50% advance on agreement signing, and 50% upon successful software delivery.'
  );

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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Contract Agreement Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Generate legally sound business contracts with dynamic signature blanks and regional jurisdiction options in INR (₹).
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Controls Form - Hidden during Print */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6 print:hidden">
            <h2 className="text-xl font-bold text-slate-950">Contract Parameters</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Party A (Service Provider)</label>
                <input
                  type="text"
                  id="contract-input-provider"
                  value={providerName}
                  onChange={(e) => setProviderName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                  placeholder="e.g. Apex Digital Solutions"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Party A Address</label>
                <input
                  type="text"
                  value={providerAddress}
                  onChange={(e) => setProviderAddress(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Party B (Client Name)</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                  placeholder="e.g. Kumar Enterprises"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Party B Address</label>
                <input
                  type="text"
                  value={clientAddress}
                  onChange={(e) => setClientAddress(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Effective Date</label>
                  <input
                    type="date"
                    value={effectiveDate}
                    onChange={(e) => setEffectiveDate(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Governing State Jurisdiction</label>
                  <input
                    type="text"
                    value={governingState}
                    onChange={(e) => setGoverningState(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Scope of Services</label>
                <textarea
                  value={servicesSummary}
                  onChange={(e) => setServicesSummary(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm h-24"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Payment Terms (INR ₹)</label>
                <textarea
                  value={paymentTerms}
                  onChange={(e) => setPaymentTerms(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm h-20"
                />
              </div>
            </div>
          </div>

          {/* Document Preview Sheet */}
          <div className="space-y-4">
            <div className="flex justify-between items-center print:hidden">
              <span className="text-xs font-black uppercase tracking-wider text-slate-400">Legal Agreement Preview</span>
              <button
                type="button"
                id="contract-button-print"
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print Agreement / Save PDF
              </button>
            </div>

            {/* Structured Legal Document Paper */}
            <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-2xl shadow-xl space-y-6 text-xs text-slate-800 leading-relaxed font-serif print:border-none print:shadow-none print:p-0">
              
              <div className="text-center space-y-1">
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-widest text-slate-950">SERVICES AGREEMENT</h3>
                <p className="text-[10px] text-slate-400 font-sans uppercase">Date of Execution: {effectiveDate}</p>
              </div>

              <p className="text-justify font-medium">
                This Services Agreement (hereinafter, the &quot;Agreement&quot;) is executed and made effective as of <span className="font-bold">{effectiveDate}</span>, by and between:
              </p>

              <div className="space-y-2">
                <p className="text-justify">
                  <span className="font-bold uppercase tracking-wider block text-slate-900">THE SERVICE PROVIDER:</span>
                  <span className="font-extrabold">{providerName}</span>, residing at/doing business at <span className="italic">{providerAddress}</span> (hereinafter referred to as the &quot;Provider&quot;).
                </p>
                <p className="text-justify">
                  <span className="font-bold uppercase tracking-wider block text-slate-900">THE CLIENT:</span>
                  <span className="font-extrabold">{clientName}</span>, residing at/doing business at <span className="italic">{clientAddress}</span> (hereinafter referred to as the &quot;Client&quot;).
                </p>
              </div>

              <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-1 pt-2 uppercase">1. SCOPE OF SERVICES</h4>
              <p className="text-justify">{servicesSummary}</p>

              <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-1 pt-2 uppercase">2. PAYMENT CONSIDERATION</h4>
              <p className="text-justify">{paymentTerms} All prices, estimates, and settlements stated under this operational agreement are denominated in Indian Rupees (₹).</p>

              <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-1 pt-2 uppercase">3. GOVERNING LAW & JURISDICTION</h4>
              <p className="text-justify">
                This Agreement shall be constructed, governed, and enforced under the applicable statutes and legislative provisions of the State of <span className="font-bold text-slate-900">{governingState}</span>, India.
              </p>

              {/* Signatures Panel */}
              <div className="grid grid-cols-2 gap-12 pt-16 font-sans">
                <div className="space-y-4">
                  <div className="border-t border-slate-400 pt-2 font-bold text-slate-700">Party A: For Provider</div>
                  <div className="text-[10px] text-slate-400 font-medium">Authorized Signatory</div>
                </div>
                <div className="space-y-4 text-right">
                  <div className="border-t border-slate-400 pt-2 font-bold text-slate-700">Party B: For Client</div>
                  <div className="text-[10px] text-slate-400 font-medium">Authorized Signatory</div>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
