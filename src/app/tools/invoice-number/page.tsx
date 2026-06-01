'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function InvoiceNumberGenerator() {
  const [prefix, setPrefix] = useState<string>('INV');
  const [startSequence, setStartSequence] = useState<number>(1);
  const [paddingWidth, setPaddingWidth] = useState<number>(4);
  const [yearFormat, setYearFormat] = useState<string>('2026'); // None, 2026, FY26, 26
  const [clientCode, setClientCode] = useState<string>('GEN');
  const [separator, setSeparator] = useState<string>('-');

  const [generatedList, setGeneratedList] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    const list: string[] = [];
    for (let i = 0; i < 10; i++) {
      const currentSeq = startSequence + i;
      const paddedSeq = currentSeq.toString().padStart(paddingWidth, '0');
      
      const segments: string[] = [];
      if (prefix.trim()) segments.push(prefix.trim());
      if (yearFormat !== 'none') segments.push(yearFormat);
      if (clientCode.trim()) segments.push(clientCode.trim().toUpperCase());
      segments.push(paddedSeq);

      const invoiceNum = segments.join(separator);
      list.push(invoiceNum);
    }
    setGeneratedList(list);
  }, [prefix, startSequence, paddingWidth, yearFormat, clientCode, separator]);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Invoice Number Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Standardize your billing structure by generating clean, padded, chronological serial numbers for accounting.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Controls Panel */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-5">
            <h2 className="text-lg font-bold text-slate-950">Template Config</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Prefix</label>
                <input
                  type="text"
                  id="invoice-num-input-prefix"
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                  placeholder="e.g. INV"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Start Sequence</label>
                <input
                  type="number"
                  value={startSequence}
                  onChange={(e) => setStartSequence(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Padding Width (Digits)</label>
                <input
                  type="number"
                  value={paddingWidth}
                  onChange={(e) => setPaddingWidth(Math.min(10, Math.max(1, parseInt(e.target.value) || 1)))}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Year Format</label>
                <select
                  value={yearFormat}
                  onChange={(e) => setYearFormat(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-bold text-xs uppercase tracking-wider text-slate-700 bg-white"
                >
                  <option value="none">None</option>
                  <option value="2026">2026</option>
                  <option value="FY26">FY26</option>
                  <option value="26">26</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Client Code / Short Code</label>
                <input
                  type="text"
                  value={clientCode}
                  onChange={(e) => setClientCode(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                  placeholder="e.g. GEN"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Separator</label>
                <select
                  value={separator}
                  onChange={(e) => setSeparator(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-bold text-xs uppercase tracking-wider text-slate-700 bg-white"
                >
                  <option value="-">Hyphen (-)</option>
                  <option value="/">Slash (/)</option>
                  <option value=".">Dot (.)</option>
                  <option value="">None</option>
                </select>
              </div>
            </div>
          </div>

          {/* List Output */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">Next 10 Generated Numbers</h3>
            
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-lg">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500">
                    <th className="p-4">Serial</th>
                    <th className="p-4">Invoice Format Preview</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {generatedList.map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-all">
                      <td className="p-4 font-bold text-slate-400">#{idx + 1}</td>
                      <td className="p-4 font-extrabold text-slate-900 tracking-wider font-mono text-sm" id="invoice-num-output-preview">
                        {item}
                      </td>
                      <td className="p-4 text-right">
                        <button
                          type="button"
                          onClick={() => copyToClipboard(item, idx)}
                          className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all"
                        >
                          {copiedIndex === idx ? 'Copied ✓' : 'Copy'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
