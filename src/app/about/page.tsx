import React from 'react';
import Link from 'next/link';

export default function About() {
  const services = [
    { name: 'Website Development', desc: 'Custom, blazing-fast responsive websites optimized for SEO and modern browser interfaces.' },
    { name: 'Web Applications & SaaS', desc: 'Scalable cloud software, business management portals, and high-fidelity utility tools.' },
    { name: 'E-Commerce Solutions', desc: 'Premium custom online shops, payment gateways, and profit-tracking logistics integrations.' },
    { name: 'Business Automation', desc: 'Streamlined automation routines, API pipelines, and custom workflows to eliminate manual overhead.' },
    { name: 'AI-Powered Solutions', desc: 'Smart vector indexing, large language model completions, and interactive AI widgets.' },
    { name: 'UI/UX Design', desc: 'Stunning user-centered visual systems, detailed wireframes, and modern interactive designs.' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Page Header */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-blue-50 text-blue-600 inline-block mb-4 shadow-sm border border-blue-100">
            About Our Parent Agency
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 text-slate-950" id="about-us-title">
            Sanskarut Tech Agency
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-semibold">
            Building High-Performance Digital Solutions for the Future.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Main Story (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-16 w-16 relative overflow-hidden rounded-2xl shadow-md border border-slate-100 flex-shrink-0">
                <img
                  src="/logo.jpg"
                  alt="Sanskarut Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-slate-950 leading-tight">Our Mission & Vision</h2>
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Creators of Calculix</p>
              </div>
            </div>
            
            <p className="text-slate-600 mb-5 leading-relaxed font-medium">
              Sanskarut Tech Agency is a modern digital solutions team focused on building high-performance websites, web applications, business tools, calculators, generators, e-commerce platforms, and custom software solutions.
            </p>
            <p className="text-slate-600 mb-5 leading-relaxed font-medium">
              Our mission is to help startups, businesses, students, and creators establish a strong digital presence through innovative, scalable, and user-friendly technology. Every project is designed with performance, security, and growth in mind.
            </p>
            <p className="text-slate-600 mb-6 leading-relaxed font-medium">
              Calculix was engineered by our team as a public catalog demonstrating precision client-side web utility engineering—providing instant, keyless, and secure productivity calculators for professionals globally.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/" className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all duration-200" id="btn-about-back-home">
                Explore All 78 Tools
              </Link>
              <a
                href="https://sanskarut.qzz.io"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-bold rounded-xl border border-slate-200 shadow-sm transition-all duration-200 inline-flex items-center gap-1.5"
              >
                Visit Official Website
                <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Details Sidebar (5 cols) */}
          <div className="lg:col-span-5 bg-white p-8 rounded-2xl border border-slate-100 shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3 uppercase tracking-wider">
              Agency Contact Details
            </h3>

            <div className="space-y-4 font-semibold text-slate-700 text-sm">
              <div className="flex items-start gap-3">
                <span className="text-xl">🌐</span>
                <div>
                  <h4 className="font-bold text-slate-950 mb-0.5">Website</h4>
                  <a href="https://sanskarut.qzz.io" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                    https://sanskarut.qzz.io
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-xl">📧</span>
                <div>
                  <h4 className="font-bold text-slate-950 mb-0.5">Support Email</h4>
                  <a href="mailto:support@sanskarut.qzz.io" className="text-blue-600 hover:underline">
                    support@sanskarut.qzz.io
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-xl">🚀</span>
                <div>
                  <h4 className="font-bold text-slate-950 mb-0.5">Core Offerings</h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed font-semibold">
                    Website Development, Web Applications, E-Commerce, SaaS Development, AI Integrations, UI/UX Design, and Technical Consulting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid Section */}
        <div className="border-t border-slate-100 pt-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-950 mb-2">Our Specialized Expertise</h3>
            <p className="text-slate-500 text-sm sm:text-base font-semibold">
              Delivering secure, growth-oriented digital software for global clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-100 hover:border-blue-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white flex items-center justify-center font-bold text-sm mb-4 transition-colors duration-200">
                  {idx + 1}
                </div>
                <h4 className="font-bold text-slate-950 text-base mb-2 group-hover:text-blue-600 transition-colors">
                  {svc.name}
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
