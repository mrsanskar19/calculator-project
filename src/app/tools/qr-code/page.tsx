'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import QRCode from 'qrcode';

export default function QRCodeGenerator() {
  const [text, setText] = useState('https://CALCULIX.sanskarut.qzz.io');
  const [size, setSize] = useState('256');
  const [color, setColor] = useState('#2563eb'); // default blue
  const [svgString, setSvgString] = useState<string>('');

  // Generate standard mathematically correct QR Code SVG using the official qrcode package
  useEffect(() => {
    if (!text) {
      setSvgString('');
      return;
    }

    QRCode.toString(text, {
      type: 'svg',
      margin: 2,
      width: parseInt(size),
      color: {
        dark: color,
        light: '#ffffff',
      },
    })
      .then((svg) => {
        setSvgString(svg);
      })
      .catch((err) => {
        console.error('Error generating QR code:', err);
      });
  }, [text, size, color]);

  const triggerDownload = () => {
    if (!svgString) return;

    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `calculix-qr-code.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">QR Code Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Generate high-fidelity, dynamic SVG QR codes with custom values, colors, and parameters under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Enter Details</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">QR Code Data / URL</label>
                <input
                  type="text"
                  id="qr-input-text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="https://example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Color Accent</label>
                <div className="flex gap-3">
                  {[
                    { hex: '#2563eb', label: 'Blue' },
                    { hex: '#0f172a', label: 'Dark Slate' },
                    { hex: '#16a34a', label: 'Green' },
                    { hex: '#dc2626', label: 'Red' },
                  ].map((item) => (
                    <button
                      key={item.hex}
                      type="button"
                      onClick={() => setColor(item.hex)}
                      className={`w-10 h-10 rounded-xl border-2 transition-all cursor-pointer ${
                        color === item.hex ? 'border-blue-600 scale-105 shadow-md' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: item.hex }}
                      title={item.label}
                    ></button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Resolution Size</label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 bg-white"
                >
                  <option value="128">128 x 128 px</option>
                  <option value="256">256 x 256 px</option>
                  <option value="512">512 x 512 px</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col items-center justify-center min-h-[350px]">
            {!svgString ? (
              <div className="text-center text-slate-400">
                <svg className="w-16 h-16 mx-auto mb-4 opacity-40 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M4 8h4v4H4V8zm0 8h4v4H4v-4zm12-8h4v4h-4V8z" />
                </svg>
                <p className="font-bold text-slate-950">No Code Generated</p>
                <p className="text-sm mt-1">Enter QR text to view the dynamically drawn code vector.</p>
              </div>
            ) : (
              <div className="space-y-6 text-center w-full flex flex-col items-center">
                <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl shadow-inner max-w-full overflow-hidden flex items-center justify-center">
                  {/* Real, mathematically aligned SVG QR Code rendering */}
                  <div
                    className="mx-auto"
                    dangerouslySetInnerHTML={{ __html: svgString }}
                  />
                </div>

                <div className="w-full max-w-xs space-y-2">
                  <button
                    onClick={triggerDownload}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download SVG Vector
                  </button>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    Dynamic QR Vector Compiled
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
