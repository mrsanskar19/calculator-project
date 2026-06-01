'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function BlogTitleGenerator() {
  const [keyword, setKeyword] = useState('');
  const [format, setFormat] = useState('seo');
  const [titles, setTitles] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generateTitles = () => {
    const key = keyword.trim() || 'Remote Working';
    
    const templates = {
      seo: [
        `The Ultimate Guide to ${key} in 2026`,
        `How to Master ${key}: A Step-by-Step Blueprint`,
        `What is ${key}? Everything You Need to Know`,
        `10 Best Practices for ${key} Success`,
        `The Beginner's Handbook to Effective ${key}`
      ],
      clickbait: [
        `Why Everything You Know About ${key} is a Lie!`,
        `This Simple ${key} Strategy Will Save You Hours!`,
        `10 Insane ${key} Hacks Nobody is Telling You!`,
        `Stop Doing This: The Worst ${key} Mistakes to Avoid`,
        `How We Scaled Our Business with ${key} (In Just 7 Days!)`
      ],
      stats: [
        `I Tried ${key} for 30 Days (Here's My Honest Data)`,
        `How I Saved ₹50,000 Using ${key} Last Month`,
        `92% of Successful Professionals Use This ${key} Secret`,
        `The Cost of ${key}: A Detailed Expense Breakdown (₹)`,
        `How we grew our team efficiency by 55% using ${key}`
      ]
    };

    const selectedList = templates[format as keyof typeof templates] || templates.seo;
    setTitles(selectedList);
  };

  useEffect(() => {
    generateTitles();
  }, [keyword, format]);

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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="blog-title-seo-heading">Blog Title Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Generate high-conversion blog titles, SEO formats, clickbait headlines, and metric trackers on the fly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Controls Config Column */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Configure Setup</h2>

            {/* Keyword Input */}
            <div>
              <label htmlFor="blog-title-input-keyword" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Core Topic / Keyword
              </label>
              <input
                id="blog-title-input-keyword"
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g. Personal Finance, Keto Diet"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              />
            </div>

            {/* Formats Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Title Category / Format
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'seo', name: 'Optimized Search Engine (SEO) 🔍' },
                  { id: 'clickbait', name: 'Attention Grabbing (Clickbait) 💥' },
                  { id: 'stats', name: 'Metrics & Data-Driven (Stats) 📊' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setFormat(item.id)}
                    className={`py-3 px-4 rounded-xl border text-left text-sm font-bold transition-all duration-200 ${
                      format === item.id
                        ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Titles Output List Column */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Generated Variations</h2>

            <div className="space-y-4">
              {titles.map((title, index) => (
                <div
                  key={index}
                  className="p-4 border border-slate-100 rounded-xl bg-slate-50 hover:bg-slate-100 transition-all duration-200 flex flex-col justify-between items-stretch gap-3"
                >
                  <div className="text-slate-900 font-bold text-sm leading-relaxed">{title}</div>
                  
                  <div className="flex justify-between items-center border-t border-slate-200/50 pt-2 text-xs">
                    <span className={`font-semibold ${title.length > 60 ? 'text-amber-500' : 'text-slate-500'}`}>
                      {title.length} / 60 optimal chars
                    </span>

                    <button
                      onClick={() => copyToClipboard(title, index)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                        copiedIndex === index
                          ? 'bg-emerald-600 text-white'
                          : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800'
                      }`}
                      id={`blog-title-copy-btn-${index}`}
                    >
                      {copiedIndex === index ? 'Copied' : 'Copy Title'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
