import React from 'react';
import Link from 'next/link';

export default function Home() {
  const tools = [
    {
      name: 'BMI Calculator',
      description: 'Compute Body Mass Index (BMI) and read personalized fitness guidelines instantly.',
      path: '/tools/bmi',
      id: 'tool-card-bmi',
      icon: (
        <svg className="w-8 h-8 text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
    },
    {
      name: 'Tip Calculator',
      description: 'Split bills, compute tip percentages, and allocate shares amongst dining guests.',
      path: '/tools/tip',
      id: 'tool-card-tip',
      icon: (
        <svg className="w-8 h-8 text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      name: 'Investment Calculator',
      description: 'Simulate monthly SIPs and lump-sum compounded returns with responsive charting.',
      path: '/tools/investment',
      id: 'tool-card-investment',
      icon: (
        <svg className="w-8 h-8 text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    {
      name: 'EMI Calculator',
      description: 'Project mortgage or loan EMIs, interest breakdowns, and amortization lists.',
      path: '/tools/emi',
      id: 'tool-card-emi',
      icon: (
        <svg className="w-8 h-8 text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      name: 'Income Tax Calculator',
      description: 'Estimate annual progressive tax slabs liabilities and claim key standard deductions.',
      path: '/tools/tax',
      id: 'tool-card-tax',
      icon: (
        <svg className="w-8 h-8 text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 14l2-2 4 4m0-7l-2 2-4-4M3 12l2 2 4-4m0 7l2 2 4-4" />
        </svg>
      ),
    },
    {
      name: 'Profit Calculator',
      description: 'Compute markups, gross margins, revenues, and Break-Even costs seamlessly.',
      path: '/tools/profit',
      id: 'tool-card-profit',
      icon: (
        <svg className="w-8 h-8 text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
        </svg>
      ),
    },
    {
      name: 'Password Generator',
      description: 'Generate high-strength randomized passwords with multiple filtering rules.',
      path: '/tools/password',
      id: 'tool-card-password',
      icon: (
        <svg className="w-8 h-8 text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m-5-3a5 5 0 11-5 5 5 5 0 015-5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 19l-4-4m0-7A7 7 0 111 8a7 7 0 0114 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-[#0a192f]">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#0a192f] via-[#0d223f] to-[#172a45] text-white py-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden border-b border-[#172a45]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#172a45] via-[#0a192f] to-[#0a192f] opacity-80 z-0"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-[#0a192f] inline-block mb-6 shadow-lg">
            Taken Idea Utilities
          </span>
          {/* Single H1 on Page */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6" id="main-landing-title">
            Taken Idea <span className="text-blue-400">Calculators</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Welcome to Taken Idea, the premium web suite hosting professional-grade financial, mathematical, and health utilities. Fast, precise, and visual.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="#calculators" className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-center rounded-xl shadow-lg transition-all duration-200" id="btn-explore-tools">
              Explore Tools
            </a>
            <Link href="/about" className="w-full sm:w-auto px-8 py-3.5 border-2 border-white/80 hover:border-white hover:bg-white hover:text-[#0a192f] text-white font-bold text-center rounded-xl transition-all duration-200" id="btn-learn-more">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Grid List of Tools */}
      <section id="calculators" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full scroll-mt-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0a192f]">
            Interactive Web Utilities
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Choose a calculator below to get instant results, breakdowns, and customized recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool) => (
            <Link
              key={tool.path}
              href={tool.path}
              id={tool.id}
              className="bg-white border border-slate-100 p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200">
                  {tool.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0a192f] mb-3 group-hover:text-blue-600 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {tool.description}
                </p>
              </div>
              <div className="flex items-center text-sm font-bold text-blue-600">
                Open Utility
                <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Pillars Section */}
      <section className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-[#0a192f]">Why Professionals Choose Taken Idea</h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Engineered with modern algorithms to guarantee extreme speed and accurate figures.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-blue-600 mb-4 font-bold text-lg">01. Dynamic Rendering</div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Watch calculations update dynamically as you drag sliders or change parameters. No page reloads needed.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-blue-600 mb-4 font-bold text-lg">02. Progressive Algorithms</div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Calculations strictly follow standard government slabs (for Tax), mathematical definitions (for EMI), and safety scales (for BMI).
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-blue-600 mb-4 font-bold text-lg">03. Responsive Layouts</div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Fully engineered to look beautiful and perform fluidly on mobile screens, tablets, and massive displays alike.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
