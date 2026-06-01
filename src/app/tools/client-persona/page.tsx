'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ClientPersonaGenerator() {
  const [name, setName] = useState<string>('Vikram Shah');
  const [role, setRole] = useState<string>('Chief Technology Officer (CTO)');
  const [age, setAge] = useState<number>(38);
  const [industry, setIndustry] = useState<string>('SaaS / Cloud Tech');
  const [companySize, setCompanySize] = useState<string>('50 - 200 Employees');
  const [goals, setGoals] = useState<string>('Automating server deployment workflows; Reducing API latencies across legacy client platforms.');
  const [painPoints, setPainPoints] = useState<string>('High cloud billing costs; Lack of internal skilled React/Next.js engineers.');
  const [objections, setObjections] = useState<string>('Security protocols in external APIs; High initial integration labor cost.');
  
  const [linkedInPower, setLinkedInPower] = useState<number>(85);
  const [emailPower, setEmailPower] = useState<number>(90);
  const [eventsPower, setEventsPower] = useState<number>(50);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in print:bg-white print:text-black">
      {/* Header Banner - Hidden during Print */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden print:hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Client Persona Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Formulate high-fidelity target customer profiles and buyer persona avatars for your sales and product strategies.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Controls Panel - Hidden during Print */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg space-y-5 print:hidden">
            <h2 className="text-xl font-bold text-slate-950">Persona Details</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Persona Name</label>
                <input
                  type="text"
                  id="persona-input-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Role / Job Title</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Math.max(1, parseInt(e.target.value) || 0))}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Industry</label>
                  <input
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Company Size</label>
                <input
                  type="text"
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Core Goals</label>
                <textarea
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 h-20 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Main Pain Points</label>
                <textarea
                  value={painPoints}
                  onChange={(e) => setPainPoints(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 h-20 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Preferred Channels (%)</label>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-bold">Email: {emailPower}%</span>
                    <input type="range" min="0" max="100" value={emailPower} onChange={(e) => setEmailPower(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                  </div>
                  <div>
                    <span className="font-bold">LinkedIn: {linkedInPower}%</span>
                    <input type="range" min="0" max="100" value={linkedInPower} onChange={(e) => setLinkedInPower(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Card Canvas Preview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center print:hidden">
              <span className="text-xs font-black uppercase tracking-wider text-slate-400">Persona Profile View</span>
              <button
                type="button"
                id="persona-button-download"
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print Profile / Save PDF
              </button>
            </div>

            {/* Persona card block */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden print:border-none print:shadow-none">
              <div className="bg-slate-50 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 border-b border-slate-100">
                {/* Visual Avatar */}
                <div className="w-20 h-20 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-black flex-shrink-0">
                  {name.charAt(0)}
                </div>
                <div className="text-center sm:text-left space-y-1">
                  <h3 className="text-xl font-extrabold text-slate-900">{name}</h3>
                  <div className="text-xs text-blue-600 font-bold tracking-wide uppercase">{role}</div>
                  <div className="text-xs text-slate-400 font-medium">{industry} • {companySize} • Age {age}</div>
                </div>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-slate-600">
                {/* Left col */}
                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-xl">
                    <span className="font-bold text-slate-900 uppercase tracking-wider block mb-1">Core Goals & Needs</span>
                    <p className="font-medium">{goals}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl">
                    <span className="font-bold text-slate-900 uppercase tracking-wider block mb-1">Pain Points</span>
                    <p className="font-medium">{painPoints}</p>
                  </div>
                </div>

                {/* Right col */}
                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-xl">
                    <span className="font-bold text-slate-900 uppercase tracking-wider block mb-1">Buying Objections</span>
                    <p className="font-medium">{objections}</p>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl space-y-3">
                    <span className="font-bold text-slate-900 uppercase tracking-wider block">Communication Channels</span>
                    <div className="space-y-2 font-medium">
                      <div>
                        <div className="flex justify-between mb-1 text-[10px]">
                          <span>Email Engagement</span>
                          <span className="font-bold text-blue-600">{emailPower}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 rounded-full">
                          <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${emailPower}%` }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1 text-[10px]">
                          <span>LinkedIn Professional Network</span>
                          <span className="font-bold text-blue-600">{linkedInPower}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 rounded-full">
                          <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${linkedInPower}%` }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
