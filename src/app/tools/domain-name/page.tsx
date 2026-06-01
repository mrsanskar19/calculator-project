'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function DomainNameGenerator() {
  const [keyword, setKeyword] = useState('Idea');
  const [generatedDomains, setGeneratedDomains] = useState<{ domain: string; tld: string; available: boolean }[]>([]);
  const [copiedDomain, setCopiedDomain] = useState<string | null>(null);

  const tlds = ['.com', '.net', '.org', '.io', '.co', '.tech', '.app'];

  const generateDomains = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    const base = keyword.trim().toLowerCase().replace(/\s+/g, '');
    const pool = [
      { prefix: 'get', suffix: '' },
      { prefix: 'try', suffix: '' },
      { prefix: 'the', suffix: '' },
      { prefix: '', suffix: 'hq' },
      { prefix: '', suffix: 'hub' },
      { prefix: '', suffix: 'app' },
      { prefix: '', suffix: 'lab' },
      { prefix: 'my', suffix: '' },
      { prefix: 'go', suffix: '' },
      { prefix: '', suffix: 'solutions' },
    ];

    const results: { domain: string; tld: string; available: boolean }[] = [];

    pool.forEach((item) => {
      const name = `${item.prefix}${base}${item.suffix}`;
      const randomTld = tlds[Math.floor(Math.random() * tlds.length)];
      
      // Simulating a realistic randomized domain availability checklist
      const hash = name.length + randomTld.length + name.charCodeAt(0);
      const available = hash % 3 !== 0;

      results.push({
        domain: `${name}${randomTld}`,
        tld: randomTld,
        available: available
      });
    });

    setGeneratedDomains(results.slice(0, 10));
  };

  const copyToClipboard = (domain: string) => {
    navigator.clipboard.writeText(domain).then(() => {
      setCopiedDomain(domain);
      setTimeout(() => setCopiedDomain(null), 1500);
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-400 hover:underline mb-4">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="domain-name-generator-title">Domain Name Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Simulate and brainstorm dynamic domain name recommendations matching extensions under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Controls */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg md:col-span-1">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Details</h2>
            
            <form onSubmit={generateDomains} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Seed Keyword</label>
                <input
                  type="text"
                  id="dom-input-keyword"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. Taken"
                  required
                />
              </div>

              <button
                type="submit"
                id="dom-submit-btn"
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer text-sm"
              >
                Generate Domains
              </button>
            </form>
          </div>

          {/* List */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg md:col-span-2 min-h-[350px]">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Generated Domains</h2>
            {generatedDomains.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                <svg className="w-12 h-12 mb-4 opacity-40 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <p className="font-bold text-slate-700">Awaiting Generation</p>
                <p className="text-sm text-slate-500 font-medium">Input your domain keyword and click generate above.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {generatedDomains.map((item) => (
                  <div
                    key={item.domain}
                    className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center font-semibold text-xs sm:text-sm"
                  >
                    <span className="font-mono text-slate-900">{item.domain}</span>
                    <div className="flex items-center gap-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        item.available ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'
                      }`}>
                        {item.available ? 'Available' : 'Taken'}
                      </span>
                      <button
                        onClick={() => copyToClipboard(item.domain)}
                        className="text-blue-600 hover:text-blue-800 font-bold transition-colors cursor-pointer"
                      >
                        {copiedDomain === item.domain ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
