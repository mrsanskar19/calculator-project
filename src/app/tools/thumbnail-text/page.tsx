'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ThumbnailTextGenerator() {
  const [line1, setLine1] = useState('INSANE');
  const [line2, setLine2] = useState('HACK!');
  const [color1, setColor1] = useState('#FACC15'); // Yellow
  const [color2, setColor2] = useState('#FFFFFF'); // White
  const [bgStyle, setBgStyle] = useState('dark-gradient');
  const [fontSize, setFontSize] = useState(70);
  const [rotation, setRotation] = useState(-5);
  const [shadowColor, setShadowColor] = useState('#000000');

  const bgStyles = [
    { id: 'dark-gradient', name: 'Midnight Glow 🌌', value: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)' },
    { id: 'neon-blue', name: 'Cyberpunk Blue ⚡', value: 'linear-gradient(135deg, #1E1B4B 0%, #311042 100%)' },
    { id: 'crimson', name: 'YouTube Red 🥵', value: 'linear-gradient(135deg, #7F1D1D 0%, #111827 100%)' },
    { id: 'emerald', name: 'Success Green 📈', value: 'linear-gradient(135deg, #064E3B 0%, #022C22 100%)' }
  ];

  const colors = [
    { name: 'Yellow', hex: '#FACC15' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Neon Green', hex: '#22C55E' },
    { name: 'Bright Red', hex: '#EF4444' },
    { name: 'Cyan', hex: '#06B6D4' },
    { name: 'Hot Pink', hex: '#EC4899' }
  ];

  const currentBgValue = bgStyles.find((b) => b.id === bgStyle)?.value || 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)';

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="thumbnail-text-seo-heading">Thumbnail Text Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Design high-contrast, attention-grabbing text combinations for your YouTube thumbnails with live previews.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Side */}
          <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Text Configurations</h2>

            {/* Line 1 Input */}
            <div>
              <label htmlFor="thumbnail-text-line-1" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Line 1 (Upper Bold Word)
              </label>
              <input
                id="thumbnail-text-line-1"
                type="text"
                value={line1}
                onChange={(e) => setLine1(e.target.value)}
                maxLength={15}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              />
            </div>

            {/* Line 2 Input */}
            <div>
              <label htmlFor="thumbnail-text-line-2" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Line 2 (Lower Punchline)
              </label>
              <input
                id="thumbnail-text-line-2"
                type="text"
                value={line2}
                onChange={(e) => setLine2(e.target.value)}
                maxLength={15}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              />
            </div>

            {/* Font Colors Selection */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Line 1 Color</label>
                <div className="flex flex-wrap gap-1.5">
                  {colors.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setColor1(c.hex)}
                      className={`w-6 h-6 rounded-full border transition-all duration-200 ${
                        color1 === c.hex ? 'border-blue-600 ring-2 ring-blue-100 scale-110' : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Line 2 Color</label>
                <div className="flex flex-wrap gap-1.5">
                  {colors.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setColor2(c.hex)}
                      className={`w-6 h-6 rounded-full border transition-all duration-200 ${
                        color2 === c.hex ? 'border-blue-600 ring-2 ring-blue-100 scale-110' : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Slider for Font Size */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Text Size</label>
                <span className="font-mono font-bold text-slate-500">{fontSize}px</span>
              </div>
              <input
                type="range"
                min="40"
                max="100"
                value={fontSize}
                onChange={(e) => setFontSize(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Slider for Tilt */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Text Rotation (Tilt)</label>
                <span className="font-mono font-bold text-slate-500">{rotation}°</span>
              </div>
              <input
                type="range"
                min="-15"
                max="15"
                value={rotation}
                onChange={(e) => setRotation(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Thumbnail Background Styles */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Thumbnail Theme
              </label>
              <div className="grid grid-cols-2 gap-2">
                {bgStyles.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBgStyle(b.id)}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold text-left transition-all duration-200 ${
                      bgStyle === b.id
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Live Canvas Side */}
          <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Active Preview Canvas</h2>

            {/* Vector representation of YouTube video container */}
            <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-slate-200 shadow-md transition-all duration-200 hover:shadow-lg">
              <svg className="w-full h-full" style={{ background: currentBgValue }}>
                {/* Decorative glows & grid lines */}
                <defs>
                  <radialGradient id="glow" cx="80%" cy="30%" r="60%">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                  </radialGradient>
                  <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="4" dy="4" stdDeviation="4" floodColor={shadowColor} floodOpacity="0.9" />
                    <feDropShadow dx="-2" dy="-2" stdDeviation="2" floodColor={shadowColor} floodOpacity="0.5" />
                  </filter>
                </defs>
                
                {/* Overlay glow */}
                <rect width="100%" height="100%" fill="url(#glow)" />
                
                {/* Custom Vector visual representing creator graphs or lines */}
                <path d="M 0 200 Q 150 100 300 180 T 600 80" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                <path d="M 0 250 Q 200 150 400 220 T 800 120" fill="none" stroke="rgba(59,130,246,0.1)" strokeWidth="6" />

                {/* Highly-styled thumbnail text group inside an SVG container with dynamic transform tilt */}
                <g transform={`translate(280, 160) rotate(${rotation})`}>
                  {/* Line 1 */}
                  <text
                    x="0"
                    y="-20"
                    textAnchor="middle"
                    fill={color1}
                    fontSize={fontSize}
                    fontWeight="900"
                    fontFamily="Impact, sans-serif, Arial"
                    filter="url(#shadow)"
                    letterSpacing="2"
                    id="thumbnail-preview-line1"
                  >
                    {line1.toUpperCase()}
                  </text>
                  
                  {/* Line 2 */}
                  <text
                    x="0"
                    y={fontSize - 15}
                    textAnchor="middle"
                    fill={color2}
                    fontSize={fontSize * 0.95}
                    fontWeight="900"
                    fontFamily="Impact, sans-serif, Arial"
                    filter="url(#shadow)"
                    letterSpacing="2"
                    id="thumbnail-preview-line2"
                  >
                    {line2.toUpperCase()}
                  </text>
                </g>

                {/* Watermark/Logo overlay in the corner */}
                <rect x="15" y="15" width="85" height="26" rx="6" fill="rgba(0,0,0,0.6)" />
                <text x="57" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
                  1080P HD
                </text>
              </svg>
            </div>

            {/* Stats info box */}
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Suggested Action Plan</h3>
              <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside font-medium leading-relaxed">
                <li>Keep titles to under 3 words per line for high legibility at small sizes.</li>
                <li>Yellow and White colors with dark gradients provide up to 94% higher CTR.</li>
                <li>A dynamic rotation/tilt of 3° to 7° mimics premium action-themed visual designs.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
