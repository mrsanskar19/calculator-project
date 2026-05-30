'use client';

import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setIsSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-[#0a192f]">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#0a192f] via-[#0d223f] to-[#172a45] text-white py-20 px-4 sm:px-6 lg:px-8 text-center relative border-b border-[#172a45]">
        <div className="max-w-4xl mx-auto relative z-10">
          {/* Single H1 on Page */}
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4" id="contact-us-title">Contact Us</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Have questions, feedback, or custom tool requests? Reach out and we will get back to you shortly.
          </p>
        </div>
      </section>

      {/* Form Container */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full flex-1">
        <div className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-100 shadow-xl">
          {isSubmitted ? (
            <div className="text-center py-8" id="contact-success-state">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f] mb-4">Message Sent!</h2>
              <p className="text-slate-500 mb-8 max-w-md mx-auto leading-relaxed">
                Thank you for contacting us, <strong>{formData.name}</strong>. Our support team will review your message and reach out to you within 24 hours.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: '', email: '', subject: '', message: '' });
                }}
                className="px-6 py-3 bg-[#0a192f] hover:bg-[#172a45] text-white font-bold rounded-xl shadow-md transition-colors"
                id="btn-contact-reset"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
              <h2 className="text-2xl font-bold text-[#0a192f] mb-6 tracking-tight">Get in Touch</h2>
              
              {error && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-lg shadow-sm" id="contact-error-banner">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-input-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-[#0a192f] focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 bg-slate-50 focus:bg-white"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-input-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-[#0a192f] focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 bg-slate-50 focus:bg-white"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="contact-input-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-[#0a192f] focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 bg-slate-50 focus:bg-white"
                  placeholder="Inquiry or custom request"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="contact-input-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-[#0a192f] focus:ring-4 focus:ring-blue-50 transition-all font-medium text-slate-800 bg-slate-50 focus:bg-white resize-none"
                  placeholder="Describe your inquiry here..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#0a192f] hover:bg-[#172a45] active:bg-[#1b3a60] text-white font-bold rounded-xl shadow-lg transition-colors cursor-pointer"
                id="btn-contact-submit"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
