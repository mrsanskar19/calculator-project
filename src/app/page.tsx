'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/tools?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/tools');
    }
  };

  const featuredTools = [
    {
      name: 'GST Calculator',
      description: 'Add or remove GST with custom percentages and CGST/SGST breakdowns in INR.',
      path: '/tools/gst',
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      name: 'EMI Calculator',
      description: 'Estimate monthly loan repayments, interest-payable ratios, and schedules in INR.',
      path: '/tools/emi',
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      name: 'Currency Converter',
      description: 'Convert global currencies in real-time with live exchange rates powered by keyless API.',
      path: '/tools/currency',
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      name: 'Invoice Generator',
      description: 'Create professional INR invoices with custom items, auto calculations, and PDF download.',
      path: '/tools/invoice',
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      name: 'JSON Formatter & Validator',
      description: 'Validate, syntax check, and format raw JSON blocks locally with instant outputs.',
      path: '/tools/json',
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
    },
    {
      name: 'Amazon Profit Calculator',
      description: 'Project net profits for Amazon listings based on referral, closing fees, and logistics in INR.',
      path: '/tools/amazon-profit',
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
    },
  ];

  const categories = [
    {
      id: 'finance',
      name: 'Finance & Business',
      count: 18,
      color: 'bg-blue-50 text-blue-600',
      description: 'SIP, EMI, Tax, Break-Even, Margins, and dynamic cash flow sheets.',
    },
    {
      id: 'agency',
      name: 'Agency & Freelancer',
      count: 9,
      color: 'bg-indigo-50 text-indigo-600',
      description: 'Quotes, hourly rate builders, invoice numbers, contracts, and proposals.',
    },
    {
      id: 'startup',
      name: 'Startup Tools',
      count: 10,
      color: 'bg-emerald-50 text-emerald-600',
      description: 'Valuation, burn rates, CAC/LTV projections, and visual Lean Canvas boards.',
    },
    {
      id: 'creator',
      name: 'Creator Tools',
      count: 10,
      color: 'bg-rose-50 text-rose-600',
      description: 'YouTube title taggers, tags, thumbnail scripts, and social bio generators.',
    },
    {
      id: 'developer',
      name: 'Developer Utilities',
      count: 9,
      color: 'bg-amber-50 text-amber-600',
      description: 'JSON format validators, Base64 compilers, UUID builders, and API testers.',
    },
    {
      id: 'utility',
      name: 'General Utilities',
      count: 11,
      color: 'bg-purple-50 text-purple-600',
      description: 'Age calculations, countdown logs, unit conversions, and visual QR encoders.',
    },
    {
      id: 'ecommerce',
      name: 'E-Commerce Tools',
      count: 11,
      color: 'bg-sky-50 text-sky-600',
      description: 'Amazon, Meesho, marketplace commissions, logistics costs, and SKU systems.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Animated Hero Banner */}
      <section className="bg-white py-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden border-b border-slate-100">
        {/* Abstract Background Design for visual wow */}
        <div className="absolute top-10 left-10 w-80 h-80 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-float"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-float" style={{ animationDelay: '2.5s' }}></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <span className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-blue-50 text-blue-600 inline-block mb-6 shadow-sm border border-blue-100 animate-pulse">
            Premium Utility Portal
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight text-slate-950 mb-6" id="calculix-main-title">
            CALCUL<span className="text-blue-600">IX</span>
          </h1>
          <p className="text-lg sm:text-2xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-semibold">
            Explore 78 client-side free calculators, dynamic legal generators, and developer utilities optimized for INR.
          </p>

          {/* Interactive Search Panel */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto mb-16">
            <div className="relative flex items-center bg-white border border-slate-200 focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-50 rounded-2xl shadow-lg transition-all p-1.5">
              <span className="pl-4 text-slate-400">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                id="tool-search-bar"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across 78 tools (e.g. GST, Amazon, JSON, SWOT...)"
                className="w-full px-4 py-3 text-slate-800 placeholder-slate-400 bg-transparent border-none outline-none font-bold text-sm sm:text-base"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-6 sm:px-8 py-3 rounded-xl font-black uppercase text-xs sm:text-sm tracking-wider shadow-md hover:shadow-lg transition-all duration-150 cursor-pointer"
              >
                Search
              </button>
            </div>
          </form>

          {/* Directory CTA */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/tools"
              className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-8 py-4 rounded-2xl text-sm font-black uppercase tracking-wider shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-150"
            >
              Browse All 78 Tools
            </Link>
            <a
              href="#categories"
              className="bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 px-8 py-4 rounded-2xl text-sm font-black uppercase tracking-wider transition-all"
            >
              View Categories
            </a>
          </div>
        </div>
      </section>

      {/* Featured Tools Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">Popular Featured Tools</h2>
          <p className="mt-4 text-slate-500 text-base sm:text-lg font-medium">
            Jump straight into some of our highly frequent interactive utilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredTools.map((tool) => (
            <Link
              key={tool.path}
              href={tool.path}
              className="bg-white border border-slate-100 hover:border-blue-100 p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 bg-blue-50 group-hover:bg-blue-600 rounded-xl flex items-center justify-center mb-6 transition-colors duration-200">
                  <span className="group-hover:text-white transition-colors duration-200">
                    {tool.icon}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-950 mb-3 group-hover:text-blue-600 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
                  {tool.description}
                </p>
              </div>
              <div className="flex items-center text-sm font-bold text-blue-600 uppercase tracking-wider">
                Open Tool
                <svg className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/tools"
            className="inline-flex items-center text-blue-600 font-extrabold uppercase text-sm tracking-widest hover:underline"
          >
            Explore all other 72 tools &rarr;
          </Link>
        </div>
      </section>

      {/* Visual Category Showcase */}
      <section id="categories" className="bg-slate-50 py-24 px-4 sm:px-6 lg:px-8 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">Structured Tool Categories</h2>
            <p className="mt-4 text-slate-500 text-base sm:text-lg font-medium">
              Browse through our curated categorizations mapping specialized workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/tools?cat=${cat.id}`}
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${cat.color}`}>
                      {cat.name}
                    </span>
                    <span className="text-slate-400 text-xs font-bold font-mono">
                      {cat.count} Tools
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">
                    {cat.description}
                  </p>
                </div>
                <div className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-widest group-hover:text-blue-600 transition-colors">
                  Open Category
                  <svg className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sanskarut Tech Agency Spotlight & CTA */}
      <section className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content (7 columns) */}
            <div className="lg:col-span-7">
              <span className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-blue-50 text-blue-600 inline-block mb-6 shadow-sm border border-blue-100">
                Created & Maintained By
              </span>
              <div className="flex items-center space-x-4 mb-6">
                <div className="h-16 w-16 relative overflow-hidden rounded-2xl shadow-md border border-slate-100 flex-shrink-0">
                  <img
                    src="/logo.jpg"
                    alt="Sanskarut Tech Agency Logo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-950 tracking-tight leading-tight">
                    Sanskarut Tech Agency
                  </h2>
                  <p className="text-sm font-bold text-blue-600 uppercase tracking-wider">
                    Modern Digital Solutions Team
                  </p>
                </div>
              </div>

              <p className="text-slate-600 text-base sm:text-lg mb-6 leading-relaxed font-semibold">
                Sanskarut Tech Agency is a modern digital solutions team focused on building high-performance websites, web applications, business tools, calculators, generators, e-commerce platforms, and custom software solutions. Our mission is to help startups, businesses, students, and creators establish a strong digital presence through innovative, scalable, and user-friendly technology.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                  <h4 className="font-extrabold text-sm text-slate-900 mb-1">🌐 Official Website</h4>
                  <a href="https://sanskarut.qzz.io" target="_blank" rel="noreferrer" className="text-xs text-blue-600 font-bold hover:underline">
                    sanskarut.qzz.io
                  </a>
                </div>
                <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                  <h4 className="font-extrabold text-sm text-slate-900 mb-1">📧 General Support</h4>
                  <a href="mailto:support@sanskarut.qzz.io" className="text-xs text-blue-600 font-bold hover:underline">
                    support@sanskarut.qzz.io
                  </a>
                </div>
              </div>

              {/* Social Accounts Grid */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Our Social Networks</h4>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://sanskarut.qzz.io"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50/20 transition-all flex items-center gap-1.5"
                  >
                    <span>🌐</span> Website
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50/20 transition-all flex items-center gap-1.5"
                  >
                    <span>💼</span> LinkedIn
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50/20 transition-all flex items-center gap-1.5"
                  >
                    <span>🐙</span> GitHub
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50/20 transition-all flex items-center gap-1.5"
                  >
                    <span>🐦</span> Twitter / X
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50/20 transition-all flex items-center gap-1.5"
                  >
                    <span>📸</span> Instagram
                  </a>
                </div>
              </div>
            </div>

            {/* Right Consulting CTA Banner (5 columns) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 to-blue-50/20 border border-blue-100 p-8 rounded-3xl shadow-xl flex flex-col justify-between min-h-[400px]">
              <div>
                <span className="px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-700 inline-block mb-6 shadow-sm border border-blue-200">
                  Custom Development
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 leading-tight mb-4">
                  Need a Custom Solution?
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">
                  We specialize in tailoring custom calculators, specialized SaaS dashboard portals, custom software APIs, database automation, and cutting-edge web applications built specifically for your business goals.
                </p>
                <div className="space-y-2 text-xs text-slate-500 font-semibold mb-6">
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> 100% Secure & Scalable Architecture
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> Fast Delivery & Precision Codebases
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> Premium Responsive UI/UX Design
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  href="/contact"
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-black text-center rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all block text-xs uppercase tracking-wider cursor-pointer"
                >
                  Book Free Technical Consultation
                </Link>
                <p className="text-[10px] text-slate-400 text-center font-bold uppercase tracking-wider">
                  Partner with Sanskarut Tech Agency Today
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Safe execution metrics */}
      <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">Security & Performance Built-in</h2>
            <p className="mt-4 text-slate-500 text-base sm:text-lg font-medium">
              Designed for dynamic calculations without compromise.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-slate-100 bg-white hover:border-blue-100 shadow-sm transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-lg mb-6">
                🔒
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-3">100% Client-Side Privacy</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                Your values, passwords, and JSON documents never leave your browser. All parser checks and formatting execute entirely locally within safe sandbox closures.
              </p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-100 bg-white hover:border-blue-100 shadow-sm transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-lg mb-6">
                ⚡
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-3">Instant Keyless Computations</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                No forms, no capture thresholds, no loaders. Values update dynamically in microseconds as you adjust sliders or type in fields.
              </p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-100 bg-white hover:border-blue-100 shadow-sm transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-lg mb-6">
                📱
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-3">Mobile-First Fluid Scale</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                Every tool, contract form, and SVG compiler is rigorously engineered to wrap fluidly across standard mobile viewports and desktop resolutions alike.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
