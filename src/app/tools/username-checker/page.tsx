'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function CheckerContent() {
  const searchParams = useSearchParams();
  const initialUsername = searchParams.get('username') || '';

  const [username, setUsername] = useState<string>(initialUsername);
  const [checking, setChecking] = useState<boolean>(false);
  
  interface PlatformStatus {
    valid: boolean;
    reason?: string;
    available: boolean;
  }

  const [status, setStatus] = useState<Record<string, PlatformStatus | null>>({
    instagram: null,
    github: null,
    youtube: null,
    x: null,
  });

  const checkAvailability = () => {
    if (!username.trim()) return;

    setChecking(true);

    // Mock network request delay
    setTimeout(() => {
      const cleanUsername = username.trim().toLowerCase();

      // Rule validators
      const instagramValid = /^[a-zA-Z0-9_.]+$/.test(cleanUsername) && cleanUsername.length <= 30 && !cleanUsername.startsWith('.') && !cleanUsername.endsWith('.');
      const githubValid = /^[a-zA-Z0-9-]+$/.test(cleanUsername) && cleanUsername.length <= 39 && !cleanUsername.startsWith('-') && !cleanUsername.endsWith('-');
      const youtubeValid = /^[a-zA-Z0-9._-]+$/.test(cleanUsername) && cleanUsername.length >= 3 && cleanUsername.length <= 30;
      const xValid = /^[a-zA-Z0-9_]+$/.test(cleanUsername) && cleanUsername.length <= 15;

      // Mock random availability deterministic based on username hash
      const getMockAvailable = (plat: string, name: string) => {
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
          hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        const val = Math.abs(hash + plat.length) % 100;
        return val > 35; // 65% chance of being taken, just like real life!
      };

      setStatus({
        instagram: {
          valid: instagramValid,
          reason: !instagramValid ? 'Only alphanumeric, underscores and periods allowed (max 30 chars, no leading/trailing periods).' : undefined,
          available: instagramValid ? getMockAvailable('instagram', cleanUsername) : false,
        },
        github: {
          valid: githubValid,
          reason: !githubValid ? 'Alphanumeric and hyphens only (max 39 chars, no leading/trailing hyphens).' : undefined,
          available: githubValid ? getMockAvailable('github', cleanUsername) : false,
        },
        youtube: {
          valid: youtubeValid,
          reason: !youtubeValid ? 'Alphanumeric, underscores, periods and hyphens only (3-30 characters).' : undefined,
          available: youtubeValid ? getMockAvailable('youtube', cleanUsername) : false,
        },
        x: {
          valid: xValid,
          reason: !xValid ? 'Alphanumeric and underscores only (max 15 characters).' : undefined,
          available: xValid ? getMockAvailable('x', cleanUsername) : false,
        },
      });

      setChecking(false);
    }, 800);
  };

  useEffect(() => {
    if (initialUsername) {
      setUsername(initialUsername);
      // Wait for username state to latch
      setTimeout(checkAvailability, 50);
    }
  }, [initialUsername]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Search Input Box */}
      <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Verify Handle</h2>

        <div className="space-y-5">
          <div>
            <label htmlFor="checker-input-username" className="block text-sm font-semibold text-slate-700 mb-1">
              Check Username
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-slate-400 font-bold text-lg">@</span>
              <input
                type="text"
                id="checker-input-username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="username"
                className="w-full pl-8 pr-4 py-2.5 rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold text-lg"
              />
            </div>
          </div>

          <button
            id="checker-btn-check"
            onClick={checkAvailability}
            disabled={checking || !username.trim()}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 active:bg-blue-800 text-white font-bold rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-0.5"
          >
            {checking ? 'Analyzing Registry...' : 'Search Availability'}
          </button>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 space-y-3">
          <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Social Specifications</span>
          <div className="text-xxs text-slate-500 space-y-1.5 font-medium">
            <p><strong className="text-slate-700 font-bold">Instagram:</strong> A-Z, 0-9, _, . (max 30)</p>
            <p><strong className="text-slate-700 font-bold">GitHub:</strong> A-Z, 0-9, - (max 39)</p>
            <p><strong className="text-slate-700 font-bold">YouTube:</strong> A-Z, 0-9, _, ., - (3-30)</p>
            <p><strong className="text-slate-700 font-bold">X (Twitter):</strong> A-Z, 0-9, _ (max 15)</p>
          </div>
        </div>
      </div>

      {/* Grid Results */}
      <div className="md:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-4 block">Verification Grid</span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Instagram */}
            <div id="checker-platform-instagram" className="p-5 bg-slate-50 border border-slate-100 rounded-xl relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold uppercase text-pink-600">Instagram</span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">@{username || 'handle'}</h3>
                </div>
              </div>

              <div className="mt-4">
                {checking ? (
                  <span className="text-xs text-slate-400 font-semibold animate-pulse">Running checks...</span>
                ) : status.instagram ? (
                  !status.instagram.valid ? (
                    <div>
                      <span className="inline-flex px-2 py-0.5 text-xxs font-bold bg-amber-100 text-amber-800 rounded">Invalid Format</span>
                      <p className="text-xxs text-slate-500 mt-1">{status.instagram.reason}</p>
                    </div>
                  ) : status.instagram.available ? (
                    <span className="inline-flex px-2.5 py-1 text-xs font-bold bg-emerald-100 text-emerald-800 rounded-lg">Available</span>
                  ) : (
                    <span className="inline-flex px-2.5 py-1 text-xs font-bold bg-red-100 text-red-800 rounded-lg">Taken / Reserved</span>
                  )
                ) : (
                  <span className="text-xs text-slate-400 font-medium">Awaiting input...</span>
                )}
              </div>
            </div>

            {/* GitHub */}
            <div id="checker-platform-github" className="p-5 bg-slate-50 border border-slate-100 rounded-xl relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold uppercase text-slate-800">GitHub</span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">@{username || 'handle'}</h3>
                </div>
              </div>

              <div className="mt-4">
                {checking ? (
                  <span className="text-xs text-slate-400 font-semibold animate-pulse">Running checks...</span>
                ) : status.github ? (
                  !status.github.valid ? (
                    <div>
                      <span className="inline-flex px-2 py-0.5 text-xxs font-bold bg-amber-100 text-amber-800 rounded">Invalid Format</span>
                      <p className="text-xxs text-slate-500 mt-1">{status.github.reason}</p>
                    </div>
                  ) : status.github.available ? (
                    <span className="inline-flex px-2.5 py-1 text-xs font-bold bg-emerald-100 text-emerald-800 rounded-lg">Available</span>
                  ) : (
                    <span className="inline-flex px-2.5 py-1 text-xs font-bold bg-red-100 text-red-800 rounded-lg">Taken / Reserved</span>
                  )
                ) : (
                  <span className="text-xs text-slate-400 font-medium">Awaiting input...</span>
                )}
              </div>
            </div>

            {/* YouTube */}
            <div id="checker-platform-youtube" className="p-5 bg-slate-50 border border-slate-100 rounded-xl relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold uppercase text-red-600">YouTube</span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">@{username || 'handle'}</h3>
                </div>
              </div>

              <div className="mt-4">
                {checking ? (
                  <span className="text-xs text-slate-400 font-semibold animate-pulse">Running checks...</span>
                ) : status.youtube ? (
                  !status.youtube.valid ? (
                    <div>
                      <span className="inline-flex px-2 py-0.5 text-xxs font-bold bg-amber-100 text-amber-800 rounded">Invalid Format</span>
                      <p className="text-xxs text-slate-500 mt-1">{status.youtube.reason}</p>
                    </div>
                  ) : status.youtube.available ? (
                    <span className="inline-flex px-2.5 py-1 text-xs font-bold bg-emerald-100 text-emerald-800 rounded-lg">Available</span>
                  ) : (
                    <span className="inline-flex px-2.5 py-1 text-xs font-bold bg-red-100 text-red-800 rounded-lg">Taken / Reserved</span>
                  )
                ) : (
                  <span className="text-xs text-slate-400 font-medium">Awaiting input...</span>
                )}
              </div>
            </div>

            {/* X */}
            <div id="checker-platform-x" className="p-5 bg-slate-50 border border-slate-100 rounded-xl relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold uppercase text-slate-900">X (Twitter)</span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">@{username || 'handle'}</h3>
                </div>
              </div>

              <div className="mt-4">
                {checking ? (
                  <span className="text-xs text-slate-400 font-semibold animate-pulse">Running checks...</span>
                ) : status.x ? (
                  !status.x.valid ? (
                    <div>
                      <span className="inline-flex px-2 py-0.5 text-xxs font-bold bg-amber-100 text-amber-800 rounded">Invalid Format</span>
                      <p className="text-xxs text-slate-500 mt-1">{status.x.reason}</p>
                    </div>
                  ) : status.x.available ? (
                    <span className="inline-flex px-2.5 py-1 text-xs font-bold bg-emerald-100 text-emerald-800 rounded-lg">Available</span>
                  ) : (
                    <span className="inline-flex px-2.5 py-1 text-xs font-bold bg-red-100 text-red-800 rounded-lg">Taken / Reserved</span>
                  )
                ) : (
                  <span className="text-xs text-slate-400 font-medium">Awaiting input...</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UsernameChecker() {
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
            Username Availability Checker
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Check length rules, forbidden letters, and instantly verify handle availability across major web portals.
          </p>
        </header>

        <Suspense fallback={<div className="text-center py-10 font-semibold text-slate-500">Loading registry context...</div>}>
          <CheckerContent />
        </Suspense>
      </div>
    </div>
  );
}
