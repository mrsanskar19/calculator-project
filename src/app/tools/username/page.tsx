'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function UsernameGenerator() {
  const [keyword, setKeyword] = useState<string>('cyber');
  const [category, setCategory] = useState<'gaming' | 'professional' | 'creative' | 'aesthetic' | 'tech'>('gaming');
  const [addNumbers, setAddNumbers] = useState<boolean>(true);
  const [addSpecial, setAddSpecial] = useState<boolean>(false);
  const [generatedNames, setGeneratedNames] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const PREFIXES = {
    gaming: ['Apex', 'Vortex', 'Shadow', 'Nova', 'Rogue', 'Infinite', 'Phantom', 'Neo', 'Alpha', 'Quantum'],
    professional: ['The', 'Official', 'Real', 'I_Am', 'Mr', 'Ms', 'Dr', 'Coach', 'Agent', 'Consult'],
    creative: ['Craft', 'Inspire', 'Studio', 'Pulse', 'Bloom', 'Canvas', 'Vibe', 'Mind', 'Muse', 'Echo'],
    aesthetic: ['Lunar', 'Cosmic', 'Solar', 'Velvet', 'Satin', 'Mist', 'Haze', 'Dusk', 'Dawn', 'Retro'],
    tech: ['Code', 'Byte', 'Sync', 'Bit', 'Grid', 'Logic', 'Array', 'Data', 'Kernel', 'Node'],
  };

  const SUFFIXES = {
    gaming: ['GG', 'XP', 'FTW', 'Playz', 'YT', 'Rx', 'HQ', 'OP', 'Elite', 'Slayer'],
    professional: ['Global', 'HQ', 'Consulting', 'Hub', 'Expert', 'Pro', 'Design', 'Media', 'Solutions'],
    creative: ['Designs', 'Studios', 'Art', 'Vibes', 'Creations', 'Lab', 'Minds', 'Flow', 'Crafts'],
    aesthetic: ['Aura', 'Soul', 'Cloud', 'Glow', 'Waves', 'Dream', 'Rose', 'Wild', 'Chill', 'Soft'],
    tech: ['Dev', 'Tech', 'Labs', 'IO', 'OS', 'Sys', 'Web', 'Net', 'App', 'AI'],
  };

  const generateUsernames = () => {
    const list: string[] = [];
    const base = keyword.trim().toLowerCase().replace(/[^a-z0-9_.]/g, '');
    const safeBase = base || 'user';

    const currentPrefixes = PREFIXES[category];
    const currentSuffixes = SUFFIXES[category];

    // Combinations helper
    const mix = (pref: string, middle: string, suff: string) => {
      let u = `${pref}${middle}${suff}`;
      
      // Formatting options
      if (category === 'aesthetic') {
        u = u.toLowerCase();
      }
      
      if (addSpecial) {
        const rand = Math.random();
        if (rand < 0.3) u = `${pref}_${middle}_${suff}`;
        else if (rand < 0.6) u = `${pref}.${middle}.${suff}`;
        else u = `_${pref}${middle}_`;
      }

      if (addNumbers) {
        const num = Math.floor(Math.random() * 89) + 10; // 2 digit number
        u = `${u}${num}`;
      }

      // Keep it under standard length bounds
      return u.substring(0, 30);
    };

    // Make 12 unique user variants
    for (let i = 0; i < 12; i++) {
      const p = currentPrefixes[Math.floor(Math.random() * currentPrefixes.length)];
      const s = currentSuffixes[Math.floor(Math.random() * currentSuffixes.length)];
      
      let name = '';
      if (i % 3 === 0) {
        name = mix(p, safeBase, '');
      } else if (i % 3 === 1) {
        name = mix('', safeBase, s);
      } else {
        name = mix(p, safeBase, s);
      }

      if (!list.includes(name)) {
        list.push(name);
      } else {
        i--; // Retry
      }
    }

    setGeneratedNames(list);
  };

  React.useEffect(() => {
    generateUsernames();
  }, [keyword, category, addNumbers, addSpecial]);

  const handleCopy = (name: string, index: number) => {
    navigator.clipboard.writeText(name).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 animate-fade-in text-slate-900">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/tools"
          className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4"
        >
          &larr; Back to Directory
        </Link>

        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Username Generator
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Seed raw keywords to compile unique, available usernames suited for gaming, social hubs, portfolio tech, or aesthetic spaces.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Controls */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Styling Filters</h2>

            <div className="space-y-5">
              <div>
                <label htmlFor="username-input-keyword" className="block text-sm font-semibold text-slate-700 mb-1">
                  Primary Seed Word
                </label>
                <input
                  type="text"
                  id="username-input-keyword"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="e.g. cyber, star, epic"
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
                />
              </div>

              <div>
                <label htmlFor="username-input-style" className="block text-sm font-semibold text-slate-700 mb-1">
                  Vibe & Theme
                </label>
                <select
                  id="username-input-style"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold"
                >
                  <option value="gaming">Gaming & Esports</option>
                  <option value="professional">Professional Branding</option>
                  <option value="creative">Creative & Artisan</option>
                  <option value="aesthetic">Soft / Aesthetic / Retro</option>
                  <option value="tech">Developer / Hacker Tech</option>
                </select>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="username-input-numbers"
                    checked={addNumbers}
                    onChange={(e) => setAddNumbers(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                  />
                  <label htmlFor="username-input-numbers" className="text-sm text-slate-700 font-semibold cursor-pointer select-none">
                    Inject random numbers
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="username-input-special"
                    checked={addSpecial}
                    onChange={(e) => setAddSpecial(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                  />
                  <label htmlFor="username-input-special" className="text-sm text-slate-700 font-semibold cursor-pointer select-none">
                    Inject separators (_ or .)
                  </label>
                </div>
              </div>

              <button
                id="username-btn-generate"
                onClick={generateUsernames}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                Regenerate Names
              </button>
            </div>
          </div>

          {/* Results Grid */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-4 block">Recommended Handles</span>

              <div 
                id="username-output-list"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {generatedNames.map((name, index) => (
                  <div 
                    key={name}
                    className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    <span className="font-bold text-slate-900 text-base">{name}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleCopy(name, index)}
                        className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs rounded transition-colors"
                      >
                        {copiedIndex === index ? 'Copied' : 'Copy'}
                      </button>
                      
                      <Link 
                        href={`/tools/username-checker?username=${encodeURIComponent(name)}`}
                        className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded transition-colors"
                      >
                        Verify
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
