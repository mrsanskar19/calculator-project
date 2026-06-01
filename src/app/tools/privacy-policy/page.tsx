'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function PrivacyPolicyGenerator() {
  const [company, setCompany] = useState('Calculix');
  const [websiteUrl, setWebsiteUrl] = useState('https://CALCULIX.sanskarut.qzz.io');
  const [email, setEmail] = useState('support@sanskarut.qzz.io');
  const [policyText, setPolicyText] = useState('');
  const [copied, setCopied] = useState(false);

  const generatePolicy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !websiteUrl.trim() || !email.trim()) return;

    const companyName = company.trim();
    const url = websiteUrl.trim();
    const contactEmail = email.trim();

    const policy = `PRIVACY POLICY FOR ${companyName.toUpperCase()}

Effective Date: June 1, 2026

At ${companyName}, accessible from ${url}, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by ${companyName} and how we use it.

1. INFORMATION WE COLLECT
We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products, when you participate in activities on the Website or otherwise when you contact us. The personal information we collect may include: name, email address, contact data, and inputs provided to our calculators.

2. HOW WE USE YOUR INFORMATION
We use the information we collect or receive:
- To facilitate account creation and logon process.
- To send administrative information to you.
- To respond to user inquiries and offer support.
- To run and optimize our calculations algorithms.

3. LOG FILES
${companyName} follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this as part of hosting services' analytics. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.

4. COOKIES AND WEB BEACONS
Like any other website, ${companyName} uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content.

5. CONTACT US
If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at: ${contactEmail}.`;

    setPolicyText(policy);
  };

  const copyToClipboard = () => {
    if (!policyText) return;
    navigator.clipboard.writeText(policyText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-400 hover:underline mb-4">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="privacy-policy-generator-title">Privacy Policy Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Create standardized professional legal policies for websites, applications, and businesses under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Controls */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg md:col-span-1">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Enter Details</h2>
            
            <form onSubmit={generatePolicy} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Company / Site Name</label>
                <input
                  type="text"
                  id="policy-input-company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. Taken Idea"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Website URL</label>
                <input
                  type="url"
                  id="policy-input-url"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="https://example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Contact Email</label>
                <input
                  type="email"
                  id="policy-input-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="support@example.com"
                  required
                />
              </div>

              <button
                type="submit"
                id="policy-submit-btn"
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer text-sm"
              >
                Generate Privacy Policy
              </button>
            </form>
          </div>

          {/* Policy Text Area */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg md:col-span-2 min-h-[350px]">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Your Privacy Policy</h2>
            {!policyText ? (
              <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                <svg className="w-12 h-12 mb-4 opacity-40 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="font-bold text-slate-700">Awaiting Generation</p>
                <p className="text-sm text-slate-500 font-medium">Input your company details and click generate above.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-slate-50 p-6 rounded-2xl shadow-inner border border-slate-100 max-h-[400px] overflow-y-auto">
                  <pre className="font-sans text-xs whitespace-pre-wrap text-slate-800 leading-relaxed font-medium">
                    {policyText}
                  </pre>
                </div>

                <button
                  onClick={copyToClipboard}
                  className={`w-full py-3 font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer text-sm ${
                    copied ? 'bg-emerald-600 text-white shadow-sm' : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {copied ? (
                    <>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                      Copied to Clipboard!
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                      Copy Policy Draft
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
