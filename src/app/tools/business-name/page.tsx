'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function BusinessNameGenerator() {
  const [keyword, setKeyword] = useState('Tech');
  const [tone, setTone] = useState<'professional' | 'modern' | 'bold' | 'quirky'>('modern');
  const [generatedNames, setGeneratedNames] = useState<string[]>([]);
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const generateNames = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    const base = keyword.trim().replace(/\s+/g, '');

    const prefixes = {
      professional: ['Global', 'Nexus', 'Vertex', 'Synergy', 'Apex', 'Core', 'Vanguard'],
      modern: ['Up', 'Nova', 'Loom', 'Flow', 'Scribe', 'Sync', 'Zeta'],
      bold: ['Alpha', 'Hyper', 'Sonic', 'Titan', 'Force', 'Strike', 'Blaze'],
      quirky: ['Wobble', 'Plum', 'Giggle', 'Noodle', 'Fizzy', 'Buzz', 'Pixel'],
    };

    const suffixes = {
      professional: ['Corp', 'Solutions', 'Holdings', 'Group', 'Consulting', 'Partners', 'Systems'],
      modern: ['io', 'ly', 'ify', 'hub', 'lab', 'space', 'stack'],
      bold: ['X', 'Grid', 'Vibe', 'Core', 'Forge', 'Vault', 'Pulse'],
      quirky: ['zilla', 'bee', 'loop', 'pop', 'zoo', 'io', 'nest'],
    };

    const pool: string[] = [];

    // Mix prefixes
    prefixes[tone].forEach((p) => {
      pool.push(`${p}${base}`);
    });

    // Mix suffixes
    suffixes[tone].forEach((s) => {
      pool.push(`${base}${s}`);
    });

    // Shuffle and pick 12
    const shuffled = pool.sort(() => 0.5 - Math.random()).slice(0, 12);
    setGeneratedNames(shuffled);
  };

  const copyToClipboard = (name: string) => {
    navigator.clipboard.writeText(name).then(() => {
      setCopiedName(name);
      setTimeout(() => setCopiedName(null), 1500);
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-400 hover:underline mb-4" id="bizname-back-to-home">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="business-name-generator-title">Business Name Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Brainstorm premium creative brand names with custom tones and industry keywords under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Controls */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg md:col-span-1">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Details</h2>
            
            <form onSubmit={generateNames} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Seed Keyword</label>
                <input
                  type="text"
                  id="biz-input-keyword"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. Cloud"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Brand Tone</label>
                <select
                  id="biz-select-tone"
                  value={tone}
                  onChange={(e: any) => setTone(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 bg-white"
                >
                  <option value="professional">Professional</option>
                  <option value="modern">Modern / Clean</option>
                  <option value="bold">Bold & Strong</option>
                  <option value="quirky">Quirky & Fun</option>
                </select>
              </div>

              <button
                type="submit"
                id="biz-submit-btn"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-colors duration-200 mt-4 cursor-pointer text-sm"
              >
                Generate Brand Names
              </button>
            </form>
          </div>

          {/* Names List */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg md:col-span-2 min-h-[350px]">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Generated Names</h2>
            {generatedNames.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                <svg className="w-12 h-12 mb-4 opacity-40 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p className="font-bold text-slate-700">Awaiting Generation</p>
                <p className="text-sm text-slate-500 font-medium">Input your seed keyword and click generate above.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {generatedNames.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => copyToClipboard(name)}
                    className="p-4 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 text-slate-950 font-bold rounded-xl text-left transition-all duration-150 relative group flex justify-between items-center cursor-pointer"
                  >
                    <span>{name}</span>
                    <span className="text-xs text-blue-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      {copiedName === name ? 'Copied!' : 'Copy'}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
