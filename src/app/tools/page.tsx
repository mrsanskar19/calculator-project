'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

function ToolsCatalog() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('cat');
    if (q) setSearchQuery(q);
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  const categories = [
    { id: 'all', name: 'All 78 Tools' },
    { id: 'finance', name: 'Finance & Business' },
    { id: 'agency', name: 'Agency & Freelancer' },
    { id: 'startup', name: 'Startup Tools' },
    { id: 'creator', name: 'Creator Tools' },
    { id: 'developer', name: 'Developer Utilities' },
    { id: 'utility', name: 'General Utilities' },
    { id: 'ecommerce', name: 'E-Commerce Tools' },
  ];

  const tools = [
    // Finance & Business
    {
      name: 'GST Calculator',
      description: 'Add or remove GST with custom percentages and CGST/SGST breakdowns in INR.',
      path: '/tools/gst',
      category: 'finance',
      id: 'tool-gst',
      icon: '📊',
    },
    {
      name: 'SIP Calculator',
      description: 'Simulate compound monthly SIP growth and wealth projections in INR.',
      path: '/tools/sip',
      category: 'finance',
      id: 'tool-sip',
      icon: '📈',
    },
    {
      name: 'EMI Calculator',
      description: 'Estimate loan repayments, interest-payable ratios, and schedules in INR.',
      path: '/tools/emi',
      category: 'finance',
      id: 'tool-emi',
      icon: '🏦',
    },
    {
      name: 'Tax Calculator',
      description: 'Calculate progressive annual income tax and take-home salary in INR.',
      path: '/tools/tax',
      category: 'finance',
      id: 'tool-tax',
      icon: '💸',
    },
    {
      name: 'Profit Calculator',
      description: 'Analyze net profit margins, costs, selling prices, and markup in INR.',
      path: '/tools/profit',
      category: 'finance',
      id: 'tool-profit',
      icon: '💰',
    },
    {
      name: 'E-commerce Profit',
      description: 'Track margins, shipping expenses, advertising costs, and gross returns in INR.',
      path: '/tools/ecommerce-profit',
      category: 'finance',
      id: 'tool-ecommerce-profit',
      icon: '🛍️',
    },
    {
      name: 'Commission Calculator',
      description: 'Compute sales commission payouts using flat, tiered, or dynamic models in INR.',
      path: '/tools/commission',
      category: 'finance',
      id: 'tool-commission',
      icon: '🤝',
    },
    {
      name: 'Salary Hike Calculator',
      description: 'Estimate package increments, hike percentages, and new monthly take-homes in INR.',
      path: '/tools/salary-hike',
      category: 'finance',
      id: 'tool-salary-hike',
      icon: '💹',
    },
    {
      name: 'Break-Even Calculator',
      description: 'Compute break-even unit volumes and revenues based on fixed and variable costs in INR.',
      path: '/tools/break-even',
      category: 'finance',
      id: 'tool-break-even',
      icon: '⚖️',
    },
    {
      name: 'ROI Calculator',
      description: 'Compute net Return on Investment percentages and gain margins in INR.',
      path: '/tools/roi',
      category: 'finance',
      id: 'tool-roi',
      icon: '🎯',
    },
    {
      name: 'Discount Calculator',
      description: 'Determine final discounted prices, savings values, and rate drops in INR.',
      path: '/tools/discount',
      category: 'finance',
      id: 'tool-discount',
      icon: '🏷️',
    },
    {
      name: 'Margin Calculator',
      description: 'Evaluate margins based on raw cost figures and final sales revenues in INR.',
      path: '/tools/margin',
      category: 'finance',
      id: 'tool-margin',
      icon: '📉',
    },
    {
      name: 'Markup Calculator',
      description: 'Determine markup percentages and final listing values from costs in INR.',
      path: '/tools/markup',
      category: 'finance',
      id: 'tool-markup',
      icon: '🔺',
    },
    {
      name: 'Loan Eligibility Calculator',
      description: 'Calculate max eligible loan margins based on income, EMIs, and FOIR guidelines in INR.',
      path: '/tools/loan-eligibility',
      category: 'finance',
      id: 'tool-loan-eligibility',
      icon: '📜',
    },
    {
      name: 'Cash Flow Calculator',
      description: 'Summarize monthly net cash flow from operations, investing, and finances in INR.',
      path: '/tools/cash-flow',
      category: 'finance',
      id: 'tool-cash-flow',
      icon: '🌊',
    },
    {
      name: 'Sales Target Calculator',
      description: 'Determine raw monthly sales targets needed to cover expenses and hit net profit goals in INR.',
      path: '/tools/sales-target',
      category: 'finance',
      id: 'tool-sales-target',
      icon: '🏁',
    },
    {
      name: 'Currency Converter',
      description: 'Perform live currency exchange rate conversions powered by keyless API base INR.',
      path: '/tools/currency',
      category: 'finance',
      id: 'tool-currency',
      icon: '💱',
    },
    {
      name: 'Retirement Calculator',
      description: 'Project needed retirement corpuses based on inflation, targets, and withdrawals in INR.',
      path: '/tools/retirement',
      category: 'finance',
      id: 'tool-retirement',
      icon: '🏖️',
    },

    // Agency & Freelancer
    {
      name: 'Project Quote Calculator',
      description: 'Outline developmental quote estimates matching page counts and styling hours in INR.',
      path: '/tools/project-quote',
      category: 'agency',
      id: 'tool-project-quote',
      icon: '📝',
    },
    {
      name: 'Agency Pricing Calculator',
      description: 'Build structural agency service pricing models based on client sizing, margins, and efforts in INR.',
      path: '/tools/agency-pricing',
      category: 'agency',
      id: 'tool-agency-pricing',
      icon: '🏢',
    },
    {
      name: 'Hourly Rate Calculator',
      description: 'Formulate target billable hourly rates based on lifestyle expenses and billable hours in INR.',
      path: '/tools/hourly-rate',
      category: 'agency',
      id: 'tool-hourly-rate',
      icon: '⏱️',
    },
    {
      name: 'Proposal Generator',
      description: 'Generate formal project development proposals with PDF print styles.',
      path: '/tools/proposal',
      category: 'agency',
      id: 'tool-proposal',
      icon: '📑',
    },
    {
      name: 'Contract Generator',
      description: 'Build clean independent contractor service agreements with print overrides.',
      path: '/tools/contract',
      category: 'agency',
      id: 'tool-contract',
      icon: '✒️',
    },
    {
      name: 'Client Persona Generator',
      description: 'Generate detailed target ideal customer profiles matching product parameters.',
      path: '/tools/client-persona',
      category: 'agency',
      id: 'tool-client-persona',
      icon: '👥',
    },
    {
      name: 'Invoice Number Generator',
      description: 'Build dynamic sequential, customized alphanumeric invoice invoice reference logs.',
      path: '/tools/invoice-number',
      category: 'agency',
      id: 'tool-invoice-number',
      icon: '🔢',
    },
    {
      name: 'Meeting Agenda Generator',
      description: 'Structure meeting outlines with designated durations and expected outputs.',
      path: '/tools/meeting-agenda',
      category: 'agency',
      id: 'tool-meeting-agenda',
      icon: '📅',
    },
    {
      name: 'Invoice Generator',
      description: 'Create dynamic commercial invoices with print setups and PDF saving in INR.',
      path: '/tools/invoice',
      category: 'agency',
      id: 'tool-invoice',
      icon: '🧾',
    },

    // Startup Tools
    {
      name: 'Startup Valuation Calculator',
      description: 'Project seed valuations using scorecards, margins, and revenues in INR.',
      path: '/tools/startup-valuation',
      category: 'startup',
      id: 'tool-startup-valuation',
      icon: '💎',
    },
    {
      name: 'Burn Rate Calculator',
      description: 'Outline startup burn metrics, remaining runway logs, and color-coded survival warnings in INR.',
      path: '/tools/burn-rate',
      category: 'startup',
      id: 'tool-burn-rate',
      icon: '🔥',
    },
    {
      name: 'Customer Acquisition Cost (CAC)',
      description: 'Evaluate customer acquisition costs based on media ad-spend and new subscriptions in INR.',
      path: '/tools/cac',
      category: 'startup',
      id: 'tool-cac',
      icon: '🧲',
    },
    {
      name: 'Lifetime Value (LTV)',
      description: 'Project lifetime customer values based on transactional volumes and margins in INR.',
      path: '/tools/ltv',
      category: 'startup',
      id: 'tool-ltv',
      icon: '⏳',
    },
    {
      name: 'SWOT Generator',
      description: 'Compile custom SWOT matrix quadrants (Strengths, Weaknesses, Opportunities, Threats).',
      path: '/tools/swot',
      category: 'startup',
      id: 'tool-swot',
      icon: '📐',
    },
    {
      name: 'Business Plan Generator',
      description: 'Generate comprehensive high-converting startup business plan summaries.',
      path: '/tools/business-plan',
      category: 'startup',
      id: 'tool-business-plan',
      icon: '🗺️',
    },
    {
      name: 'Investor Pitch Generator',
      description: 'Create dynamic startup pitch deck summaries (problem, market, solution, ask).',
      path: '/tools/investor-pitch',
      category: 'startup',
      id: 'tool-investor-pitch',
      icon: '🎤',
    },
    {
      name: 'Lean Canvas Generator',
      description: 'Render interactive 9-box business lean canvases with printable templates.',
      path: '/tools/lean-canvas',
      category: 'startup',
      id: 'tool-lean-canvas',
      icon: '🖼️',
    },
    {
      name: 'Business Name Generator',
      description: 'Brainstorm brandable, premium company names with keyword extensions.',
      path: '/tools/business-name',
      category: 'startup',
      id: 'tool-business-name',
      icon: '💡',
    },
    {
      name: 'Domain Name Generator',
      description: 'Suggest name combinations with common top-level domain availability checks.',
      path: '/tools/domain-name',
      category: 'startup',
      id: 'tool-domain-name',
      icon: '🌐',
    },

    // Creator Tools
    {
      name: 'YouTube Title Generator',
      description: 'Generate optimized click-worthy video headlines with curiosity hooks.',
      path: '/tools/youtube-title',
      category: 'creator',
      id: 'tool-youtube-title',
      icon: '🎬',
    },
    {
      name: 'YouTube Tags Generator',
      description: 'Compile optimized tag sequences with single-click clipboard copying.',
      path: '/tools/youtube-tags',
      category: 'creator',
      id: 'tool-youtube-tags',
      icon: '🏷️',
    },
    {
      name: 'Thumbnail Text Generator',
      description: 'Suggest high-converting short text overlays for video graphic covers.',
      path: '/tools/thumbnail-text',
      category: 'creator',
      id: 'tool-thumbnail-text',
      icon: '🎨',
    },
    {
      name: 'Instagram Caption Generator',
      description: 'Create styled post captions complete with formatting and hashtags.',
      path: '/tools/instagram-caption',
      category: 'creator',
      id: 'tool-instagram-caption',
      icon: '📸',
    },
    {
      name: 'Hashtags Generator',
      description: 'Compile tags for social media posts based on target keyword niches.',
      path: '/tools/hashtags',
      category: 'creator',
      id: 'tool-hashtags',
      icon: '井',
    },
    {
      name: 'Content Idea Generator',
      description: 'Suggest structured content concepts and series ideas based on focus keywords.',
      path: '/tools/content-ideas',
      category: 'creator',
      id: 'tool-content-ideas',
      icon: '💡',
    },
    {
      name: 'Blog Title Generator',
      description: 'Suggest SEO-friendly blog headlines and topic hooks.',
      path: '/tools/blog-title',
      category: 'creator',
      id: 'tool-blog-title',
      icon: '✒️',
    },
    {
      name: 'Blog Outline Generator',
      description: 'Structure comprehensive blog posts into complete heading outlines.',
      path: '/tools/blog-outline',
      category: 'creator',
      id: 'tool-blog-outline',
      icon: '📋',
    },
    {
      name: 'YouTube Earnings',
      description: 'Estimate daily/monthly revenue potentials from views and RPM scales in INR.',
      path: '/tools/youtube-earnings',
      category: 'creator',
      id: 'tool-youtube-earnings',
      icon: '🎥',
    },
    {
      name: 'Social Media Bio Gen',
      description: 'Generate custom social profiles for X/Twitter, Instagram, and LinkedIn.',
      path: '/tools/social-bio',
      category: 'creator',
      id: 'tool-social-bio',
      icon: '👤',
    },

    // Developer Utilities
    {
      name: 'JSON Formatter',
      description: 'Beautify, format, and validate raw JSON snippets with error outputs.',
      path: '/tools/json',
      category: 'developer',
      id: 'tool-json',
      icon: '🛠️',
    },
    {
      name: 'JSON Validator',
      description: 'Validate JSON structures and catch parsing errors with line indicators.',
      path: '/tools/json-validator',
      category: 'developer',
      id: 'tool-json-validator',
      icon: '🔍',
    },
    {
      name: 'Base64 Encoder / Decoder',
      description: 'Encode plain text strings to Base64 formats and decode them back safely.',
      path: '/tools/base64',
      category: 'developer',
      id: 'tool-base64',
      icon: '🔢',
    },
    {
      name: 'UUID Generator',
      description: 'Generate single or bulk secure RFC4122 Version 4 UUIDs.',
      path: '/tools/uuid',
      category: 'developer',
      id: 'tool-uuid',
      icon: '🆔',
    },
    {
      name: 'API Tester',
      description: 'Execute sandbox API client requests (GET, POST, PUT, DELETE) and review response status.',
      path: '/tools/api-tester',
      category: 'developer',
      id: 'tool-api-tester',
      icon: '🌐',
    },
    {
      name: 'Regex Tester',
      description: 'Match expressions against sample texts with live highlighted matches.',
      path: '/tools/regex',
      category: 'developer',
      id: 'tool-regex',
      icon: '🧪',
    },
    {
      name: 'Meta Tag Generator',
      description: 'Build optimized SEO header elements complete with active page previews.',
      path: '/tools/meta-tags',
      category: 'developer',
      id: 'tool-meta-tags',
      icon: '🏷️',
    },
    {
      name: 'Robots.txt Generator',
      description: 'Generate crawl-compliant robots.txt templates.',
      path: '/tools/robots',
      category: 'developer',
      id: 'tool-robots',
      icon: '🤖',
    },
    {
      name: 'Password Generator',
      description: 'Create customizable, cryptographically strong passwords locally.',
      path: '/tools/password',
      category: 'developer',
      id: 'tool-password',
      icon: '🔑',
    },

    // General Utilities
    {
      name: 'Age Calculator',
      description: 'Calculate precise age profiles spanning years, months, weeks, and days.',
      path: '/tools/age',
      category: 'utility',
      id: 'tool-age',
      icon: '👶',
    },
    {
      name: 'Date Difference Calculator',
      description: 'Measure elapsed duration gaps between two calendar dates.',
      path: '/tools/date-difference',
      category: 'utility',
      id: 'tool-date-difference',
      icon: '📆',
    },
    {
      name: 'Countdown Timer',
      description: 'Set custom timer limits with dynamic visual rings.',
      path: '/tools/countdown',
      category: 'utility',
      id: 'tool-countdown',
      icon: '⏲️',
    },
    {
      name: 'Unit Converter',
      description: 'Convert length, weight, area, and temperature values.',
      path: '/tools/unit-converter',
      category: 'utility',
      id: 'tool-unit-converter',
      icon: '⚖️',
    },
    {
      name: 'Percentage Calculator',
      description: 'Solve standard percentage questions.',
      path: '/tools/percentage',
      category: 'utility',
      id: 'tool-percentage',
      icon: '➗',
    },
    {
      name: 'Random Number Generator',
      description: 'Draw random numbers with bounds, sorting, and duplicate filters.',
      path: '/tools/random-number',
      category: 'utility',
      id: 'tool-random-number',
      icon: '🎲',
    },
    {
      name: 'Username Generator',
      description: 'Generate customizable personal or brand usernames based on keywords.',
      path: '/tools/username',
      category: 'utility',
      id: 'tool-username',
      icon: '🏷️',
    },
    {
      name: 'Username Availability Checker',
      description: 'Simulate profile name availability searches against top social hubs.',
      path: '/tools/username-checker',
      category: 'utility',
      id: 'tool-username-checker',
      icon: '✔️',
    },
    {
      name: 'QR Code Generator',
      description: 'Generate customizable high-quality vector QR codes.',
      path: '/tools/qr-code',
      category: 'utility',
      id: 'tool-qr-code',
      icon: '📱',
    },
    {
      name: 'BMI Calculator',
      description: 'Compute body mass indexes complete with dynamic health statuses.',
      path: '/tools/bmi',
      category: 'utility',
      id: 'tool-bmi',
      icon: '⚖️',
    },
    {
      name: 'Tip Calculator',
      description: 'Split restaurant checks and tip portions dynamically in INR.',
      path: '/tools/tip',
      category: 'utility',
      id: 'tool-tip',
      icon: '💵',
    },

    // E-Commerce Tools
    {
      name: 'Shipping Cost Calculator',
      description: 'Project packaging shipping costs based on volumetric weights and regional fuel slab fees in INR.',
      path: '/tools/shipping-cost',
      category: 'ecommerce',
      id: 'tool-shipping-cost',
      icon: '🚚',
    },
    {
      name: 'Product Pricing Calculator',
      description: 'Recommend optimal item pricing scales, factoring in target markup margins in INR.',
      path: '/tools/product-pricing',
      category: 'ecommerce',
      id: 'tool-product-pricing',
      icon: '🏷️',
    },
    {
      name: 'Marketplace Fee Calculator',
      description: 'Track payout cuts, commission metrics, and gateway processing rates in INR.',
      path: '/tools/marketplace-fee',
      category: 'ecommerce',
      id: 'tool-marketplace-fee',
      icon: '🧾',
    },
    {
      name: 'Amazon Profit Calculator',
      description: 'Estimate Amazon FBA margins from referral and storage structures in INR.',
      path: '/tools/amazon-profit',
      category: 'ecommerce',
      id: 'tool-amazon-profit',
      icon: '📦',
    },
    {
      name: 'Meesho Profit Calculator',
      description: 'Calculate Meesho payouts including zero commissions and shipping return logs in INR.',
      path: '/tools/meesho-profit',
      category: 'ecommerce',
      id: 'tool-meesho-profit',
      icon: '👗',
    },
    {
      name: 'Return Rate Calculator',
      description: 'Project business profit adjustments from reverse logistics rates in INR.',
      path: '/tools/return-rate',
      category: 'ecommerce',
      id: 'tool-return-rate',
      icon: '🔄',
    },
    {
      name: 'Inventory Calculator',
      description: 'Evaluate optimal inventory turn rates, target safety thresholds, and reorder levels.',
      path: '/tools/inventory',
      category: 'ecommerce',
      id: 'tool-inventory',
      icon: '🗄️',
    },
    {
      name: 'SKU Generator',
      description: 'Compile formatted inventory SKU tags based on product specifications.',
      path: '/tools/sku-generator',
      category: 'ecommerce',
      id: 'tool-sku-generator',
      icon: '🔖',
    },
    {
      name: 'Restaurant Food Cost',
      description: 'Determine dynamic menu plate margins and pricing guidelines in INR.',
      path: '/tools/restaurant-food-cost',
      category: 'ecommerce',
      id: 'tool-restaurant-food-cost',
      icon: '🍽️',
    },
    {
      name: 'Website Cost Calculator',
      description: 'Estimate custom web design fees based on features in INR.',
      path: '/tools/website-cost',
      category: 'ecommerce',
      id: 'tool-website-cost',
      icon: '🌐',
    },
    {
      name: 'Privacy Policy Generator',
      description: 'Generate dynamic professional privacy policies.',
      path: '/tools/privacy-policy',
      category: 'ecommerce',
      id: 'tool-privacy-policy',
      icon: '📄',
    },
  ];

  // Filtering Logic
  const filteredTools = tools.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || tool.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header section */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4" id="tools-back-to-home">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-3 text-slate-950" id="all-tools-directory-title">
            All Utilities Directory
          </h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-semibold mb-8">
            Access our complete ecosystem of 78 specialized, secure, and client-side calculators, templates, and encoders.
          </p>

          {/* Directory Search Panel */}
          <div className="max-w-xl mx-auto">
            <div className="relative flex items-center bg-white border border-slate-200 focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-50 rounded-2xl shadow-md transition-all p-1">
              <span className="pl-4 text-slate-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                id="directory-search-bar"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Instant filter by tool name, description keyword..."
                className="w-full px-4 py-3 text-slate-800 placeholder-slate-400 bg-transparent border-none outline-none font-bold text-sm sm:text-base"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="pr-4 text-xs font-black text-slate-400 hover:text-slate-900 cursor-pointer"
                >
                  CLEAR
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Directory Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
        {/* Category Toggles */}
        <div className="flex flex-wrap justify-center gap-2 border-b border-slate-100 pb-5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-50 text-slate-500 border border-slate-100 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Tools Results Grid */}
        {filteredTools.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <svg className="w-16 h-16 mx-auto mb-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="font-extrabold text-lg text-slate-700">No calculators found</p>
            <p className="text-sm mt-1">Try resetting the category filter or searching for another term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTools.map((tool) => (
              <Link
                key={tool.path}
                href={tool.path}
                id={tool.id}
                className="bg-white border border-slate-100 hover:border-blue-100 p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 bg-slate-50 group-hover:bg-blue-600 rounded-xl flex items-center justify-center mb-6 transition-colors duration-200 text-xl">
                    <span className="group-hover:scale-110 transition-transform duration-200">
                      {tool.icon}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-950 mb-2 group-hover:text-blue-600 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 font-semibold">
                    {tool.description}
                  </p>
                </div>
                <div className="flex items-center text-xs font-black text-blue-600 uppercase tracking-widest">
                  Open Tool
                  <svg className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function Tools() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    }>
      <ToolsCatalog />
    </Suspense>
  );
}
