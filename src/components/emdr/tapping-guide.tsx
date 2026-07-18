'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useEMDRStore } from '@/lib/emdr-store';
import { emdrEngine } from '@/lib/emdr-engine';
import { useT } from '@/lib/i18n-context';

export function TappingGuide() {
  const { t } = useT();
  const { bpm, isSessionActive, isPaused, blsMode, currentStep, visualSpeed } = useEMDRStore();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tapRef = useRef<'left' | 'right'>('left');
  const [activeSide, setActiveSide] = useState<'left' | 'right' | null>(null);
  const activeSideRef = useRef<'left' | 'right' | null>(null);

  const isActive = currentStep === 'session' && isSessionActive && !isPaused && (blsMode === 'tapping' || blsMode === 'combined');

  const clearActive = useCallback(() => {
    const prev = activeSideRef.current;
    activeSideRef.current = null;
    if (prev !== null) {
      requestAnimationFrame(() => setActiveSide(null));
    }
  }, []);

  useEffect(() => {
    if (isActive) {
      const intervalMs = (60000 / bpm) / visualSpeed;
      timerRef.current = setInterval(() => {
        tapRef.current = tapRef.current === 'left' ? 'right' : 'left';
        const side = tapRef.current;
        activeSideRef.current = side;
        requestAnimationFrame(() => setActiveSide(side));
        
        emdrEngine.playTap(side === 'left');

        setTimeout(clearActive, intervalMs * 0.4);
      }, intervalMs);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      clearActive();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, bpm, visualSpeed, clearActive]);

  return (
    <div className="relative w-full rounded-2xl bg-gradient-to-b from-slate-800/40 to-slate-900/60 border border-white/5 p-6 sm:p-8">
      <div className="flex items-center justify-center gap-4 sm:gap-8 md:gap-16">
        <div className="flex flex-col items-center gap-3">
          <div
            className={`w-16 h-20 sm:w-20 sm:h-24 rounded-2xl border-2 transition-all duration-150 flex items-center justify-center ${
              activeSide === 'left'
                ? 'border-violet-400 bg-violet-500/20 shadow-lg shadow-violet-500/20 scale-110'
                : 'border-white/10 bg-white/5'
            }`}
          >
            <span className="text-2xl sm:text-3xl">🤚</span>
          </div>
          <span className={`text-xs sm:text-sm font-medium transition-colors ${
            activeSide === 'left' ? 'text-violet-300' : 'text-slate-500'
          }`}>
            {t('left')}
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className={`text-3xl sm:text-4xl transition-transform duration-300 ${
            activeSide ? 'scale-110' : 'scale-100'
          }`}>
            🦋
          </div>
          <span className="text-[10px] sm:text-xs text-slate-500">{t('butterflyHug')}</span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div
            className={`w-16 h-20 sm:w-20 sm:h-24 rounded-2xl border-2 transition-all duration-150 flex items-center justify-center ${
              activeSide === 'right'
                ? 'border-violet-400 bg-violet-500/20 shadow-lg shadow-violet-500/20 scale-110'
                : 'border-white/10 bg-white/5'
            }`}
          >
            <span className="text-2xl sm:text-3xl">🤚</span>
          </div>
          <span className={`text-xs sm:text-sm font-medium transition-colors ${
            activeSide === 'right' ? 'text-violet-300' : 'text-slate-500'
          }`}>
            {t('right')}
          </span>
        </div>
      </div>

      {isActive && (
        <p className="text-center text-xs text-slate-400 mt-4">
          {t('crossArms')}
        </p>
      )}
    </div>
  );
}