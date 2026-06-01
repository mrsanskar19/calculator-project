'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HashtagGenerator() {
  const [activeGroup, setActiveGroup] = useState('developer');
  const [customKeyword, setCustomKeyword] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const hashtagGroups = {
    developer: ['#coding', '#webdev', '#javascript', '#typescript', '#nextjs', '#reactjs', '#programming', '#softwareengineer', '#css', '#html', '#vscode', '#developerlife', '#coder', '#techstack'],
    creator: ['#contentcreator', '#youtube', '#influencer', '#videomarketing', '#creativelife', '#editing', '#vloglife', '#camera', '#studiosetup', '#branding', '#growthtips', '#digitalart'],
    fitness: ['#workout', '#fitnessmotivation', '#gymlife', '#healthylifestyle', '#bodybuilding', '#cardio', '#fitfam', '#dietplan', '#nutrition', '#activewear', '#healthyhabits', '#exercise'],
    travel: ['#travelgram', '#wanderlust', '#adventuretime', '#backpacker', '#vacationgoals', '#exploretheworld', '#naturelovers', '#photography', '#solotravel', '#beautifuldestinations'],
    business: ['#entrepreneur', '#startup', '#businessgrowth', '#marketingstrategy', '#successmindset', '#productivity', '#financialfreedom', '#leadgeneration', '#smallbusiness', '#investing'],
    food: ['#foodie', '#delicious', '#cookingrecipes', '#homecooking', '#instafood', '#foodblogger', '#tasty', '#yummy', '#baking', '#dinnerideas', '#healthyrecipes', '#foodlover']
  };

  const handleGenerate = () => {
    const word = customKeyword.trim().toLowerCase().replace(/#/g, '');
    if (word) {
      // Dynamic generation based on keyword
      const dynamicTags = [
        `#${word}`,
        `#${word}life`,
        `#${word}tips`,
        `#${word}tutorial`,
        `#${word}hacks`,
        `#${word}daily`,
        `#${word}basics`,
        `#${word}guide`,
        `#${word}concepts`,
        `#${word}guru`,
        `#love${word}`,
        `#best${word}`
      ];
      setHashtags(dynamicTags);
      setSelected(dynamicTags);
    } else {
      const selectedGroup = hashtagGroups[activeGroup as keyof typeof hashtagGroups] || hashtagGroups.developer;
      setHashtags(selectedGroup);
      setSelected(selectedGroup);
    }
  };

  useEffect(() => {
    handleGenerate();
  }, [activeGroup, customKeyword]);

  const toggleSelect = (tag: string) => {
    if (selected.includes(tag)) {
      setSelected(selected.filter((t) => t !== tag));
    } else {
      setSelected([...selected, tag]);
    }
  };

  const copyToClipboard = () => {
    if (selected.length === 0) return;
    navigator.clipboard.writeText(selected.join(' '));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in">
      {/* Header Banner */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="hashtags-seo-heading">Hashtag Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Explore ready-made professional hashtag groups or generate high-visibility tags for any custom niche topic.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Group Options and Custom Focus Input */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Niche Selection</h2>

            {/* Custom Input */}
            <div>
              <label htmlFor="hashtags-custom-input" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Custom Focus Keyword
              </label>
              <input
                id="hashtags-custom-input"
                type="text"
                value={customKeyword}
                onChange={(e) => setCustomKeyword(e.target.value)}
                placeholder="e.g. NextJS, DietPlan (overrides selection)"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              />
            </div>

            {/* Quick Groups Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Select Pre-defined Niche Group
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'developer', name: '👩‍💻 Developers' },
                  { id: 'creator', name: '🎥 Video Creators' },
                  { id: 'fitness', name: '💪 Fitness & Health' },
                  { id: 'travel', name: '✈️ Travel Vloggers' },
                  { id: 'business', name: '📈 Entrepreneurs' },
                  { id: 'food', name: '🍳 Cooking / Food' }
                ].map((group) => (
                  <button
                    key={group.id}
                    onClick={() => {
                      setCustomKeyword('');
                      setActiveGroup(group.id);
                    }}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold text-left transition-all duration-200 ${
                      activeGroup === group.id && !customKeyword
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {group.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Hashtag List Screen */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h2 className="text-xl font-bold text-slate-950">Suggested Grid</h2>
              <div className="text-xs font-bold text-slate-500 uppercase">
                Selected: <span className="text-blue-600 font-mono" id="hashtags-selected-badge">{selected.length}</span>
              </div>
            </div>

            {/* Clickable hashtag layout */}
            <div className="flex flex-wrap gap-2 min-h-[160px] p-4 bg-slate-50 rounded-xl border border-slate-100">
              {hashtags.map((tag) => {
                const isSelected = selected.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => toggleSelect(tag)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all duration-200 flex items-center gap-1 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            <button
              onClick={copyToClipboard}
              disabled={selected.length === 0}
              className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-200 text-center ${
                selected.length === 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                  : copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 shadow-sm'
              }`}
              id="hashtags-copy-btn"
            >
              {copied ? 'Copied Selected!' : `Copy ${selected.length} Hashtags`}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
