import React from 'react';
import Link from 'next/link';

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-[#0a192f]">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#0a192f] via-[#0d223f] to-[#172a45] text-white py-20 px-4 sm:px-6 lg:px-8 text-center relative border-b border-[#172a45]">
        <div className="max-w-4xl mx-auto relative z-10">
          {/* Single H1 on Page */}
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4" id="about-us-title">About Taken Idea</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Discover our mission to engineer precision calculations wrapped in stunning modern design.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f] mb-6">Our Vision</h2>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Calculations are fundamental to decision-making. Whether determining your health progress via BMI, scheduling a home loan payment through EMI, planning for retirement with compound investments, or generating a bulletproof password, precision and speed are vital.
            </p>
            <p className="text-slate-600 mb-6 leading-relaxed">
              We realized that most online tools were outdated, cluttered with disruptive ads, and lacked responsive visual layouts. Taken Idea was created to solve this: providing ad-free, high-speed, dynamic tools designed with a gorgeous aesthetic.
            </p>
            <div className="mt-8 flex justify-start">
              <Link href="/" className="px-6 py-3 bg-[#0a192f] hover:bg-[#172a45] text-white font-bold rounded-xl shadow-md transition-colors duration-200" id="btn-about-back-home">
                Back to Home
              </Link>
            </div>
          </div>
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-100 shadow-lg space-y-6">
            <h3 className="text-lg font-bold text-[#0a192f] border-b border-slate-100 pb-3">Core Pillars</h3>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">1</div>
              <div>
                <h4 className="font-bold text-[#0a192f]">Accuracy & Integrity</h4>
                <p className="text-sm text-slate-500 mt-1">Every formula is tested against official standards and mathematical research papers.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">2</div>
              <div>
                <h4 className="font-bold text-[#0a192f]">Modern Aesthetics</h4>
                <p className="text-sm text-slate-500 mt-1">Utilizing clear typography, white and navy premium colors, and responsive visual charts.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">3</div>
              <div>
                <h4 className="font-bold text-[#0a192f]">Privacy Oriented</h4>
                <p className="text-sm text-slate-500 mt-1">All computations take place directly inside your browser. No personal financial data ever leaves your device.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
