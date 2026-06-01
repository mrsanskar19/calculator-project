'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function YoutubeTitleGenerator() {
  const [keywords, setKeywords] = useState('');
  const [niche, setNiche] = useState('Tech');
  const [tone, setTone] = useState('clickbait');
  const [titles, setTitles] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const niches = [
    'Tech', 'Finance', 'Cooking', 'Gaming', 'Fitness', 'Vlog', 'Education', 'Travel'
  ];

  const generateTitles = () => {
    const key = keywords.trim() || 'How to Make Money';
    const templates = {
      clickbait: [
        `I Tried ${key} For 24 Hours (Mind Blown!)`,
        `Why Everyone is WRONG About ${key}!`,
        `Stop Doing ${key} The Old Way! (Do This Instead)`,
        `The Hidden Truth Behind ${key} They Don't Want You To Know`,
        `I Can't Believe This ${key} Hack actually Worked! 🤯`
      ],
      stats: [
        `How I Scaled ${key} to ₹1,00,000/Month (Step-by-Step)`,
        `Top 5 ${key} Mistakes 90% of Creators Make!`,
        `I Spent ₹50,000 on ${key} So You Don't Have To!`,
        `How we grew our ${key} by 347% in just 30 days`,
        `₹0 to ₹50,000/Month: The Ultimate ${key} Blueprint`
      ],
      'stats+curiosity': [
        `This One ${key} Trick Got Me 10,000 Views in 1 Hour!`,
        `Is ${key} Actually Worth It? (Honest Review after 6 Months)`,
        `I Made ₹10,000 Using ${key} in 10 Minutes! (Here's How)`,
        `The Only ${key} Guide You'll Ever Need (99.9% Success Rate)`,
        `They Laughed At My ${key}... Until I Showed Them My Earnings!`
      ]
    };

    const selectedTemplates = templates[tone as keyof typeof templates] || templates.clickbait;
    setTitles(selectedTemplates);
  };

  useEffect(() => {
    generateTitles();
  }, [keywords, tone, niche]);

  const copyToClipboard = (text: string, index: number) => {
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="youtube-title-seo-heading">YouTube Title Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Generate high-CTR, engaging YouTube titles for your videos with optimized tone controls on the fly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Controls Column */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Configure Output</h2>
            
            {/* Keywords Focus Input */}
            <div>
              <label htmlFor="youtube-title-input-keywords" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Core Topic / Keywords
              </label>
              <input
                id="youtube-title-input-keywords"
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g. Video Editing, GST Calculator"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              />
            </div>

            {/* Niche Selector */}
            <div>
              <label htmlFor="youtube-title-select-niche" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Video Niche
              </label>
              <select
                id="youtube-title-select-niche"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              >
                {niches.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            {/* Tone Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Tone Selection
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'clickbait', name: 'Extreme Clickbait 💥' },
                  { id: 'stats', name: 'Data-driven & Stats 📈' },
                  { id: 'stats+curiosity', name: 'Curiosity + Statistics 🧠' }
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTone(t.id)}
                    className={`text-left px-4 py-3 rounded-xl border font-bold text-sm transition-all duration-200 ${
                      tone === t.id
                        ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Titles List Column */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Generated Title Variations</h2>

            <div className="space-y-4">
              {titles.length > 0 ? (
                titles.map((title, index) => (
                  <div
                    key={index}
                    className="p-4 border border-slate-100 rounded-xl bg-slate-50 hover:bg-slate-100 transition-all duration-200 flex flex-col justify-between items-stretch gap-3"
                  >
                    <div className="text-slate-900 font-bold text-sm leading-relaxed">{title}</div>
                    
                    <div className="flex justify-between items-center border-t border-slate-200/50 pt-2 text-xs">
                      <span className={`font-semibold ${title.length > 70 ? 'text-red-500' : 'text-slate-500'}`}>
                        {title.length} / 100 chars
                      </span>
                      
                      <button
                        onClick={() => copyToClipboard(title, index)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                          copiedIndex === index
                            ? 'bg-emerald-600 text-white'
                            : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800'
                        }`}
                        id={`youtube-title-copy-btn-${index}`}
                      >
                        {copiedIndex === index ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-400 font-medium">Please enter keywords to see title suggestions.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
