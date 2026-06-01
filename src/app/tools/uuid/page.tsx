'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function UuidGenerator() {
  const [uuidCount, setUuidCount] = useState(5);
  const [uuidList, setUuidList] = useState<string[]>([]);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Generate standard V4 UUID using crypto.randomUUID or clean fallback
  const generateV4Uuid = (): string => {
    if (typeof window !== 'undefined' && window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    // Fallback V4 logic
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  };

  const handleGenerate = () => {
    const list: string[] = [];
    for (let i = 0; i < uuidCount; i++) {
      list.push(generateV4Uuid());
    }
    setUuidList(list);
  };

  useEffect(() => {
    handleGenerate();
  }, [uuidCount]);

  const copyAllUuids = () => {
    if (uuidList.length === 0) return;
    navigator.clipboard.writeText(uuidList.join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const copyIndividual = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="uuid-generator-seo-heading">UUID Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Generate bulk, RFC 4122 compliant Version 4 UUIDs instantly client-side for sandbox, mock, and production systems.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Settings Box */}
          <div className="md:col-span-1 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3 font-semibold">Config Parameters</h2>

            {/* Quantity Selector */}
            <div>
              <label htmlFor="uuid-count-input" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Quantity to Generate
              </label>
              <select
                id="uuid-count-input"
                value={uuidCount}
                onChange={(e) => setUuidCount(parseInt(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              >
                <option value={1}>1 UUID</option>
                <option value={5}>5 UUIDs</option>
                <option value={10}>10 UUIDs</option>
                <option value={20}>20 UUIDs</option>
                <option value={50}>50 UUIDs</option>
                <option value={100}>100 UUIDs</option>
              </select>
            </div>

            <button
              onClick={handleGenerate}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-200 shadow-sm"
              id="uuid-generate-btn"
            >
              Regenerate List
            </button>
          </div>

          {/* UUID Output lists */}
          <div className="md:col-span-2 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-3">
              <h2 className="text-xl font-bold text-slate-950">Active UUID List</h2>
              
              <button
                onClick={copyAllUuids}
                disabled={uuidList.length === 0}
                className={`w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  uuidList.length === 0
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                    : copiedAll
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 text-white hover:bg-slate-950'
                }`}
                id="uuid-copy-all-btn"
              >
                {copiedAll ? 'Bulk Copied!' : 'Copy All List'}
              </button>
            </div>

            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {uuidList.map((uuid, idx) => (
                <div
                  key={idx}
                  className="p-3 border border-slate-100 rounded-xl bg-slate-50 flex justify-between items-center gap-2 hover:bg-slate-100 transition-all duration-200"
                >
                  <span className="font-mono text-xs text-slate-800 font-bold leading-none select-all" id={`uuid-display-text-${idx}`}>
                    {uuid}
                  </span>
                  
                  <button
                    onClick={() => copyIndividual(uuid, idx)}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all duration-200 ${
                      copiedIndex === idx
                        ? 'bg-emerald-600 text-white'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                    id={`uuid-copy-individual-btn-${idx}`}
                  >
                    {copiedIndex === idx ? 'Copied' : 'Copy'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
