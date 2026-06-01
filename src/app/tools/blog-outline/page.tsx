'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface OutlineItem {
  heading: string;
  type: 'H1' | 'H2' | 'H3';
  points: string[];
}

export default function BlogOutlineGenerator() {
  const [topic, setTopic] = useState('');
  const [audience, setAudience] = useState('beginners');
  const [tone, setTone] = useState('informative');
  const [outline, setOutline] = useState<OutlineItem[]>([]);
  const [copied, setCopied] = useState(false);

  const generateOutline = () => {
    const rawTopic = topic.trim() || 'Next.js App Router Guide';
    const audLabel = audience === 'beginners' ? 'for Absolute Beginners' : 'for Experienced Pros';
    const toneText = tone === 'informative' ? 'Clear & Informative Structure' : 'Opinionated & Engaging Structure';

    const baseOutline: OutlineItem[] = [
      {
        heading: `Title: The Complete Walkthrough of ${rawTopic} (${audLabel})`,
        type: 'H1',
        points: [
          `Target Tone: ${toneText}`,
          `Audience Level: ${audience.toUpperCase()}`
        ]
      },
      {
        heading: `Introduction to ${rawTopic}`,
        type: 'H2',
        points: [
          `Hook: Why ${rawTopic} is dominating the landscape right now.`,
          `Context: Historical background and brief overview.`,
          `Value Statement: What the reader will learn by the end of this guide.`
        ]
      },
      {
        heading: `Core Concepts & Foundational Principles`,
        type: 'H2',
        points: [
          `Defining the key modules of ${rawTopic}.`,
          `Comparing standard workflows vs optimized pathways.`
        ]
      },
      {
        heading: `Why This Setup Beats Old Methods`,
        type: 'H3',
        points: [
          `Performance scale measurements and faster render outputs.`,
          `Simplified developer experience and code cleanups.`
        ]
      },
      {
        heading: `Step-by-Step Implementation Guide`,
        type: 'H2',
        points: [
          `Phase 1: Initializing configuration files and dependencies.`,
          `Phase 2: Building your first component and testing data binds.`,
          `Phase 3: Deployment strategies and production validation.`
        ]
      },
      {
        heading: `Common Pitfalls & How to Avoid Them`,
        type: 'H2',
        points: [
          `Mistake #1: Ignoring syntax standards or missing default routes.`,
          `Mistake #2: Suboptimal performance scaling and API leaks.`
        ]
      },
      {
        heading: `Wrapping Up & Summary Checklist`,
        type: 'H2',
        points: [
          `Key takeaways recap.`,
          `Call-to-Action: Leave a comment or try the active sample build!`
        ]
      }
    ];

    setOutline(baseOutline);
  };

  useEffect(() => {
    generateOutline();
  }, [topic, audience, tone]);

  const copyToClipboard = () => {
    const text = outline
      .map(
        (o) =>
          `${o.type}: ${o.heading}\n${o.points.map((p) => `  - ${p}`).join('\n')}`
      )
      .join('\n\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="blog-outline-seo-heading">Blog Outline Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Draft structurally complete article briefs, heading outlines, and content outlines for high search engine rankings.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Controls Column */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Outline Parameters</h2>

            {/* Topic Input */}
            <div>
              <label htmlFor="blog-outline-input-topic" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Article Topic / Target Keyword
              </label>
              <input
                id="blog-outline-input-topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Master React Hooks, Passive Income 101"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              />
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Target Audience Level
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'beginners', name: 'Beginners' },
                  { id: 'professionals', name: 'Experienced Professionals' }
                ].map((aud) => (
                  <button
                    key={aud.id}
                    onClick={() => setAudience(aud.id)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold text-center transition-all duration-200 ${
                      audience === aud.id
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {aud.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Tone Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Writing Tone
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'informative', name: 'Informative' },
                  { id: 'engaging', name: 'Engaging & Bold' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTone(t.id)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold text-center transition-all duration-200 ${
                      tone === t.id
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generated Outline List Column */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h2 className="text-xl font-bold text-slate-950">Visual Hierarchy</h2>
              <button
                onClick={copyToClipboard}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800'
                }`}
                id="blog-outline-copy-btn"
              >
                {copied ? 'Copied Brief!' : 'Copy Outline'}
              </button>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
              {outline.map((item, idx) => {
                const headingColors = {
                  H1: 'text-slate-950 font-black border-l-4 border-blue-600 pl-3 py-1 text-lg bg-slate-50 rounded-r-lg',
                  H2: 'text-slate-800 font-extrabold pl-4 text-base border-l-2 border-slate-300',
                  H3: 'text-slate-600 font-bold pl-8 text-sm'
                };
                return (
                  <div key={idx} className="space-y-2">
                    <div className={`${headingColors[item.type]} flex items-center gap-2`}>
                      <span className="text-[10px] bg-slate-100 border border-slate-200 text-slate-500 font-bold px-1.5 py-0.5 rounded font-mono">
                        {item.type}
                      </span>
                      {item.heading}
                    </div>
                    <ul className="pl-12 text-xs text-slate-500 font-medium list-disc space-y-1">
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
