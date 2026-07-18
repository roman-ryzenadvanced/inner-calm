'use client';

import { useEffect, useRef, useState } from 'react';
import { useEMDRStore } from '@/lib/emdr-store';

export function BreathingCircle() {
  const { isSessionActive, isPaused, currentStep, sessionMode } = useEMDRStore();
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [phaseTime, setPhaseTime] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prevModeRef = useRef(false);

  const isBreathingMode = sessionMode === 'breathe' && currentStep === 'session' && isSessionActive && !isPaused;

  // Reset when breathing mode starts
  useEffect(() => {
    if (isBreathingMode && !prevModeRef.current) {
      // Use a callback to reset state without triggering the lint rule
      const id = requestAnimationFrame(() => {
        setPhase('inhale');
        setPhaseTime(0);
      });
      return () => cancelAnimationFrame(id);
    }
    prevModeRef.current = isBreathingMode;
  }, [isBreathingMode]);

  // Main interval timer - only updates phaseTime, phase change is via callback
  useEffect(() => {
    if (isBreathingMode) {
      intervalRef.current = setInterval(() => {
        setPhaseTime(prev => {
          const durations = [4, 7, 8]; // inhale, hold, exhale
          const currentPhaseIdx = phase === 'inhale' ? 0 : phase === 'hold' ? 1 : 2;
          const currentDuration = durations[currentPhaseIdx];
          const next = prev + 1;

          if (next >= currentDuration) {
            // Schedule phase change outside of the setState callback
            const nextPhase = phase === 'inhale' ? 'hold' : phase === 'hold' ? 'exhale' : 'inhale';
            setTimeout(() => setPhase(nextPhase), 0);
            return 0;
          }
          return next;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isBreathingMode, phase]);

  const phases = [
    { name: 'inhale' as const, duration: 4, label: 'Breathe In', scale: 1.6 },
    { name: 'hold' as const, duration: 7, label: 'Hold', scale: 1.6 },
    { name: 'exhale' as const, duration: 8, label: 'Breathe Out', scale: 0.6 },
  ];
  const currentPhaseConfig = phases[phase === 'inhale' ? 0 : phase === 'hold' ? 1 : 2];

  const progress = phaseTime / currentPhaseConfig.duration;
  const baseSize = 80;
  const targetSize = baseSize * currentPhaseConfig.scale;
  const currentSize = phase === 'exhale'
    ? baseSize + (targetSize - baseSize) * (1 - progress)
    : baseSize + (targetSize - baseSize) * progress;

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        <div
          className="rounded-full border-2 border-violet-400/30 transition-all duration-1000 ease-in-out flex items-center justify-center"
          style={{ width: currentSize + 40, height: currentSize + 40 }}
        >
          <div
            className="rounded-full transition-all duration-1000 ease-in-out flex items-center justify-center"
            style={{
              width: currentSize,
              height: currentSize,
              background: phase === 'inhale'
                ? 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, rgba(139,92,246,0.1) 100%)'
                : phase === 'hold'
                ? 'radial-gradient(circle, rgba(168,162,255,0.35) 0%, rgba(168,162,255,0.08) 100%)'
                : 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, rgba(99,102,241,0.05) 100%)',
              boxShadow: phase === 'inhale'
                ? '0 0 60px rgba(139,92,246,0.2)'
                : '0 0 30px rgba(139,92,246,0.1)',
            }}
          >
            <div className="text-center">
              <p className="text-sm sm:text-base font-medium text-violet-200">{currentPhaseConfig.label}</p>
              <p className="text-2xl sm:text-3xl font-light text-white/80 mt-1">{phaseTime}</p>
            </div>
          </div>
        </div>

        <svg className="absolute inset-0 -rotate-90" width={currentSize + 40} height={currentSize + 40}>
          <circle
            cx={(currentSize + 40) / 2}
            cy={(currentSize + 40) / 2}
            r={(currentSize + 40) / 2 - 4}
            fill="none"
            stroke="rgba(139,92,246,0.2)"
            strokeWidth="2"
          />
          <circle
            cx={(currentSize + 40) / 2}
            cy={(currentSize + 40) / 2}
            r={(currentSize + 40) / 2 - 4}
            fill="none"
            stroke="rgba(139,92,246,0.7)"
            strokeWidth="2"
            strokeDasharray={`${(currentSize + 40) * Math.PI - 8}`}
            strokeDashoffset={`${((currentSize + 40) * Math.PI - 8) * (1 - progress)}`}
            strokeLinecap="round"
            className="transition-all duration-300"
          />
        </svg>
      </div>

      <div className="flex gap-3">
        {phases.map((p) => (
          <div
            key={p.name}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
              phase === p.name
                ? 'bg-violet-500/20 text-violet-300 border border-violet-400/30'
                : 'text-slate-500 border border-transparent'
            }`}
          >
            {p.label} ({p.duration}s)
          </div>
        ))}
      </div>
    </div>
  );
}