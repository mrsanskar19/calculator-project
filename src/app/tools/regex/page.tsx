'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function RegexTester() {
  const [pattern, setPattern] = useState('[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}');
  const [flags, setFlags] = useState('g');
  const [testText, setTestText] = useState('Hello. Email me at developer@sanskarut.qzz.io or support@sanskarut.qzz.io for active sandbox tests!');
  const [matches, setMatches] = useState<string[]>([]);
  const [highlightedHtml, setHighlightedHtml] = useState('');
  const [regexError, setRegexError] = useState<string | null>(null);

  const testRegex = () => {
    setRegexError(null);
    setMatches([]);
    setHighlightedHtml(testText);

    if (!pattern) return;

    try {
      const reg = new RegExp(pattern, flags);
      
      // Perform simple match lists
      if (flags.includes('g')) {
        const found = testText.match(reg);
        if (found) {
          setMatches(found);
        }
      } else {
        const found = testText.match(reg);
        if (found && found[0]) {
          setMatches([found[0]]);
        }
      }

      // Generate highlighted HTML preview safely avoiding infinite loops
      // We escape HTML first to prevent injection inside the preview
      let escaped = testText
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      const markerReg = new RegExp(`(${pattern})`, flags);
      // Ensure we do not trigger zero-length match infinite loops
      if (markerReg.test('')) {
        setHighlightedHtml(escaped);
        return;
      }

      const highlighted = escaped.replace(markerReg, (match) => {
        return `<mark class="bg-blue-200 text-blue-900 px-1 py-0.5 rounded font-bold">${match}</mark>`;
      });

      setHighlightedHtml(highlighted);
    } catch (e: any) {
      setRegexError(e.message || 'Invalid Regular Expression syntax.');
    }
  };

  useEffect(() => {
    testRegex();
  }, [pattern, flags, testText]);

  const loadEmailSample = () => {
    setPattern('[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}');
    setFlags('g');
    setTestText('Contact support@sanskarut.qzz.io or admin@domain.co.in or billings@company.in.');
  };

  const loadNumberSample = () => {
    setPattern('\\d+');
    setFlags('g');
    setTestText('Items in cart: 12. Amount due: ₹4,999. Transaction reference code: 90284729.');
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="regex-tester-seo-heading">Regex Tester</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Test regular expressions, trace captures, analyze syntax errors, and visualize matched text structures on the fly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Config Column (Col-5) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-950">Regex Setup</h2>
              <div className="flex gap-2">
                <button
                  onClick={loadEmailSample}
                  className="text-[10px] font-bold uppercase tracking-wide text-blue-600 hover:underline"
                >
                  Emails
                </button>
                <button
                  onClick={loadNumberSample}
                  className="text-[10px] font-bold uppercase tracking-wide text-slate-500 hover:underline"
                >
                  Numbers
                </button>
              </div>
            </div>

            {/* Pattern Input */}
            <div>
              <label htmlFor="regex-input-pattern" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Pattern String
              </label>
              <div className="flex rounded-xl overflow-hidden border border-slate-200 focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-50 transition-all duration-200">
                <span className="bg-slate-50 px-3 py-3 text-slate-400 font-mono text-sm border-r border-slate-200 select-none">/</span>
                <input
                  id="regex-input-pattern"
                  type="text"
                  value={pattern}
                  onChange={(e) => setPattern(e.target.value)}
                  placeholder="[a-z]+"
                  className="flex-1 px-3 py-3 text-slate-900 bg-white font-mono text-sm outline-none"
                />
                <span className="bg-slate-50 px-3 py-3 text-slate-400 font-mono text-sm border-l border-slate-200 select-none">/</span>
                <input
                  type="text"
                  value={flags}
                  onChange={(e) => setFlags(e.target.value)}
                  placeholder="g"
                  className="w-12 text-center py-3 text-slate-900 bg-white font-mono text-sm border-none outline-none font-bold"
                  title="Regex flags (g, i, m)"
                  id="regex-flags-input"
                />
              </div>
            </div>

            {/* Diagnostics Stats */}
            <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-xl space-y-3">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">Summary Report</span>
              <div className="grid grid-cols-2 gap-2 text-center text-xs">
                <div className="bg-white p-2 rounded border border-slate-100 font-semibold">
                  <span className="text-slate-400 block uppercase">Status</span>
                  <span
                    className={`font-black uppercase text-xs ${
                      regexError ? 'text-red-500' : 'text-emerald-600'
                    }`}
                    id="regex-status-badge"
                  >
                    {regexError ? 'Syntax Error' : 'Valid'}
                  </span>
                </div>
                <div className="bg-white p-2 rounded border border-slate-100 font-semibold">
                  <span className="text-slate-400 block uppercase">Total Matches</span>
                  <span className="text-slate-900 font-mono font-black text-sm" id="regex-match-count">{matches.length}</span>
                </div>
              </div>
            </div>

            {/* Error notifications */}
            {regexError && (
              <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-xs font-bold uppercase rounded-xl flex items-center gap-2">
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span id="regex-error-text">{regexError}</span>
              </div>
            )}
          </div>

          {/* Test Text and Visualizer Column (Col-7) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Test Text Sandbox</h2>

            <div className="space-y-4">
              {/* Input Text Box */}
              <div>
                <label htmlFor="regex-test-text" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Sample Text
                </label>
                <textarea
                  id="regex-test-text"
                  value={testText}
                  onChange={(e) => setTestText(e.target.value)}
                  placeholder="Enter sample test texts here..."
                  className="w-full h-36 p-4 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-mono leading-relaxed outline-none focus:border-blue-600 transition-all duration-200"
                />
              </div>

              {/* Visualized matched highlight container */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Live Visualized Match Preview
                </label>
                <div
                  className="w-full min-h-32 p-4 rounded-xl border border-slate-100 bg-slate-50 text-slate-800 text-sm font-mono leading-relaxed whitespace-pre-wrap break-all"
                  dangerouslySetInnerHTML={{ __html: highlightedHtml }}
                  id="regex-html-preview"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
