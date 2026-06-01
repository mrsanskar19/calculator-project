'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function JsonFormatter() {
  const [inputText, setInputText] = useState('{"name":"Calculix","purpose":"premium tools","version":2.6,"status":"online","features":["formatter","validator","tester"]}');
  const [outputText, setOutputText] = useState('');
  const [indentSize, setIndentSize] = useState('2');
  const [errorLog, setErrorLog] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFormat = () => {
    setErrorLog(null);
    if (!inputText.trim()) {
      setOutputText('');
      return;
    }
    try {
      const parsed = JSON.parse(inputText);
      const space = indentSize === 'tab' ? '\t' : parseInt(indentSize);
      const formatted = JSON.stringify(parsed, null, space);
      setOutputText(formatted);
    } catch (e: any) {
      setErrorLog(e.message || 'Invalid JSON syntax');
    }
  };

  const handleMinify = () => {
    setErrorLog(null);
    if (!inputText.trim()) {
      setOutputText('');
      return;
    }
    try {
      const parsed = JSON.parse(inputText);
      const minified = JSON.stringify(parsed);
      setOutputText(minified);
    } catch (e: any) {
      setErrorLog(e.message || 'Invalid JSON syntax');
    }
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSample = () => {
    setInputText('{"id":1092,"item":"Premium Dev License","active":true,"pricing":{"original":4999,"discount":1200,"currency":"INR","symbol":"₹"},"tags":["development","calculix","api"]}');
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="json-formatter-seo-heading">JSON Formatter</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Beautify, indent, format, and minify JSON data payloads instantly inside the browser.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Input Panel */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-950">Raw JSON Input</h2>
              <button
                onClick={loadSample}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                Load Sample JSON
              </button>
            </div>

            <textarea
              id="json-input-field"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste raw, messy JSON here..."
              className="w-full h-80 p-4 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-mono leading-relaxed outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all duration-200 resize-none flex-1"
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 items-center">
              {/* Indent Config */}
              <div className="col-span-2 sm:col-span-2">
                <select
                  value={indentSize}
                  onChange={(e) => setIndentSize(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-700 bg-white font-semibold text-xs focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
                >
                  <option value="2">2 Spaces Indent</option>
                  <option value="4">4 Spaces Indent</option>
                  <option value="tab">Tab Indent</option>
                </select>
              </div>

              <button
                onClick={handleFormat}
                className="py-2.5 px-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-200 text-center"
                id="json-format-btn"
              >
                Beautify
              </button>

              <button
                onClick={handleMinify}
                className="py-2.5 px-3 bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-200 text-center"
                id="json-minify-btn"
              >
                Minify
              </button>
            </div>
          </div>

          {/* Output Panel */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-950">Formatted Output</h2>
              <button
                onClick={handleCopy}
                disabled={!outputText}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  !outputText
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                    : copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
                id="json-copy-btn"
              >
                {copied ? 'Copied!' : 'Copy Code'}
              </button>
            </div>

            <textarea
              id="json-output-field"
              value={outputText}
              readOnly
              placeholder="Your formatted JSON will display here..."
              className="w-full h-80 p-4 rounded-xl border border-slate-100 bg-slate-50 text-slate-800 text-sm font-mono leading-relaxed outline-none resize-none flex-1"
            />

            {/* Error logs */}
            {errorLog ? (
              <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-xs font-bold uppercase rounded-xl flex items-center gap-2">
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span id="json-error-message">{errorLog}</span>
              </div>
            ) : outputText ? (
              <div className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold uppercase rounded-xl flex items-center gap-2">
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Valid JSON Format - Success!</span>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
