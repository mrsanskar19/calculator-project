'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SKUGenerator() {
  const [productName, setProductName] = useState<string>('Cotton Polo Shirt');
  const [category, setCategory] = useState<string>('Apparel');
  const [color, setColor] = useState<string>('Crimson Red');
  const [size, setSize] = useState<string>('Large');
  const [year, setYear] = useState<string>('2026');
  const [separator, setSeparator] = useState<string>('-');

  // Compiled states
  const [mainSku, setMainSku] = useState<string>('');
  const [copiedMain, setCopiedMain] = useState<boolean>(false);
  const [batchSkus, setBatchSkus] = useState<{ size: string; sku: string; copied: boolean }[]>([]);

  // Helpers to get abbreviations
  const getAbbreviation = (text: string, length: number = 3): string => {
    const clean = text.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (clean.length === 0) return 'XXX';
    
    // If multiple words, get initials
    const words = text.trim().split(/\s+/);
    if (words.length > 1) {
      const initials = words.map(w => w.charAt(0).toUpperCase()).join('');
      return initials.substring(0, length).padEnd(length, 'X');
    }

    return clean.substring(0, length).padEnd(length, 'X');
  };

  const getWeightOrSizeAbbrev = (val: string): string => {
    const v = val.trim().toUpperCase();
    if (v === 'SMALL' || v === 'S') return 'S';
    if (v === 'MEDIUM' || v === 'M') return 'M';
    if (v === 'LARGE' || v === 'L') return 'L';
    if (v === 'EXTRA LARGE' || v === 'XL') return 'XL';
    if (v === 'DOUBLE EXTRA LARGE' || v === 'XXL') return 'XXL';
    return v.substring(0, 3);
  };

  const compileSku = () => {
    const catCode = getAbbreviation(category, 3);
    const prodCode = getAbbreviation(productName, 3);
    const colorCode = getAbbreviation(color, 3);
    const sizeCode = getWeightOrSizeAbbrev(size);
    const yearCode = year.trim().substring(Math.max(0, year.length - 2));

    const parts = [catCode, prodCode, colorCode, sizeCode, yearCode].filter(Boolean);
    const compiled = parts.join(separator);
    setMainSku(compiled);

    // Compile quick batch across sizing codes S, M, L, XL, XXL
    const sizes = ['Small', 'Medium', 'Large', 'Extra Large', 'Double Extra Large'];
    const list = sizes.map(sz => {
      const szCode = getWeightOrSizeAbbrev(sz);
      const batchParts = [catCode, prodCode, colorCode, szCode, yearCode].filter(Boolean);
      return {
        size: sz,
        sku: batchParts.join(separator),
        copied: false
      };
    });
    setBatchSkus(list);
  };

  useEffect(() => {
    compileSku();
  }, [productName, category, color, size, year, separator]);

  const copySkuText = (text: string, index: number | null) => {
    navigator.clipboard.writeText(text).then(() => {
      if (index === null) {
        setCopiedMain(true);
        setTimeout(() => setCopiedMain(false), 2000);
      } else {
        setBatchSkus(prev => {
          const updated = [...prev];
          updated[index].copied = true;
          return updated;
        });
        setTimeout(() => {
          setBatchSkus(prev => {
            const updated = [...prev];
            updated[index].copied = false;
            return updated;
          });
        }, 2000);
      }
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
            Product SKU Generator
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Generate uniform, easy-to-read Stock Keeping Units (SKUs) instantly. Tweak separators, attributes, and compile full size lists.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs Column */}
          <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 space-y-5">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3 font-display">Product Tags</h2>

            {/* Product Name */}
            <div>
              <label htmlFor="sku-input-name" className="block text-sm font-semibold text-slate-700 mb-1">
                Product Name
              </label>
              <input
                type="text"
                id="sku-input-name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Cotton Polo Shirt"
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold"
              />
            </div>

            {/* Category & Color */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="sku-input-category" className="block text-xxs font-bold text-slate-500 mb-0.5">Category</label>
                <input
                  type="text"
                  id="sku-input-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. Apparel"
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>
              <div>
                <label htmlFor="sku-input-color" className="block text-xxs font-bold text-slate-500 mb-0.5">Color Option</label>
                <input
                  type="text"
                  id="sku-input-color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  placeholder="e.g. Crimson Red"
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>
            </div>

            {/* Size & Year */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="sku-input-size" className="block text-xxs font-bold text-slate-500 mb-0.5">Active Size</label>
                <input
                  type="text"
                  id="sku-input-size"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  placeholder="e.g. Large"
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>
              <div>
                <label htmlFor="sku-input-year" className="block text-xxs font-bold text-slate-500 mb-0.5">Release Year</label>
                <input
                  type="text"
                  id="sku-input-year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="e.g. 2026"
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold text-sm"
                />
              </div>
            </div>

            {/* Separator style */}
            <div>
              <label htmlFor="sku-input-separator" className="block text-sm font-semibold text-slate-700 mb-1">
                Format Spacer (Separator)
              </label>
              <select
                id="sku-input-separator"
                value={separator}
                onChange={(e) => setSeparator(e.target.value)}
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-semibold"
              >
                <option value="-">Hyphen ( - )</option>
                <option value="_">Underscore ( _ )</option>
                <option value="">None (Concatenated)</option>
              </select>
            </div>
          </div>

          {/* Results Summary */}
          <div className="md:col-span-2 space-y-6">
            {/* Generated main SKU */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 text-center md:text-left">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Generated Active SKU</span>
                <button
                  onClick={() => copySkuText(mainSku, null)}
                  className="text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline"
                >
                  {copiedMain ? 'SKU Copied!' : 'Copy Code'}
                </button>
              </div>

              <div 
                id="sku-output-main"
                className="bg-slate-50 p-6 rounded-xl border border-slate-100 font-mono text-3xl font-black text-slate-950 tracking-wide text-center"
              >
                {mainSku}
              </div>
            </div>

            {/* Batch Grid Preview */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3 font-display">
                Multi-Size Sku Matrix (Full Batch Preview)
              </h3>
              <div className="space-y-3">
                {batchSkus.map((item, idx) => (
                  <div 
                    key={item.size}
                    className="p-3 bg-slate-50 border border-slate-100 rounded-lg flex justify-between items-center text-sm font-semibold"
                  >
                    <span className="text-slate-500 font-semibold">{item.size}</span>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-slate-900 tracking-wider text-base">{item.sku}</span>
                      <button
                        onClick={() => copySkuText(item.sku, idx)}
                        className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded transition-colors"
                      >
                        {item.copied ? 'Copied' : 'Copy'}
                      </button>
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
