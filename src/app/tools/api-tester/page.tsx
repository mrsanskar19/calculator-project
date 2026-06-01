'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface HeaderItem {
  key: string;
  value: string;
}

export default function ApiTester() {
  const [url, setUrl] = useState('https://jsonplaceholder.typicode.com/todos/1');
  const [method, setMethod] = useState('GET');
  const [headers, setHeaders] = useState<HeaderItem[]>([
    { key: 'Content-Type', value: 'application/json' }
  ]);
  const [requestBody, setRequestBody] = useState('{\n  "title": "Calculix Test API",\n  "completed": false\n}');
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [responseHeaders, setResponseHeaders] = useState<Record<string, string>>({});
  const [responseBody, setResponseBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorDetails, setErrorDetails] = useState<string | null>(null);

  const addHeader = () => {
    setHeaders([...headers, { key: '', value: '' }]);
  };

  const removeHeader = (index: number) => {
    setHeaders(headers.filter((_, idx) => idx !== index));
  };

  const updateHeader = (index: number, field: 'key' | 'value', val: string) => {
    const nextHeaders = [...headers];
    nextHeaders[index][field] = val;
    setHeaders(nextHeaders);
  };

  const sendRequest = async () => {
    setLoading(true);
    setErrorDetails(null);
    setResponseStatus(null);
    setResponseTime(null);
    setResponseBody('');
    setResponseHeaders({});

    const startTime = Date.now();

    try {
      const fetchHeaders = new Headers();
      headers.forEach((h) => {
        if (h.key.trim()) {
          fetchHeaders.append(h.key.trim(), h.value.trim());
        }
      });

      const options: RequestInit = {
        method,
        headers: fetchHeaders,
      };

      if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method) && requestBody) {
        options.body = requestBody;
      }

      const res = await fetch(url, options);
      const endTime = Date.now();
      setResponseTime(endTime - startTime);
      setResponseStatus(res.status);

      // Collect response headers
      const resHeaders: Record<string, string> = {};
      res.headers.forEach((value, name) => {
        resHeaders[name] = value;
      });
      setResponseHeaders(resHeaders);

      const contentType = res.headers.get('content-type') || '';
      const text = await res.text();

      if (contentType.includes('application/json')) {
        try {
          const parsed = JSON.parse(text);
          setResponseBody(JSON.stringify(parsed, null, 2));
        } catch {
          setResponseBody(text);
        }
      } else {
        setResponseBody(text);
      }
    } catch (err: any) {
      const endTime = Date.now();
      setResponseTime(endTime - startTime);
      setErrorDetails(
        err.message ||
        'CORS Policy limit or network resolution failure. Please check HTTPS permissions or endpoint existence.'
      );
    } finally {
      setLoading(false);
    }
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="api-tester-seo-heading">API Tester</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Test and debug GET, POST, PUT, and DELETE API endpoints with customizable headers and body setups in real-time.
          </p>
        </div>
      </section>

      {/* Main Sandbox Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Request Configurator Side (Col-7) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Request Sandbox</h2>

            {/* Address Bar */}
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                id="api-tester-method-select"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-extrabold text-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>

              <input
                id="api-tester-url-input"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://api.example.com/endpoint"
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-white font-mono text-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200"
              />

              <button
                onClick={sendRequest}
                disabled={loading || !url}
                className="py-3 px-6 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-200"
                id="api-tester-send-trigger"
              >
                {loading ? 'Sending...' : 'Send'}
              </button>
            </div>

            {/* Request Headers Section */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Headers</label>
                <button
                  onClick={addHeader}
                  className="text-xs font-bold text-blue-600 hover:underline"
                  id="api-tester-add-header"
                >
                  + Add Key Header
                </button>
              </div>

              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {headers.map((hdr, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Header Key"
                      value={hdr.key}
                      onChange={(e) => updateHeader(idx, 'key', e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-slate-800 font-mono text-xs outline-none focus:border-blue-600 transition-all duration-200"
                    />
                    <input
                      type="text"
                      placeholder="Value"
                      value={hdr.value}
                      onChange={(e) => updateHeader(idx, 'value', e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-slate-800 font-mono text-xs outline-none focus:border-blue-600 transition-all duration-200"
                    />
                    <button
                      onClick={() => removeHeader(idx)}
                      className="text-red-500 hover:text-red-700 text-xs font-black px-2 py-1 rounded"
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Request Body Area (Only for body-friendly HTTP verbs) */}
            {['POST', 'PUT', 'DELETE'].includes(method) && (
              <div>
                <label htmlFor="api-tester-body" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Request Body Payload (JSON)
                </label>
                <textarea
                  id="api-tester-body"
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  className="w-full h-40 p-3 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs font-mono leading-relaxed outline-none focus:border-blue-600 transition-all duration-200"
                />
              </div>
            )}
          </div>

          {/* Response Inspector Side (Col-5) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Response Inspector</h2>

            {/* Network stats boxes */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 border border-slate-200/50 p-3 rounded-xl text-center">
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">HTTP Status</span>
                <span
                  className={`text-lg font-black ${
                    responseStatus === null
                      ? 'text-slate-400'
                      : responseStatus >= 200 && responseStatus < 300
                      ? 'text-emerald-600'
                      : 'text-red-600'
                  }`}
                  id="api-tester-status-code"
                >
                  {responseStatus !== null ? responseStatus : '---'}
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200/50 p-3 rounded-xl text-center">
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Response Time</span>
                <span className="text-lg font-black text-blue-600" id="api-tester-response-time">
                  {responseTime !== null ? `${responseTime} ms` : '---'}
                </span>
              </div>
            </div>

            {/* Error notifications */}
            {errorDetails && (
              <div className="p-4 bg-amber-50 border border-amber-100 text-amber-700 text-xs font-medium rounded-xl leading-relaxed">
                <span className="font-bold block uppercase mb-1">CORS or Network Block Warning</span>
                {errorDetails}
              </div>
            )}

            {/* Body contents */}
            <div>
              <label htmlFor="api-tester-response-output" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Response Payload Body
              </label>
              <textarea
                id="api-tester-response-output"
                value={responseBody}
                readOnly
                placeholder="Trigger request to inspect dynamic responses here..."
                className="w-full h-64 p-3 rounded-xl border border-slate-100 bg-slate-50 text-slate-800 text-xs font-mono leading-relaxed outline-none resize-none"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
