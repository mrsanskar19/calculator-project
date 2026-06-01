'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function CountdownTimer() {
  const [hours, setHours] = useState<number>(0);
  const [minutes, setMinutes] = useState<number>(5);
  const [seconds, setSeconds] = useState<number>(0);

  const [totalTime, setTotalTime] = useState<number>(300); // 5 mins in seconds
  const [timeLeft, setTimeLeft] = useState<number>(300);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Play a synthesized beep sound using Web Audio API
  const playBeep = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
      gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      // Stop oscillator after 0.5s
      oscillator.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      console.warn('AudioContext not supported or blocked by browser policies.', e);
    }
  };

  const startTimer = () => {
    const total = (hours * 3600) + (minutes * 60) + seconds;
    if (total <= 0) return;

    if (!isPaused) {
      setTotalTime(total);
      setTimeLeft(total);
    }
    setIsActive(true);
    setIsPaused(false);
  };

  const pauseTimer = () => {
    setIsActive(false);
    setIsPaused(true);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsPaused(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setTimeLeft((hours * 3600) + (minutes * 60) + seconds);
  };

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsActive(false);
            setIsPaused(false);
            if (timerRef.current) clearInterval(timerRef.current);
            playBeep();
            // Optional continuous beeping or quick double beep
            setTimeout(playBeep, 600);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isActive]);

  // Adjust time when input changes (if not active/paused)
  useEffect(() => {
    if (!isActive && !isPaused) {
      const total = (hours * 3600) + (minutes * 60) + seconds;
      setTimeLeft(total);
      setTotalTime(total || 300);
    }
  }, [hours, minutes, seconds]);

  // Format seconds to HH:MM:SS
  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return [
      h > 0 ? String(h).padStart(2, '0') : null,
      String(m).padStart(2, '0'),
      String(s).padStart(2, '0')
    ].filter(Boolean).join(':');
  };

  // SVG parameters
  const radius = 90;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = totalTime > 0 
    ? circumference - (timeLeft / totalTime) * circumference 
    : circumference;

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 animate-fade-in text-slate-900">
      <div className="max-w-xl mx-auto">
        <Link
          href="/tools"
          className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 hover:underline mb-4"
        >
          &larr; Back to Directory
        </Link>

        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Countdown Timer
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Set custom countdown values, visualize progress in real-time, and get alert sound notification upon completion.
          </p>
        </header>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 p-8 space-y-8 flex flex-col items-center">
          
          {/* Graphical Progress Circle */}
          <div className="relative flex items-center justify-center w-60 h-60">
            <svg className="w-full h-full transform -rotate-90">
              {/* Back track */}
              <circle
                stroke="#F1F5F9"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={120}
                cy={120}
              />
              {/* Progress track */}
              <circle
                id="countdown-circle-progress"
                stroke="#2563EB"
                fill="transparent"
                strokeWidth={stroke}
                strokeDasharray={circumference + ' ' + circumference}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={120}
                cy={120}
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
            <div className="absolute text-center">
              <span className="block text-4xl font-black tracking-tight text-slate-950">
                {formatTime(timeLeft)}
              </span>
              <span className="text-xxs font-bold uppercase tracking-widest text-slate-500">
                {isActive ? 'Running' : isPaused ? 'Paused' : 'Ready'}
              </span>
            </div>
          </div>

          {/* Controls Input Fields */}
          {!isActive && !isPaused && (
            <div className="w-full grid grid-cols-3 gap-4">
              <div>
                <label htmlFor="countdown-input-hours" className="block text-xxs font-bold uppercase tracking-wider text-slate-500 text-center mb-1">
                  Hours
                </label>
                <input
                  type="number"
                  id="countdown-input-hours"
                  min="0"
                  max="24"
                  value={hours}
                  onChange={(e) => setHours(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full text-center rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold text-lg"
                />
              </div>

              <div>
                <label htmlFor="countdown-input-minutes" className="block text-xxs font-bold uppercase tracking-wider text-slate-500 text-center mb-1">
                  Minutes
                </label>
                <input
                  type="number"
                  id="countdown-input-minutes"
                  min="0"
                  max="59"
                  value={minutes}
                  onChange={(e) => setMinutes(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                  className="w-full text-center rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold text-lg"
                />
              </div>

              <div>
                <label htmlFor="countdown-input-seconds" className="block text-xxs font-bold uppercase tracking-wider text-slate-500 text-center mb-1">
                  Seconds
                </label>
                <input
                  type="number"
                  id="countdown-input-seconds"
                  min="0"
                  max="59"
                  value={seconds}
                  onChange={(e) => setSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                  className="w-full text-center rounded-lg border-slate-300 shadow-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 text-slate-900 font-bold text-lg"
                />
              </div>
            </div>
          )}

          {/* Quick presets */}
          {!isActive && !isPaused && (
            <div className="flex flex-wrap gap-2 justify-center w-full">
              {[1, 3, 5, 10, 15, 30].map((mins) => (
                <button
                  key={mins}
                  onClick={() => {
                    setHours(0);
                    setMinutes(mins);
                    setSeconds(0);
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-semibold text-slate-700 transition-colors"
                >
                  {mins}m
                </button>
              ))}
            </div>
          )}

          {/* Buttons Controls */}
          <div className="flex gap-4 w-full">
            {!isActive ? (
              <button
                id="countdown-btn-play"
                onClick={startTimer}
                disabled={timeLeft <= 0}
                className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                {isPaused ? 'Resume' : 'Start Timer'}
              </button>
            ) : (
              <button
                id="countdown-btn-pause"
                onClick={pauseTimer}
                className="flex-1 py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                Pause
              </button>
            )}

            <button
              id="countdown-btn-reset"
              onClick={resetTimer}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-0.5 border border-slate-200"
            >
              Reset
            </button>
          </div>

          <div className="text-center">
            <span className="text-xxs font-bold tracking-wider text-slate-400 uppercase">
              * Sound notification uses the HTML5 Web Audio Synthesizer.
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
