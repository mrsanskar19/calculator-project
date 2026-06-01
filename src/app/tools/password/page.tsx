'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PasswordGenerator() {
  const [length, setLength] = useState(14);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);

  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState('');
  const [strengthColor, setStrengthColor] = useState('');
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let charset = '';
    if (includeUpper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeLower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (includeNumbers) charset += '0123456789';
    if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (charset === '') {
      setPassword('Select at least one character type.');
      setStrength('');
      return;
    }

    let generated = '';
    const array = new Uint32Array(length);
    if (typeof window !== 'undefined' && window.crypto) {
      window.crypto.getRandomValues(array);
      for (let i = 0; i < length; i++) {
        generated += charset[array[i] % charset.length];
      }
    } else {
      // Fallback
      for (let i = 0; i < length; i++) {
        generated += charset.charAt(Math.floor(Math.random() * charset.length));
      }
    }

    setPassword(generated);
  };

  useEffect(() => {
    generatePassword();
  }, [length, includeUpper, includeLower, includeNumbers, includeSymbols]);

  // Evaluate Password Strength
  useEffect(() => {
    if (!password || password.startsWith('Select')) {
      setStrength('');
      setStrengthColor('');
      return;
    }

    let score = 0;
    if (password.length >= 10) score += 1;
    if (password.length >= 14) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 3) {
      setStrength('Weak');
      setStrengthColor('text-rose-600 bg-rose-50 border border-rose-100');
    } else if (score === 4) {
      setStrength('Medium');
      setStrengthColor('text-amber-600 bg-amber-50 border border-amber-100');
    } else if (score === 5) {
      setStrength('Strong');
      setStrengthColor('text-emerald-600 bg-emerald-50 border border-emerald-100');
    } else {
      setStrength('Very Strong');
      setStrengthColor('text-blue-600 bg-blue-50 border border-blue-100');
    }
  }, [password]);

  const copyToClipboard = () => {
    if (!password || password.startsWith('Select')) return;
    navigator.clipboard.writeText(password).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-400 hover:underline mb-4" id="pass-back-to-home">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="password-generator-title">Password Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Instantly create highly secure, randomized cryptographic passwords tailored to your complexity constraints under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto w-full flex-1">
        <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
          <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Generate Secure Password</h2>

          {/* Password Output Box */}
          <div className="flex items-center gap-2 p-4 bg-slate-50 border-2 border-slate-100 rounded-xl shadow-inner relative">
            <span className="font-mono text-sm sm:text-lg break-all select-all text-slate-950 tracking-wide flex-1 pr-12 font-bold" id="pass-output-text">
              {password}
            </span>
            <button
              onClick={copyToClipboard}
              id="pass-btn-copy"
              className={`p-2.5 rounded-lg border transition-all duration-150 cursor-pointer ${
                copied
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-900 border-slate-200 hover:bg-slate-100'
              }`}
              title="Copy to Clipboard"
            >
              {copied ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
              )}
            </button>
          </div>

          {/* Strength and Regenerate */}
          <div className="flex flex-wrap justify-between items-center gap-4">
            {strength && (
              <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${strengthColor}`} id="pass-strength-indicator">
                Strength: {strength}
              </div>
            )}
            <button
              onClick={generatePassword}
              id="pass-btn-regen"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md cursor-pointer flex items-center gap-1.5 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89H18" />
              </svg>
              Regenerate
            </button>
          </div>

          {/* Length Slider */}
          <div className="border-t border-slate-100 pt-6">
            <div className="flex justify-between items-center mb-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Password Length</label>
              <span className="font-mono font-black text-blue-600 text-xl" id="pass-value-length">{length}</span>
            </div>
            <input
              type="range"
              id="pass-input-length"
              min="6"
              max="40"
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Checkbox Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-6">
            <label className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 transition-all cursor-pointer select-none">
              <input
                type="checkbox"
                id="pass-check-upper"
                checked={includeUpper}
                onChange={(e) => setIncludeUpper(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-50 accent-blue-600"
              />
              <div>
                <div className="text-xs font-bold text-slate-950 uppercase">Uppercase</div>
                <div className="text-[10px] text-slate-400 font-bold font-mono">A-Z</div>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 transition-all cursor-pointer select-none">
              <input
                type="checkbox"
                id="pass-check-lower"
                checked={includeLower}
                onChange={(e) => setIncludeLower(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-50 accent-blue-600"
              />
              <div>
                <div className="text-xs font-bold text-slate-950 uppercase">Lowercase</div>
                <div className="text-[10px] text-slate-400 font-bold font-mono">a-z</div>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 transition-all cursor-pointer select-none">
              <input
                type="checkbox"
                id="pass-check-numbers"
                checked={includeNumbers}
                onChange={(e) => setIncludeNumbers(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-50 accent-blue-600"
              />
              <div>
                <div className="text-xs font-bold text-slate-950 uppercase">Numbers</div>
                <div className="text-[10px] text-slate-400 font-bold font-mono">0-9</div>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 transition-all cursor-pointer select-none">
              <input
                type="checkbox"
                id="pass-check-symbols"
                checked={includeSymbols}
                onChange={(e) => setIncludeSymbols(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-50 accent-blue-600"
              />
              <div>
                <div className="text-xs font-bold text-slate-950 uppercase">Symbols</div>
                <div className="text-[10px] text-slate-400 font-bold font-mono">!@#$%^&*</div>
              </div>
            </label>
          </div>
        </div>
      </section>
    </div>
  );
}
