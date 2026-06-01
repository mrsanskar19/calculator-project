'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function InvestorPitchGenerator() {
  const [companyName, setCompanyName] = useState<string>('Apex Automations');
  const [elevatorPitch, setElevatorPitch] = useState<string>('Freeing up developers by automating cloud deployment cycles at fraction of cost.');
  const [problem, setProblem] = useState<string>('Developers waste 10+ hours weekly on redundant server config scripts and complex cloud dashboards.');
  const [solution, setSolution] = useState<string>('One-click deploy integrations that hook to GitHub and optimize server loads automatically.');
  const [marketSize, setMarketSize] = useState<string>('TAM: ₹12,000 Crore; SAM: ₹1,500 Crore (Indian B2B SaaS segment).');
  const [revenueModel, setRevenueModel] = useState<string>('Monthly subscription plan of ₹1,499 per seat + high-enterprise annual support tiers.');
  const [askAmount, setAskAmount] = useState<string>('₹4,00,00,000 (4 Crores) for 18 months runway and scaling sales teams.');

  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [presentationMode, setPresentationMode] = useState<boolean>(false);

  const slides = [
    {
      title: 'Vision & Mission',
      subtitle: companyName,
      body: elevatorPitch,
    },
    {
      title: 'The Problem',
      subtitle: 'Market Pain Point',
      body: problem,
    },
    {
      title: 'Our Solution',
      subtitle: 'Secret Sauce',
      body: solution,
    },
    {
      title: 'Market Size & Potential',
      subtitle: 'Target Addressable Market (TAM)',
      body: marketSize,
    },
    {
      title: 'Business Revenue Model',
      subtitle: 'How We Make Money',
      body: revenueModel,
    },
    {
      title: 'The Ask / Funding Request',
      subtitle: 'Capital Structure',
      body: askAmount,
    },
  ];

  const handleNext = () => {
    setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  return (
    <div className={`flex flex-col min-h-screen ${presentationMode ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'} animate-fade-in print:bg-white print:text-black`}>
      {/* Header Banner - Hidden in presentation and print */}
      {!presentationMode && (
        <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden print:hidden">
          <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
          <div className="max-w-4xl mx-auto relative z-10">
            <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
              &larr; Back to Directory
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Investor Pitch Deck Builder</h1>
            <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
              Create and present investor-ready pitch decks outlining problems, solutions, TAM, and financial asks in INR (₹).
            </p>
          </div>
        </section>
      )}

      {/* Main Body */}
      <section className={`py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1 ${presentationMode ? 'max-w-4xl py-24' : ''}`}>
        
        {/* Toggle presentation controls */}
        {!presentationMode ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left Inputs */}
            <div className="lg:col-span-1 bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-4 print:hidden">
              <h2 className="text-lg font-bold text-slate-950">Pitch Parameters</h2>
              
              <div className="space-y-4 text-xs font-semibold text-slate-700">
                <div>
                  <label className="block mb-1">Company Name</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block mb-1">Elevator Vision</label>
                  <input
                    type="text"
                    id="pitch-input-vision"
                    value={elevatorPitch}
                    onChange={(e) => setElevatorPitch(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block mb-1">The Problem</label>
                  <textarea
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl h-16"
                  />
                </div>
                <div>
                  <label className="block mb-1">The Solution</label>
                  <textarea
                    value={solution}
                    onChange={(e) => setSolution(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl h-16"
                  />
                </div>
                <div>
                  <label className="block mb-1">Market TAM / SOM</label>
                  <input
                    type="text"
                    value={marketSize}
                    onChange={(e) => setMarketSize(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block mb-1">Business Model</label>
                  <input
                    type="text"
                    value={revenueModel}
                    onChange={(e) => setRevenueModel(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block mb-1">Capital Ask (₹)</label>
                  <input
                    type="text"
                    value={askAmount}
                    onChange={(e) => setAskAmount(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Slide Previewer */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center print:hidden">
                <span className="text-xs font-black uppercase tracking-wider text-slate-400">Slide {currentSlide + 1} of {slides.length}</span>
                <button
                  type="button"
                  id="pitch-button-present"
                  onClick={() => setPresentationMode(true)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-md cursor-pointer"
                >
                  Enter Presentation Mode
                </button>
              </div>

              {/* The Slide Canvas */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 sm:p-16 text-center text-white aspect-[16/9] flex flex-col justify-center relative shadow-2xl overflow-hidden print:bg-white print:text-black print:border-none print:shadow-none">
                <div className="space-y-4 z-10">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400 block">{slides[currentSlide].subtitle}</span>
                  <h3 className="text-2xl sm:text-3xl font-black">{slides[currentSlide].title}</h3>
                  <p className="text-sm sm:text-lg max-w-xl mx-auto text-slate-300 font-medium leading-relaxed print:text-slate-700">
                    {slides[currentSlide].body}
                  </p>
                </div>
                
                {/* Visual watermark */}
                <div className="absolute right-4 bottom-4 text-[9px] font-black text-slate-700 font-mono tracking-widest uppercase">
                  {companyName} PITCH
                </div>
              </div>

              {/* Slide controls */}
              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  &larr; Prev Slide
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  Next Slide &rarr;
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Presentation Mode Canvas */
          <div className="space-y-8 animate-fade-in text-center flex flex-col items-center justify-center">
            
            {/* The Huge Slide */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 sm:p-24 text-white w-full aspect-[16/9] flex flex-col justify-center relative shadow-2xl overflow-hidden">
              <div className="space-y-6">
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-blue-400 block">{slides[currentSlide].subtitle}</span>
                <h3 className="text-3xl sm:text-5xl font-black">{slides[currentSlide].title}</h3>
                <p className="text-base sm:text-2xl max-w-2xl mx-auto text-slate-300 font-medium leading-relaxed">
                  {slides[currentSlide].body}
                </p>
              </div>
              <div className="absolute right-8 bottom-8 text-xs font-black text-slate-700 font-mono tracking-widest uppercase">
                {companyName} INVESTOR DECK
              </div>
            </div>

            {/* Presentation Controls */}
            <div className="flex gap-4 items-center">
              <button
                type="button"
                onClick={handlePrev}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-sm transition-all"
              >
                &larr; Prev
              </button>
              <span className="text-xs font-bold text-slate-500">Slide {currentSlide + 1} / {slides.length}</span>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-sm transition-all"
              >
                Next &rarr;
              </button>
              <button
                type="button"
                onClick={() => setPresentationMode(false)}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all ml-4"
              >
                Exit Presentation Mode
              </button>
            </div>

          </div>
        )}

      </section>
    </div>
  );
}
