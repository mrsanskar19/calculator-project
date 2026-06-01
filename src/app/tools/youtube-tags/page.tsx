'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function YoutubeTagsGenerator() {
  const [keyword, setKeyword] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedSelected, setCopiedSelected] = useState(false);

  const generateTags = () => {
    const rawWord = keyword.trim().toLowerCase();
    if (!rawWord) {
      setTags([
        'youtube strategy', 'video optimization', 'seo for youtube', 'grow channel fast',
        'youtube algorithms', 'video marketing', 'audience growth', 'youtube tags list'
      ]);
      return;
    }

    const baseTags = [
      rawWord,
      `${rawWord} tutorial`,
      `how to do ${rawWord}`,
      `best ${rawWord} tips`,
      `${rawWord} for beginners`,
      `${rawWord} explained`,
      `${rawWord} guide`,
      `${rawWord} walk-through`,
      `learn ${rawWord}`,
      `${rawWord} basics`,
      `advanced ${rawWord}`,
      `${rawWord} hacks`,
      `why ${rawWord} matters`,
      `${rawWord} tricks`,
      `mastering ${rawWord}`,
      `optimize ${rawWord}`
    ];
    setTags(baseTags);
  };

  useEffect(() => {
    generateTags();
  }, [keyword]);

  const toggleSelectTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const selectAll = () => {
    setSelectedTags([...tags]);
  };

  const deselectAll = () => {
    setSelectedTags([]);
  };

  const copyAllTags = () => {
    const textToCopy = tags.join(', ');
    navigator.clipboard.writeText(textToCopy);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const copySelectedTags = () => {
    if (selectedTags.length === 0) return;
    const textToCopy = selectedTags.join(', ');
    navigator.clipboard.writeText(textToCopy);
    setCopiedSelected(true);
    setTimeout(() => setCopiedSelected(false), 2000);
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="youtube-tags-seo-heading">YouTube Tags Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Generate relevant SEO tags and optimize your video reach by creating optimized comma-separated tag tags directly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Settings / Keyword Input */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Configure Tags</h2>
            
            <div>
              <label htmlFor="youtube-tags-input-keyword" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Main Target Keyword
              </label>
              <input
                id="youtube-tags-input-keyword"
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g. SEO tips, React JS tutorial"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              />
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">Quick Stats</span>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-white p-2.5 rounded-lg border border-slate-200/50">
                  <div className="text-xs text-slate-400 font-bold uppercase">Total Tags</div>
                  <div className="text-xl font-black text-slate-900">{tags.length}</div>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-slate-200/50">
                  <div className="text-xs text-slate-400 font-bold uppercase">Selected</div>
                  <div className="text-xl font-black text-blue-600" id="youtube-tags-selected-count">{selectedTags.length}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tag Output Grid */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-3">
              <h2 className="text-xl font-bold text-slate-950">Tags Generated</h2>
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={selectAll}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded"
                >
                  Select All
                </button>
                <button
                  onClick={deselectAll}
                  className="text-xs font-bold text-slate-600 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded"
                >
                  Clear Selection
                </button>
              </div>
            </div>

            {/* Grid of tags */}
            <div className="flex flex-wrap gap-2 min-h-[150px] p-4 bg-slate-50 rounded-xl border border-slate-100">
              {tags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => toggleSelectTag(tag)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all duration-200 flex items-center gap-1.5 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white shadow-sm hover:bg-blue-700'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {tag}
                    {isSelected && (
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Copy Operations */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={copyAllTags}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-200 text-center ${
                  copiedAll
                    ? 'bg-emerald-600 text-white'
                    : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800'
                }`}
                id="youtube-tags-copy-all-btn"
              >
                {copiedAll ? 'All Copied!' : 'Copy All'}
              </button>
              
              <button
                onClick={copySelectedTags}
                disabled={selectedTags.length === 0}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-200 text-center ${
                  selectedTags.length === 0
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                    : copiedSelected
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 hover:bg-slate-950 text-white'
                }`}
                id="youtube-tags-copy-selected-btn"
              >
                {copiedSelected ? 'Selected Copied!' : `Copy Selected (${selectedTags.length})`}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
