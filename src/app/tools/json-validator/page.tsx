'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function JsonValidator() {
  const [inputText, setInputText] = useState('{\n  "name": "Calculix",\n  "version": 2.5,\n  "status": "active",\n  "errors": [\n    "missing quote",\n    "extra comma"\n  ]\n}');
  const [validationResult, setValidationResult] = useState<{
    valid: boolean;
    message: string;
    line?: number;
    column?: number;
  } | null>(null);

  const handleValidate = () => {
    if (!inputText.trim()) {
      setValidationResult(null);
      return;
    }

    try {
      JSON.parse(inputText);
      setValidationResult({
        valid: true,
        message: 'JSON is perfectly valid! No errors found.'
      });
    } catch (e: any) {
      const msg = e.message || 'Syntax error';
      // Standard JSON parse errors in browsers look like:
      // "Unexpected token } in JSON at position 126" or "Unexpected number in JSON at line 3 column 12"
      // Let's attempt to extract line/column numbers.
      let lineNum: number | undefined;
      let colNum: number | undefined;

      // Chrome/V8 position matches:
      const positionMatch = msg.match(/position\s+(\d+)/i);
      if (positionMatch) {
        const pos = parseInt(positionMatch[1], 10);
        const linesUpToPos = inputText.substring(0, pos).split('\n');
        lineNum = linesUpToPos.length;
        colNum = linesUpToPos[linesUpToPos.length - 1].length + 1;
      }

      // Firefox/Safari style matches (e.g., line 5 column 8):
      const lineColMatch = msg.match(/line\s+(\d+)\s+column\s+(\d+)/i);
      if (lineColMatch) {
        lineNum = parseInt(lineColMatch[1], 10);
        colNum = parseInt(lineColMatch[2], 10);
      }

      setValidationResult({
        valid: false,
        message: msg,
        line: lineNum,
        column: colNum
      });
    }
  };

  const loadCorruptSample = () => {
    setInputText('{\n  "name": "Calculix",\n  "version": 2.5,\n  "status": "active",\n  "errors": [\n    "missing quote",\n    "extra comma",\n  ]\n}');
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="json-validator-seo-heading">JSON Validator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Locate exact syntax errors, line position highlights, and validate JSON formatting structure on the fly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Input field block */}
          <div className="md:col-span-8 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-950">Source JSON</h2>
              <button
                onClick={loadCorruptSample}
                className="text-xs font-bold text-red-500 hover:underline"
              >
                Load Corrupt Sample
              </button>
            </div>

            <textarea
              id="json-validator-input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your JSON to validate here..."
              className="w-full h-80 p-4 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-mono leading-relaxed outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all duration-200 resize-none"
            />

            <button
              onClick={handleValidate}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm uppercase tracking-wider rounded-xl transition-all duration-200 text-center shadow-sm"
              id="json-validate-trigger"
            >
              Run Validation Diagnostics
            </button>
          </div>

          {/* Diagnostics and error feedback block */}
          <div className="md:col-span-4 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3 font-semibold">Diagnostic Report</h2>

            {validationResult === null ? (
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl text-center">
                <span className="text-xs text-slate-400 font-bold uppercase block mb-1">Status</span>
                <span className="text-sm font-semibold text-slate-500">Awaiting input JSON data</span>
              </div>
            ) : validationResult.valid ? (
              <div className="space-y-4">
                <div className="p-5 bg-emerald-50 border-l-4 border-emerald-600 rounded-xl shadow-inner text-center">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs text-emerald-600 font-bold uppercase tracking-wider block">Syntax Status</span>
                  <span className="text-sm font-black text-emerald-800 mt-1 block" id="json-validator-success-badge">PASSED VALIDATION</span>
                </div>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed text-center">
                  The payload matches perfect standard specifications. No raw syntax exceptions were triggered.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-5 bg-red-50 border-l-4 border-red-600 rounded-xl shadow-inner text-center">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <span className="text-xs text-red-500 font-bold uppercase tracking-wider block">Syntax Status</span>
                  <span className="text-sm font-black text-red-800 mt-1 block" id="json-validator-failed-badge">FAILED PARSE CHECK</span>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                  <div className="text-xs text-slate-400 font-bold uppercase">Exception Error log</div>
                  <p className="text-xs text-red-600 font-mono font-bold break-all leading-normal" id="json-validator-error-details">
                    {validationResult.message}
                  </p>
                </div>

                {validationResult.line !== undefined && (
                  <div className="grid grid-cols-2 gap-2 text-center text-xs">
                    <div className="p-2 bg-slate-50 rounded-lg border border-slate-200/50 font-semibold">
                      <span className="text-slate-400 block uppercase">Error Line</span>
                      <span className="text-slate-900 font-mono font-black text-sm" id="json-validator-error-line">{validationResult.line}</span>
                    </div>
                    <div className="p-2 bg-slate-50 rounded-lg border border-slate-200/50 font-semibold">
                      <span className="text-slate-400 block uppercase">Column</span>
                      <span className="text-slate-900 font-mono font-black text-sm" id="json-validator-error-column">{validationResult.column}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
