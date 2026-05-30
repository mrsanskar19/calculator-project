import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a192f] text-white border-t border-[#172a45] mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2">
              <span className="h-7 w-7 rounded bg-white text-[#0a192f] flex items-center justify-center font-black text-sm shadow-md">
                T
              </span>
              <span className="font-extrabold text-lg tracking-wider text-white">
                TAKEN<span className="font-light">IDEA</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-400 max-w-xs leading-relaxed">
              A premium, comprehensive suite of high-fidelity financial, health, and developer tools under Taken Idea. Dynamic, responsive, and completely secure.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/about" className="text-sm text-slate-400 hover:text-white transition-colors" id="footer-link-about">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-slate-400 hover:text-white transition-colors" id="footer-link-contact">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors" id="footer-link-home">
                  All Calculators
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300">Calculators</h3>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-400">
              <Link href="/tools/bmi" className="hover:text-white transition-colors" id="footer-link-bmi">BMI Calc</Link>
              <Link href="/tools/tip" className="hover:text-white transition-colors" id="footer-link-tip">Tip Calc</Link>
              <Link href="/tools/investment" className="hover:text-white transition-colors" id="footer-link-investment">Investment</Link>
              <Link href="/tools/emi" className="hover:text-white transition-colors" id="footer-link-emi">EMI Calc</Link>
              <Link href="/tools/tax" className="hover:text-white transition-colors" id="footer-link-tax">Tax Calc</Link>
              <Link href="/tools/profit" className="hover:text-white transition-colors" id="footer-link-profit">Profit Calc</Link>
              <Link href="/tools/password" className="hover:text-white transition-colors" id="footer-link-password">Password</Link>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-[#172a45] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">&copy; {currentYear} Taken Idea. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="text-xs text-slate-500 font-medium tracking-wide uppercase">Taken Idea Web Portal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
