'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ContentIdeaGenerator() {
  const [selectedNiche, setSelectedNiche] = useState('technology');
  const [ideas, setIdeas] = useState<{ title: string; type: string; hook: string; description: string }[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const niches = [
    { id: 'technology', name: '💻 Coding & Tech', icon: '⚡' },
    { id: 'finance', name: '📈 Personal Finance', icon: '₹' },
    { id: 'cooking', name: '🍳 Cooking & Food', icon: '🥗' },
    { id: 'travel', name: '✈️ Travel & Adventure', icon: '🌄' },
    { id: 'wellness', name: '🧘 Health & Wellness', icon: '🍏' }
  ];

  const nicheIdeas = {
    technology: [
      {
        title: 'Building a SaaS with Next.js & Serverless in 24 Hours',
        type: 'Tutorial / Walkthrough',
        hook: 'I built a fully functional billing SaaS in 1 day from scratch. Here is my tech stack.',
        description: 'Detailing serverless databases, Next.js API routes, and Tailwind components.'
      },
      {
        title: '5 Git Commands Every Professional Developer Must Know',
        type: 'Quick Tips List',
        hook: 'Stop using basic commit/push. These Git hacks will save you 10+ hours a week!',
        description: 'Covers interactive rebasing, reflog recovery, cherry-picks, and clean commits.'
      },
      {
        title: 'Is AI Actually Replacing Junior Developers in 2026?',
        type: 'Opinion / Discussion',
        hook: 'I interviewed 10 engineering managers. Their answers surprised me completely.',
        description: 'Analyzing code generation limitations and how to prompt effectively.'
      }
    ],
    finance: [
      {
        title: 'How I Manage My Salary Using the 50/30/20 Rule in India',
        type: 'Personal Case Study',
        hook: 'Saving ₹20,000 every single month is possible with this simple budgeting layout.',
        description: 'Covers rent scaling, mutual fund investments, and handling emergency funds.'
      },
      {
        title: 'Top 3 High-Yield Mutual Funds to Invest ₹5,000 Monthly',
        type: 'Financial Guide',
        hook: 'Do not leave your money in savings accounts. Start compounding your wealth today.',
        description: 'Evaluating risk parameters, historical growth indicators, and tax saving funds.'
      },
      {
        title: '5 Common Credit Card Mistakes That Ruin Your CIBIL Score',
        type: 'Informational Alert',
        hook: 'A low credit score can stop you from getting home loans. Watch out for these 5 traps.',
        description: 'Explaining utilization ratios, late payment penalties, and clean payment cycles.'
      }
    ],
    cooking: [
      {
        title: '15-Minute Restaurant Style Paneer Butter Masala at Home',
        type: 'Fast Recipe Video',
        hook: 'No long prep needed. This instant creamy recipe tastes just like your favorite dhaba!',
        description: 'Using blender shortcuts, perfect spices measurement, and cooking tips.'
      },
      {
        title: '7 Meal Prep Hacks That Will Save You 5 Hours Every Week',
        type: 'Lifestyle Guide',
        hook: 'Cooking daily is exhausting. Here is how I prep all my proteins and veggies on Sunday.',
        description: 'Covers safe food storage container systems, freezing strategies, and grocery templates.'
      },
      {
        title: 'The Ultimate Guide to Perfecting Soft Roti (Every Single Time)',
        type: 'Pro Masterclass',
        hook: 'If your rotis turn into hard papads, you are making these 3 critical kneading mistakes!',
        description: 'Explaining water-to-flour ratios, resting time, and griddle heat rules.'
      }
    ],
    travel: [
      {
        title: 'How to Back Pack in Ladakh for 10 Days Under ₹15,000',
        type: 'Budget Itinerary',
        hook: 'Yes, Ladakh is cheap if you avoid tourist taxis and book local homestays instead.',
        description: 'Providing detailed transit schedules, permit pricing guide, and map guidelines.'
      },
      {
        title: '5 Underrated Offbeat Destinations in Himachal Pradesh for 2026',
        type: 'Travel Guide List',
        hook: 'Skip Manali and Shimla. These gorgeous quiet valleys have zero crowd and better views.',
        description: 'Exploring hidden lakes, local food spots, and hiking trails guidelines.'
      },
      {
        title: 'My Solo Travel Survival Guide: What is Inside My 40L Backpack?',
        type: 'Gear Breakdown',
        hook: 'Packing light is an art. These 10 travel essentials saved me during a mountain storm.',
        description: 'Reviewing weatherproofing gear, offline mapping, and portable batteries.'
      }
    ],
    wellness: [
      {
        title: '10-Minute Morning Stretching Routine for Lower Back Stiffness',
        type: 'Health Workout',
        hook: 'Sitting at a developer desk for 8 hours is killing your back. Do these 4 stretches daily.',
        description: 'Simple gentle yoga poses that require no extra equipment.'
      },
      {
        title: 'How Giving Up Sugar for 30 Days Transformed My Focus and Energy',
        type: 'Personal Experiment',
        hook: 'No mid-day crashes, clearer skin, and better sleep. Here is exactly what happened.',
        description: 'Tracking blood glucose feel, meal replacements, and handling sugar cravings.'
      },
      {
        title: '5 Deep Breathing Exercises to Instantly Reduce Work Stress',
        type: 'Mental Wellness',
        hook: 'When project deadlines pile up, use this 4-7-8 breathing tactic to calm your nervous system.',
        description: 'Explaining physiological sighs, heart rate control, and mindfulness triggers.'
      }
    ]
  };

  const generateIdeas = () => {
    const list = nicheIdeas[selectedNiche as keyof typeof nicheIdeas] || nicheIdeas.technology;
    setIdeas(list);
  };

  useEffect(() => {
    generateIdeas();
  }, [selectedNiche]);

  const copyIdea = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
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
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-950" id="content-ideas-seo-heading">Content Idea Generator</h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">
            Discover highly-engaging video hooks, formats, and outline ideas across 5 major content niches under Calculix.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Niches Sidebar */}
          <div className="md:col-span-1 bg-white border border-slate-200 p-6 rounded-2xl shadow-lg space-y-4">
            <h2 className="text-lg font-bold text-slate-950 border-b border-slate-100 pb-3">Target Niches</h2>
            <div className="flex flex-col gap-2">
              {niches.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setSelectedNiche(n.id)}
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl border text-sm font-bold text-left transition-all duration-200 ${
                    selectedNiche === n.id
                      ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-sm'
                      : 'border-slate-100 bg-white text-slate-700 hover:border-slate-200'
                  }`}
                  id={`content-idea-niche-${n.id}`}
                >
                  <span className="text-lg">{n.icon}</span>
                  {n.name}
                </button>
              ))}
            </div>
          </div>

          {/* Ideas List */}
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-slate-950 px-1">Curated Topic Blueprint</h2>
            
            {ideas.map((idea, index) => {
              const fullText = `Title: ${idea.title}\nType: ${idea.type}\nHook: ${idea.hook}\nDetails: ${idea.description}`;
              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200 p-6 rounded-2xl shadow-md space-y-4 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
                >
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <span className="text-[10px] bg-blue-50 border border-blue-100 text-blue-600 font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {idea.type}
                    </span>
                    <button
                      onClick={() => copyIdea(fullText, index)}
                      className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all duration-200 ${
                        copiedIndex === index
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 text-white hover:bg-slate-950'
                      }`}
                      id={`content-idea-copy-btn-${index}`}
                    >
                      {copiedIndex === index ? 'Copied' : 'Copy blueprint'}
                    </button>
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-slate-950 mb-1.5">{idea.title}</h3>
                    <p className="text-sm text-slate-600 font-medium italic mb-3">
                      &ldquo;{idea.hook}&rdquo;
                    </p>
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed border-l-2 border-slate-200 pl-3">
                      {idea.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
