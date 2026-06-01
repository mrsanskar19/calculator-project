'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'All Tools', path: '/tools' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 text-slate-900 shadow-sm backdrop-blur-md bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="h-10 w-10 relative overflow-hidden rounded-xl shadow-md border border-slate-100 transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/logo.jpg"
                  alt="Calculix Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="font-black text-2xl tracking-tight text-slate-950 group-hover:text-blue-600 transition-colors">
                CALCUL<span className="text-blue-600 font-light">IX</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-2">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  id={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 scale-95 shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Hamburger Icon */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(true)}
              type="button"
              id="mobile-menu-toggle"
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-50 focus:outline-none transition-colors border border-slate-100 cursor-pointer"
              aria-controls="mobile-sidebar"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-out Sidebar Drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        id="mobile-sidebar"
      >
        {/* Dark Backdrop Overlay */}
        <div
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />

        {/* Sidebar Panel */}
        <div
          className={`absolute inset-y-0 right-0 w-full max-w-xs bg-white shadow-2xl flex flex-col justify-between p-6 border-l border-slate-100 transition-transform duration-300 transform ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Header */}
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
              <div className="flex items-center space-x-2.5">
                <div className="h-9 w-9 relative overflow-hidden rounded-lg shadow-sm border border-slate-100">
                  <img
                    src="/logo.jpg"
                    alt="Calculix Logo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-black text-xl tracking-tight text-slate-950">
                  CALCUL<span className="text-blue-600 font-light">IX</span>
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-950 hover:bg-slate-100 border border-slate-100 cursor-pointer"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation Items */}
            <div className="space-y-1.5">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    id={`mobile-nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className={`block px-4 py-3 rounded-xl text-base font-bold transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Sidebar Footer (Agency Info) */}
          <div className="border-t border-slate-100 pt-6 mt-auto">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                  Created & Maintained By
                </p>
                <Link
                  href="https://sanskarut.qzz.io"
                  target="_blank"
                  className="font-extrabold text-sm text-slate-900 hover:text-blue-600 transition-colors inline-flex items-center gap-1"
                >
                  Sanskarut Tech Agency
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </Link>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed font-semibold">
                  Custom high-performance web applications and digital business tools.
                </p>
              </div>

              <div className="text-xs space-y-1 font-semibold">
                <div className="flex items-center text-slate-500">
                  <span className="mr-1.5">📧</span>
                  <a href="mailto:support@sanskarut.qzz.io" className="hover:text-blue-600 transition-colors">
                    support@sanskarut.qzz.io
                  </a>
                </div>
                <div className="flex items-center text-slate-500">
                  <span className="mr-1.5">🌐</span>
                  <a href="https://sanskarut.qzz.io" target="_blank" className="hover:text-blue-600 transition-colors">
                    sanskarut.qzz.io
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
