'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function InstagramCaptionGenerator() {
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [tone, setTone] = useState('engaging');
  const [emojiStyle, setEmojiStyle] = useState('moderate');
  const [caption, setCaption] = useState('');
  const [copied, setCopied] = useState(false);

  const generateCaption = () => {
    const mainTopic = topic.trim() || 'Sunday Brunch vibes';
    const subWords = keywords.trim() ? keywords.trim().split(',').map((k) => k.trim()) : [];
    
    // Emojis lists
    const emojis = {
      none: '',
      moderate: ' ✨ 📸',
      dense: ' 🙌 🔥 💯 🚀 ✨ 🤩',
    };
    
    const selectedEmojis = emojis[emojiStyle as keyof typeof emojis] || emojis.moderate;

    const templates = {
      engaging: `Double tap if you agree with this! ${mainTopic} is absolutely a game-changer.${selectedEmojis} How do you handle this in your daily routine? Let me know in the comments below! 👇\n\n${subWords.map(s => `#${s.replace(/\s+/g, '')}`).join(' ')} #instagramtools #dailyvibes`,
      funny: `Honestly, my current state is 99% thinking about ${mainTopic} and 1% actually doing it.${selectedEmojis} Tag a friend who can totally relate to this level of energy right now! 😂\n\n${subWords.map(s => `#${s.replace(/\s+/g, '')}`).join(' ')} #relatabletext #funnymeme`,
      business: `Level up your productivity strategy today. Focusing on ${mainTopic} is the smartest move you can make right now.${selectedEmojis} Read our full walkthrough via the link in our bio to start optimizing your results today! 📊\n\n${subWords.map(s => `#${s.replace(/\s+/g, '')}`).join(' ')} #businesssuccess #entrepreneurlife`,
      minimal: `${mainTopic}.${selectedEmojis}\n\n${subWords.map(s => `#${s.replace(/\s+/g, '')}`).join(' ')}`,
      story: `Let's be real for a minute: building out ${mainTopic} wasn't an overnight success story. It took hours of testing, failing, and showing up anyway.${selectedEmojis} But looking back, every single step was worth it. Trust the process and never stop! 🌟\n\n${subWords.map(s => `#${s.replace(/\s+/g, '')}`).join(' ')} #inspirationstory #journeytolearn`,
      question: `Quick question for the community: how do you feel about ${mainTopic}? 🤔 Is it overrated, underrated, or just perfect? Share your honest review below - I'm reading every single response! ${selectedEmojis}\n\n${subWords.map(s => `#${s.replace(/\s+/g, '')}`).join(' ')} #communitysurvey #yourthoughts`
    };

    const result = templates[tone as keyof typeof templates] || templates.engaging;
    setCaption(result);
  };

  useEffect(() => {
    generateCaption();
  }, [topic, keywords, tone, emojiStyle]);

  const handleCopy = () => {
    navigator.clipboard.writeText(caption);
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="instagram-caption-seo-heading">Instagram Caption Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Create high-engagement, customized captions for Instagram with advanced emoji filters and tone structures.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Form Side */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Input Details</h2>

            {/* Topic Input */}
            <div>
              <label htmlFor="instagram-caption-input-topic" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                What is your post about?
              </label>
              <input
                id="instagram-caption-input-topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. My new setup, launching a website"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              />
            </div>

            {/* Keywords */}
            <div>
              <label htmlFor="instagram-caption-input-keywords" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Keywords to include as Hashtags (comma separated)
              </label>
              <input
                id="instagram-caption-input-keywords"
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g. tech, coding, remote"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              />
            </div>

            {/* Tone Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Choose Tone
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'engaging', name: 'Engaging 💬' },
                  { id: 'funny', name: 'Funny 😂' },
                  { id: 'business', name: 'Business 📊' },
                  { id: 'minimal', name: 'Minimalist 🍃' },
                  { id: 'story', name: 'Storytelling 🌟' },
                  { id: 'question', name: 'Question-driven ❓' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTone(t.id)}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold text-left transition-all duration-200 ${
                      tone === t.id
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Emoji Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Emoji Density
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'none', name: 'None' },
                  { id: 'moderate', name: 'Moderate' },
                  { id: 'dense', name: 'Dense' }
                ].map((e) => (
                  <button
                    key={e.id}
                    onClick={() => setEmojiStyle(e.id)}
                    className={`py-2 px-1 rounded-xl border text-xs font-bold text-center transition-all duration-200 ${
                      emojiStyle === e.id
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {e.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Output Side */}
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Caption Output</h2>

            <div className="relative">
              <textarea
                value={caption}
                readOnly
                className="w-full min-h-[220px] p-4 rounded-xl border border-slate-100 bg-slate-50 text-slate-800 text-sm leading-relaxed outline-none resize-none font-medium"
                id="instagram-caption-output"
              />
              <span className="absolute bottom-3 right-3 text-xs font-semibold text-slate-400">
                {caption.length} / 2200 chars
              </span>
            </div>

            <button
              onClick={handleCopy}
              className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 shadow-sm hover:shadow-md'
              }`}
              id="instagram-caption-copy-btn"
            >
              {copied ? 'Copied to Clipboard!' : 'Copy Caption'}
            </button>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs text-slate-500 font-bold uppercase tracking-wide space-y-1">
              <span>Optimal Posting Advice:</span>
              <p className="text-[11px] text-slate-400 font-medium normal-case leading-relaxed">
                Captions with an engaging question at the end receive 45% higher reply counts. Use between 3-5 high-relevance hashtags for top index ranking.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
