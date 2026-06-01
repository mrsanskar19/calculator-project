'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface AgendaItem {
  id: string;
  topic: string;
  duration: number; // in minutes
  owner: string;
}

export default function MeetingAgendaGenerator() {
  const [meetingTitle, setMeetingTitle] = useState<string>('Q2 Strategic Alignment & Planning');
  const [objective, setObjective] = useState<string>('Review quarterly project deliverables, discuss budget allocations, and align team targets.');
  const [meetingDate, setMeetingDate] = useState<string>('2026-06-15');
  const [meetingLocation, setMeetingLocation] = useState<string>('Zoom Conference Room A');

  const [agendaItems, setAgendaItems] = useState<AgendaItem[]>([
    { id: '1', topic: 'Welcome & Kickoff Notes', duration: 10, owner: 'Siddharth' },
    { id: '2', topic: 'Product Milestone Review', duration: 25, owner: 'Ananya' },
    { id: '3', topic: 'Budget & Cost Auditing', duration: 15, owner: 'Kabir' },
    { id: '4', topic: 'Q&A and Next Operational Steps', duration: 10, owner: 'All Staff' },
  ]);

  const [newTopic, setNewTopic] = useState<string>('');
  const [newDuration, setNewDuration] = useState<number>(15);
  const [newOwner, setNewOwner] = useState<string>('');

  const [totalDuration, setTotalDuration] = useState<number>(0);

  useEffect(() => {
    const total = agendaItems.reduce((sum, item) => sum + item.duration, 0);
    setTotalDuration(total);
  }, [agendaItems]);

  const addAgendaItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopic.trim()) return;
    const newItem: AgendaItem = {
      id: Date.now().toString(),
      topic: newTopic,
      duration: newDuration,
      owner: newOwner || 'TBD',
    };
    setAgendaItems([...agendaItems, newItem]);
    setNewTopic('');
    setNewDuration(15);
    setNewOwner('');
  };

  const deleteAgendaItem = (id: string) => {
    setAgendaItems(agendaItems.filter((item) => item.id !== id));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 animate-fade-in print:bg-white print:text-black">
      {/* Header Banner - Hidden during Print */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 text-center relative border-b border-slate-100 overflow-hidden print:hidden">
        <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/tools" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4">
            &larr; Back to Directory
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950">Meeting Agenda Planner</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Draft, prioritize, and print structured meeting agenda timelines to keep business boards productive and on schedule.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Controls - Hidden during Print */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 rounded-2xl shadow-lg space-y-6 print:hidden">
            <h2 className="text-lg font-bold text-slate-950">1. Meeting Details</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Meeting Title</label>
                <input
                  type="text"
                  id="agenda-input-title"
                  value={meetingTitle}
                  onChange={(e) => setMeetingTitle(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Objective / Goals</label>
                <textarea
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 font-medium text-slate-800 text-xs h-16"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-medium text-slate-850 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={meetingLocation}
                    onChange={(e) => setMeetingLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-medium text-slate-850 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Add Agenda Item */}
            <div className="border-t border-slate-100 pt-4 space-y-4">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">2. Add Timeline Slot</h2>
              <form onSubmit={addAgendaItem} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Topic</label>
                  <input
                    type="text"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    placeholder="e.g. Financial Review"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Mins</label>
                    <input
                      type="number"
                      value={newDuration}
                      onChange={(e) => setNewDuration(Math.max(1, parseInt(e.target.value) || 15))}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Lead</label>
                    <input
                      type="text"
                      value={newOwner}
                      onChange={(e) => setNewOwner(e.target.value)}
                      placeholder="e.g. Siddharth"
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  + Append Agenda Slot
                </button>
              </form>
            </div>
          </div>

          {/* Agenda Output Preview Sheet */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center print:hidden">
              <span className="text-xs font-black uppercase tracking-wider text-slate-400">Print Preview Document</span>
              <button
                type="button"
                id="agenda-button-print"
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print Agenda Packet
              </button>
            </div>

            {/* Structured Agenda sheet */}
            <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-2xl shadow-xl space-y-6 print:border-none print:shadow-none print:p-0">
              {/* Header */}
              <div className="border-b border-slate-100 pb-4 text-slate-900 print:border-slate-300">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block">Operational Agenda</span>
                <h3 className="text-xl sm:text-2xl font-black mt-1">{meetingTitle}</h3>
                
                <div className="grid grid-cols-2 gap-4 mt-4 text-[11px] text-slate-500 font-medium">
                  <div><span className="font-bold text-slate-700">Platform/Location:</span> {meetingLocation}</div>
                  <div className="text-right"><span className="font-bold text-slate-700">Date:</span> {meetingDate}</div>
                </div>
              </div>

              {/* Goal block */}
              <div className="bg-slate-50 p-4 rounded-xl text-xs leading-relaxed text-slate-600 border border-slate-100">
                <span className="font-bold text-slate-900 uppercase block mb-1">Target Objective</span>
                {objective}
              </div>

              {/* Proportional Duration Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>Visual Timeline Composition</span>
                  <span className="text-blue-600">{totalDuration} Total Minutes</span>
                </div>
                <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden flex">
                  {agendaItems.map((item, idx) => {
                    const widthPercent = totalDuration > 0 ? (item.duration / totalDuration) * 100 : 0;
                    const colors = ['bg-blue-600', 'bg-indigo-500', 'bg-sky-400', 'bg-emerald-500', 'bg-purple-500'];
                    const color = colors[idx % colors.length];
                    return (
                      <div
                        key={item.id}
                        className={`${color} h-full transition-all`}
                        style={{ width: `${widthPercent}%` }}
                        title={`${item.topic} (${item.duration}m)`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Table */}
              <div className="space-y-2">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold">
                      <th className="py-2">Slot Topic</th>
                      <th className="py-2">Lead</th>
                      <th className="py-2 text-right">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {agendaItems.map((item) => (
                      <tr key={item.id} className="border-b border-slate-100">
                        <td className="py-3 font-bold text-slate-800">{item.topic}</td>
                        <td className="py-3 text-slate-500 font-semibold">{item.owner}</td>
                        <td className="py-3 text-right font-bold text-slate-950">{item.duration} mins</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
