'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function MetaTagGenerator() {
  const [title, setTitle] = useState('Calculix - Premium Calculator Hub');
  const [description, setDescription] = useState('High fidelity mathematical financial tools, commission estimators, and creator calculators.');
  const [keywords, setKeywords] = useState('calculix, calculator tools, developer utilities');
  const [author, setAuthor] = useState('Calculix Team');
  const [ogTitle, setOgTitle] = useState('Calculix - Premium Calculator Hub');
  const [ogDescription, setOgDescription] = useState('High fidelity mathematical financial tools, commission estimators, and creator calculators.');
  const [ogImage, setOgImage] = useState('https://calculix.in/assets/banner.png');
  const [twitterUser, setTwitterUser] = useState('@CalculixHub');
  const [htmlCode, setHtmlCode] = useState('');
  const [copied, setCopied] = useState(false);

  const generateMetaTags = () => {
    const code = `<!-- Primary Meta Tags -->
<title>${title}</title>
<meta name="title" content="${title}">
<meta name="description" content="${description}">
<meta name="keywords" content="${keywords}">
<meta name="author" content="${author}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:title" content="${ogTitle || title}">
<meta property="og:description" content="${ogDescription || description}">
<meta property="og:image" content="${ogImage || 'https://calculix.in/assets/banner.png'}">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:title" content="${ogTitle || title}">
<meta property="twitter:description" content="${ogDescription || description}">
<meta property="twitter:image" content="${ogImage || 'https://calculix.in/assets/banner.png'}">
${twitterUser ? `<meta property="twitter:creator" content="${twitterUser}">\n` : ''}`;

    setHtmlCode(code);
  };

  useEffect(() => {
    generateMetaTags();
  }, [title, description, keywords, author, ogTitle, ogDescription, ogImage, twitterUser]);

  const handleCopy = () => {
    navigator.clipboard.writeText(htmlCode);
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="meta-tags-seo-heading">Meta Tag Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Draft SEO tags, open graph handles, and check Google/social previews instantly client-side under Calculix.
          </p>
        </div>
      </section>

      {/* Main Sandbox Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inputs Section (Col-6) */}
          <div className="lg:col-span-6 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Metadata Form</h2>

            {/* Title & Description */}
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label htmlFor="meta-title" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  SEO Title
                </label>
                <input
                  id="meta-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
                />
              </div>

              <div>
                <label htmlFor="meta-description" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  SEO Description
                </label>
                <textarea
                  id="meta-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full h-20 p-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-medium focus:border-blue-600 transition-all duration-200 resize-none"
                />
              </div>
            </div>

            {/* Author & Keywords */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="meta-author" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Author / Organization
                </label>
                <input
                  id="meta-author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 transition-all duration-200 outline-none"
                />
              </div>

              <div>
                <label htmlFor="meta-keywords" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  SEO Keywords
                </label>
                <input
                  id="meta-keywords"
                  type="text"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 transition-all duration-200 outline-none"
                />
              </div>
            </div>

            {/* Social Sharing Meta Cards */}
            <div className="border-t border-slate-100 pt-4 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Social sharing OG setups</h3>
              
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label htmlFor="meta-og-title" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Open Graph Title
                  </label>
                  <input
                    id="meta-og-title"
                    type="text"
                    value={ogTitle}
                    onChange={(e) => setOgTitle(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 transition-all duration-200 outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="meta-og-desc" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Open Graph Description
                  </label>
                  <textarea
                    id="meta-og-desc"
                    value={ogDescription}
                    onChange={(e) => setOgDescription(e.target.value)}
                    className="w-full h-20 p-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-medium focus:border-blue-600 transition-all duration-200 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="meta-og-img" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Social Card Image URL
                    </label>
                    <input
                      id="meta-og-img"
                      type="text"
                      value={ogImage}
                      onChange={(e) => setOgImage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 transition-all duration-200 outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="meta-twitter-user" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Twitter Handle
                    </label>
                    <input
                      id="meta-twitter-user"
                      type="text"
                      value={twitterUser}
                      onChange={(e) => setTwitterUser(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-medium focus:border-blue-600 transition-all duration-200 outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Previews and Code block (Col-6) */}
          <div className="lg:col-span-6 space-y-8">
            {/* Google Search Live Preview */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-lg space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">Google Search Preview</h2>
              <div className="font-sans text-left space-y-1">
                <span className="text-xs text-slate-400 block leading-tight font-medium">https://calculix.in</span>
                <span className="text-lg text-blue-800 hover:underline cursor-pointer font-bold block leading-snug" id="meta-google-preview-title">
                  {title.length > 60 ? `${title.substring(0, 57)}...` : title}
                </span>
                <p className="text-xs text-slate-600 font-medium leading-relaxed" id="meta-google-preview-desc">
                  {description.length > 155 ? `${description.substring(0, 152)}...` : description}
                </p>
              </div>
            </div>

            {/* Social Sharing Live Card Preview */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-lg space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">Social Feed Preview</h2>
              <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm bg-slate-50">
                <div className="aspect-video bg-slate-200 relative overflow-hidden flex items-center justify-center">
                  <img
                    src={ogImage || 'https://calculix.in/assets/banner.png'}
                    alt="Social preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <div className="p-4 space-y-1 border-t border-slate-100 bg-white">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">CALCULIX.IN</span>
                  <span className="text-sm font-black text-slate-900 block leading-tight" id="meta-social-preview-title">
                    {ogTitle || title}
                  </span>
                  <p className="text-xs text-slate-500 font-medium leading-snug line-clamp-2" id="meta-social-preview-desc">
                    {ogDescription || description}
                  </p>
                </div>
              </div>
            </div>

            {/* Generated HTML Code tag box */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-lg space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">HTML tags code block</h2>
                <button
                  onClick={handleCopy}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all duration-200 ${
                    copied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                  id="meta-tags-copy-btn"
                >
                  {copied ? 'Copied HTML!' : 'Copy Code'}
                </button>
              </div>

              <textarea
                value={htmlCode}
                readOnly
                className="w-full h-56 p-3 rounded-xl border border-slate-100 bg-slate-50 text-slate-800 text-xs font-mono leading-relaxed outline-none resize-none"
                id="meta-tags-output-field"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
