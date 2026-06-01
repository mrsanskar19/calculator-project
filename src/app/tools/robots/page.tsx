'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface RobotsRule {
  userAgent: string;
  type: 'allow' | 'disallow';
  path: string;
}

export default function RobotsGenerator() {
  const [sitemapUrl, setSitemapUrl] = useState('https://calculix.in/sitemap.xml');
  const [crawlDelay, setCrawlDelay] = useState('none');
  const [rules, setRules] = useState<RobotsRule[]>([
    { userAgent: '*', type: 'disallow', path: '/admin' },
    { userAgent: '*', type: 'disallow', path: '/api' },
    { userAgent: 'Googlebot', type: 'allow', path: '/' }
  ]);
  const [newAgent, setNewAgent] = useState('*');
  const [newType, setNewType] = useState<'allow' | 'disallow'>('disallow');
  const [newPath, setNewPath] = useState('');
  const [outputText, setOutputText] = useState('');
  const [copied, setCopied] = useState(false);

  const addRule = () => {
    const cleanPath = newPath.trim();
    if (!cleanPath) return;

    setRules([...rules, { userAgent: newAgent, type: newType, path: cleanPath }]);
    setNewPath('');
  };

  const removeRule = (index: number) => {
    setRules(rules.filter((_, idx) => idx !== index));
  };

  const generateRobotsTxt = () => {
    let text = `# Robots.txt Generator by Calculix\n`;
    text += `User-agent: *\n`;
    if (crawlDelay !== 'none') {
      text += `Crawl-delay: ${crawlDelay}\n`;
    }

    // Group rules by User-agent
    const agents = Array.from(new Set(rules.map((r) => r.userAgent)));
    
    // We handle custom agents
    agents.forEach((agent) => {
      text += `\nUser-agent: ${agent}\n`;
      const agentRules = rules.filter((r) => r.userAgent === agent);
      agentRules.forEach((r) => {
        const typeStr = r.type === 'allow' ? 'Allow' : 'Disallow';
        text += `${typeStr}: ${r.path}\n`;
      });
    });

    if (sitemapUrl.trim()) {
      text += `\nSitemap: ${sitemapUrl.trim()}\n`;
    }

    setOutputText(text);
  };

  useEffect(() => {
    generateRobotsTxt();
  }, [sitemapUrl, crawlDelay, rules]);

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([outputText], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = 'robots.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="robots-seo-heading">Robots.txt Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Generate custom Robots.txt rules, define allowed paths, map sitemaps, and download crawl files instantly client-side.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Rules and Configuration Side */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Crawl Rules Config</h2>

            {/* Sitemap Field */}
            <div>
              <label htmlFor="robots-sitemap-input" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Sitemap Absolute URL
              </label>
              <input
                id="robots-sitemap-input"
                type="text"
                value={sitemapUrl}
                onChange={(e) => setSitemapUrl(e.target.value)}
                placeholder="e.g. https://domain.com/sitemap.xml"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              />
            </div>

            {/* Crawl Delay */}
            <div>
              <label htmlFor="robots-delay-select" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Crawl Delay Interval
              </label>
              <select
                id="robots-delay-select"
                value={crawlDelay}
                onChange={(e) => setCrawlDelay(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 outline-none transition-all duration-200"
              >
                <option value="none">No Delay (Default)</option>
                <option value="1">1 Second Delay</option>
                <option value="2">2 Seconds Delay</option>
                <option value="5">5 Seconds Delay</option>
                <option value="10">10 Seconds Delay</option>
              </select>
            </div>

            {/* Active Rules Lists */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Crawler Path Directives</label>
              
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {rules.map((rule, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-xs font-mono font-semibold">
                    <span className="text-slate-800">
                      User-agent: <strong className="text-blue-600">{rule.userAgent}</strong> | {rule.type === 'allow' ? 'Allow' : 'Disallow'}: {rule.path}
                    </span>
                    <button
                      onClick={() => removeRule(idx)}
                      className="text-red-500 hover:text-red-700 text-xs font-black font-sans px-1"
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Rule Form */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">Add Path Directive</span>
              
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Bot Agent (e.g. *, Googlebot)"
                  value={newAgent}
                  onChange={(e) => setNewAgent(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold focus:border-blue-600 outline-none"
                  id="robots-agent-input"
                />
                
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as 'allow' | 'disallow')}
                  className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold focus:border-blue-600 outline-none"
                  id="robots-type-select"
                >
                  <option value="disallow">Disallow</option>
                  <option value="allow">Allow</option>
                </select>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Path pattern (e.g. /private, /images/)"
                  value={newPath}
                  onChange={(e) => setNewPath(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold focus:border-blue-600 outline-none"
                  id="robots-path-input"
                />
                
                <button
                  onClick={addRule}
                  className="py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-all duration-200"
                  id="robots-add-rule-btn"
                >
                  Add Rule
                </button>
              </div>
            </div>
          </div>

          {/* Generated File Output Column */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h2 className="text-xl font-bold text-slate-950">robots.txt Output</h2>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                    copied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-900 text-white hover:bg-slate-950'
                  }`}
                  id="robots-copy-btn"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                
                <button
                  onClick={handleDownload}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200"
                  id="robots-download-btn"
                >
                  Download File
                </button>
              </div>
            </div>

            <textarea
              value={outputText}
              readOnly
              className="w-full h-[330px] p-4 rounded-xl border border-slate-100 bg-slate-50 text-slate-800 text-sm font-mono leading-relaxed outline-none resize-none"
              id="robots-output-field"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
