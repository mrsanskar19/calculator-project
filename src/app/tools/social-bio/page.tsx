'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function SocialBioGenerator() {
  const [role, setRole] = useState('Full Stack Software Engineer');
  const [tone, setTone] = useState<'professional' | 'creative' | 'funny' | 'tech'>('tech');
  const [platform, setPlatform] = useState<'x' | 'linkedin' | 'instagram'>('linkedin');
  const [generatedBios, setGeneratedBios] = useState<string[]>([]);
  const [copiedBio, setCopiedBio] = useState<string | null>(null);

  const generateBios = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role.trim()) return;

    const base = role.trim();
    let biosPool: string[] = [];

    if (platform === 'linkedin') {
      if (tone === 'professional') {
        biosPool = [
          `Results-driven ${base} with a passion for designing scalable software architectures and leading high-performing teams. Let's connect!`,
          `Experienced ${base} focused on building responsive, highly functional user experiences and robust database architectures.`,
          `${base} dedicated to driving business growth through technical innovation, clear code structures, and comprehensive systems integrations.`,
        ];
      } else if (tone === 'tech') {
        biosPool = [
          `${base} specializing in React, Next.js, and TypeScript. Engineering high-performance products and scaling infrastructure.`,
          `Obsessed with building clean code and optimizing microservices. ${base} solving complex computing challenges.`,
          `Building the future of software, one commit at a time. ${base} pushing structural algorithms to production.`,
        ];
      } else {
        biosPool = [
          `An unconventional ${base} turning complex ideas into simple, elegant digital systems. 🚀`,
          `Breaking code, building systems, and drinking too much coffee. Passionate ${base} pushing creative boundaries.`,
          `Curious developer, problem-solver, and ${base}. Helping startups launch dynamic web suites.`,
        ];
      }
    } else if (platform === 'x') {
      if (tone === 'funny') {
        biosPool = [
          `Certified ${base} | 90% caffeine, 10% clean code | Coding bugs into features since day one. ☕`,
          `I write code that works on my machine. ${base} seeking a machine that matches production. 💻`,
          `Translating coffee into software. ${base} obsessed with tabs vs spaces debates.`,
        ];
      } else if (tone === 'tech') {
        biosPool = [
          `${base} building SaaS portals | React, Node, AWS | Pushing code directly to main. 🛠️`,
          `Building Calculix, an open calculators suite | ${base} optimized for speed. 🚀`,
          `Web architect & ${base} | Focused on performance, SEO, and static compilation. ⚡`,
        ];
      } else {
        biosPool = [
          `Designing systems & writing clean files. ${base} making structural growth curves simple.`,
          `Passionate ${base} | Creative developer translating ideas into code. Let's build!`,
          `Helping startups construct scalable digital platforms as a ${base}. 🌐`,
        ];
      }
    } else {
      // Instagram
      biosPool = [
        `✨ ${base}\n💻 Designing simple digital experiences\n📍 Based in Tech Hub\n🚀 Building Calculix suite!`,
        `Creative Developer & ${base} 💡\n⚡ Scaling web systems with pure Tailwind\n☕ Powered by clean code & robust design\n👇 Connect with me!`,
        `🌿 Life in loops & lines of code\n🎨 ${base} blending UX/UI design with scalable engines\n✨ Constructing digital portals\n📬 DM for collabs!`,
      ];
    }

    setGeneratedBios(biosPool);
  };

  const copyToClipboard = (bio: string) => {
    navigator.clipboard.writeText(bio).then(() => {
      setCopiedBio(bio);
      setTimeout(() => setCopiedBio(null), 1500);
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="social-bio-generator-title">Social Media Bio Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Generate highly optimized creative bio drafts for LinkedIn, X/Twitter, and Instagram under Calculix.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Controls */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg md:col-span-1">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Details</h2>
            
            <form onSubmit={generateBios} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Your Role / Keywords</label>
                <input
                  type="text"
                  id="bio-input-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800"
                  placeholder="e.g. UX Designer"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Target Platform</label>
                <select
                  value={platform}
                  onChange={(e: any) => setPlatform(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 bg-white"
                >
                  <option value="linkedin">LinkedIn Headline / Bio</option>
                  <option value="x">X / Twitter Bio</option>
                  <option value="instagram">Instagram Bio</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Tone</label>
                <select
                  value={tone}
                  onChange={(e: any) => setTone(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 bg-white"
                >
                  <option value="professional">Professional</option>
                  <option value="tech">Tech-Focused</option>
                  <option value="creative">Creative & Quirky</option>
                  <option value="funny">Humorous</option>
                </select>
              </div>

              <button
                type="submit"
                id="bio-submit-btn"
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer text-sm"
              >
                Generate Bios
              </button>
            </form>
          </div>

          {/* List */}
          <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-lg md:col-span-2 min-h-[350px]">
            <h2 className="text-xl font-bold text-slate-950 mb-6">Generated Profiles</h2>
            {generatedBios.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                <svg className="w-12 h-12 mb-4 opacity-40 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <p className="font-bold text-slate-700">Awaiting Generation</p>
                <p className="text-sm text-slate-500 font-medium">Input your business role and click generate above.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {generatedBios.map((bio, index) => (
                  <div
                    key={index}
                    className="p-5 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col justify-between gap-4 font-semibold text-xs sm:text-sm text-slate-800 relative group"
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">{bio}</p>
                    <div className="flex justify-end pt-2 border-t border-slate-200/50">
                      <button
                        onClick={() => copyToClipboard(bio)}
                        className="text-blue-600 hover:text-blue-800 font-bold transition-colors cursor-pointer text-xs"
                      >
                        {copiedBio === bio ? 'Copied!' : 'Copy Bio'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
