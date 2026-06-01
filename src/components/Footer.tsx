import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-slate-900 border-t border-slate-100 mt-auto shadow-inner">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2.5">
              <div className="h-7 w-7 relative overflow-hidden rounded-lg shadow-sm border border-slate-100">
                <img
                  src="/logo.jpg"
                  alt="Calculix Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="font-black text-lg tracking-tight text-slate-950">
                CALCUL<span className="text-blue-600 font-light">IX</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-500 max-w-xs leading-relaxed font-medium">
              Calculix is a premium, comprehensive suite of 78 high-fidelity interactive calculators, code helpers, and business generator tools. Designed in pure white and styled with standard blue color accents.
            </p>
            {/* Social Media Links */}
            <div className="mt-6 flex space-x-4">
              <a
                href="https://sanskarut.qzz.io"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-blue-600 transition-colors"
                title="Website"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </a>
              <a
                href="mailto:support@sanskarut.qzz.io"
                className="text-slate-400 hover:text-blue-600 transition-colors"
                title="Email"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-blue-600 transition-colors"
                title="GitHub"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/about" className="text-sm text-slate-500 hover:text-blue-600 transition-colors font-semibold" id="footer-link-about">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-slate-500 hover:text-blue-600 transition-colors font-semibold" id="footer-link-contact">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/tools" className="text-sm text-slate-500 hover:text-blue-600 transition-colors font-semibold" id="footer-link-home">
                  All Utilities
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Core Tools</h3>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-500 font-semibold">
              <Link href="/tools/sip" className="hover:text-blue-600 transition-colors">SIP Calculator</Link>
              <Link href="/tools/emi" className="hover:text-blue-600 transition-colors">EMI Calculator</Link>
              <Link href="/tools/gst" className="hover:text-blue-600 transition-colors">GST Calculator</Link>
              <Link href="/tools/invoice" className="hover:text-blue-600 transition-colors">Invoice Gen</Link>
              <Link href="/tools/qr-code" className="hover:text-blue-600 transition-colors">QR Code Gen</Link>
              <Link href="/tools/tax" className="hover:text-blue-600 transition-colors">Tax Calculator</Link>
              <Link href="/tools/business-name" className="hover:text-blue-600 transition-colors">Business Name</Link>
              <Link href="/tools/password" className="hover:text-blue-600 transition-colors">Passwords</Link>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-100 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">&copy; {currentYear} Calculix. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-xs text-slate-400 font-semibold mt-4 sm:mt-0">
            <span>Calculix Premium Suite</span>
            <span className="hidden sm:inline text-slate-200">|</span>
            <span>
              Engineered by{' '}
              <a
                href="https://sanskarut.qzz.io"
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 hover:text-blue-600 transition-colors font-bold"
              >
                Sanskarut Tech Agency
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
