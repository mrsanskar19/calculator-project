'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Base64Tool() {
  const [inputText, setInputText] = useState('Welcome to Calculix premium utilities!');
  const [outputText, setOutputText] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleConvert = () => {
    setErrorMessage(null);
    if (!inputText) {
      setOutputText('');
      return;
    }

    try {
      if (mode === 'encode') {
        // Handle unicode correctly using btoa + encodeURIComponent
        const encoded = btoa(
          encodeURIComponent(inputText).replace(/%([0-9A-F]{2})/g, (_, p1) =>
            String.fromCharCode(parseInt(p1, 16))
          )
        );
        setOutputText(encoded);
      } else {
        // Handle unicode decoding correctly
        const decoded = decodeURIComponent(
          atob(inputText.trim())
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
        setOutputText(decoded);
      }
    } catch (e: any) {
      setErrorMessage(
        mode === 'decode'
          ? 'Invalid Base64 syntax: Failed to decode the input string.'
          : 'Failed to encode the input string.'
      );
      setOutputText('');
    }
  };

  useEffect(() => {
    handleConvert();
  }, [inputText, mode]);

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const switchMode = (selectedMode: 'encode' | 'decode') => {
    setMode(selectedMode);
    // Swap inputs and outputs if available to make continuous developer workflows smooth
    if (outputText && !errorMessage) {
      setInputText(outputText);
    }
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="base64-seo-heading">Base64 Encoder / Decoder</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Fast, client-side, secure encoding and decoding for your API keys, text strings, and binary parameters.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Controls and Input block */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-950">Setup Configurations</h2>
              <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
                <button
                  onClick={() => switchMode('encode')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all duration-200 ${
                    mode === 'encode' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-800'
                  }`}
                  id="base64-encode-tab"
                >
                  Encode
                </button>
                <button
                  onClick={() => switchMode('decode')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all duration-200 ${
                    mode === 'decode' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-800'
                  }`}
                  id="base64-decode-tab"
                >
                  Decode
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="base64-input-field" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {mode === 'encode' ? 'Plain UTF-8 Text Input' : 'Base64 Encoded Input'}
              </label>
              <textarea
                id="base64-input-field"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={mode === 'encode' ? 'Type text here to encode...' : 'Paste Base64 code here to decode...'}
                className="w-full h-64 p-4 rounded-xl border border-slate-200 text-slate-800 text-sm font-mono leading-relaxed outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all duration-200 resize-none"
              />
            </div>
          </div>

          {/* Results Output Block */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-950">Conversion Output</h2>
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
                id="base64-copy-btn"
              >
                {copied ? 'Copied!' : 'Copy Result'}
              </button>
            </div>

            <textarea
              id="base64-output-field"
              value={outputText}
              readOnly
              placeholder="Output will load here..."
              className="w-full h-64 p-4 rounded-xl border border-slate-100 bg-slate-50 text-slate-800 text-sm font-mono leading-relaxed outline-none resize-none"
            />

            {/* Error Indicators */}
            {errorMessage && (
              <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-xs font-bold uppercase rounded-xl flex items-center gap-2">
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span id="base64-error-log">{errorMessage}</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
