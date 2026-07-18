'use client';

import { useEffect, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEMDRStore } from '@/lib/emdr-store';
import { emdrEngine } from '@/lib/emdr-engine';
import { EyeTracker } from '@/components/emdr/eye-tracker';
import { TappingGuide } from '@/components/emdr/tapping-guide';
import { BreathingCircle } from '@/components/emdr/breathing-circle';
import { AmbientMixer } from '@/components/emdr/ambient-mixer';
import { SessionControls } from '@/components/emdr/session-controls';
import { SUDScale } from '@/components/emdr/sud-scale';
import { SessionSelector } from '@/components/emdr/session-selector';

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

// ==================== WELCOME SCREEN ====================
function WelcomeScreen() {
  const { setCurrentStep } = useEMDRStore();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-[80vh] text-center px-6"
    >
      {/* Logo / Brand */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="relative mb-8"
      >
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-violet-500/20 to-indigo-600/20 border border-violet-400/20 flex items-center justify-center">
          <span className="text-4xl sm:text-5xl">🧠</span>
        </div>
        <div className="absolute -inset-4 rounded-[2rem] bg-violet-500/5 blur-2xl" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-2xl sm:text-3xl md:text-4xl font-light text-white tracking-tight"
      >
        Inner Calm
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="text-sm sm:text-base text-slate-400 mt-3 max-w-md leading-relaxed"
      >
        Bilateral stimulation for stress relief, inspired by EMDR therapy. 
        Calm your nervous system in seconds.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-10 w-full max-w-xs"
      >
        <button
          onClick={() => setCurrentStep('setup')}
          className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 
            text-white font-medium text-sm shadow-lg shadow-violet-500/20
            hover:shadow-violet-500/30 hover:from-violet-500 hover:to-indigo-500
            active:scale-[0.98] transition-all duration-200"
        >
          Begin Session
        </button>
        <p className="text-[10px] text-slate-600 mt-3">
          Free &amp; private. No account needed.
        </p>
      </motion.div>

      {/* Safety note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-8 max-w-md"
      >
        <div className="rounded-xl bg-amber-500/5 border border-amber-500/10 p-4">
          <p className="text-[11px] text-amber-300/70 leading-relaxed">
            <span className="font-medium text-amber-300/90">Important:</span> This tool provides 
            bilateral stimulation for stress relief and nervous system calming. It is not a substitute 
            for professional EMDR therapy. If you have complex trauma, PTSD, or dissociative symptoms, 
            please work with a licensed EMDR therapist. Safe for all ages when used for general stress relief.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ==================== SETUP SCREEN ====================
function SetupScreen() {
  const { setCurrentStep, startSession, sessionMode, ambientType, bpm, blsMode, blsVolume, toneFrequency } = useEMDRStore();

  const handleStart = useCallback(() => {
    // Configure and start audio engine
    emdrEngine.setBPM(bpm);
    emdrEngine.setBLSVolume(blsVolume);
    emdrEngine.setToneFrequency(toneFrequency);

    // Start BLS if needed
    if (blsMode === 'audio' || blsMode === 'combined') {
      emdrEngine.startBLS();
    }

    // Start ambient if selected
    if (ambientType !== 'none') {
      emdrEngine.startAmbient(ambientType);
    }

    startSession();
  }, [blsMode, ambientType, bpm, blsVolume, toneFrequency, startSession]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen px-4 py-6 sm:py-8 max-w-2xl mx-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setCurrentStep('welcome')}
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <span className="text-xs text-slate-500">Setup</span>
      </div>

      <div className="space-y-8">
        {/* Session type */}
        <SessionSelector />

        {/* Session controls */}
        <div className="rounded-2xl bg-white/[0.02] border border-white/5 p-4 sm:p-5">
          <SessionControls />
        </div>

        {/* Ambient sounds */}
        <div className="rounded-2xl bg-white/[0.02] border border-white/5 p-4 sm:p-5">
          <AmbientMixer />
        </div>

        {/* SUD check (pre-session) */}
        <div className="rounded-2xl bg-white/[0.02] border border-white/5 p-4 sm:p-5">
          <SUDScale />
        </div>

        {/* Start button */}
        <div className="pb-8">
          <button
            onClick={handleStart}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 
              text-white font-medium text-sm shadow-lg shadow-violet-500/20
              hover:shadow-violet-500/30 hover:from-violet-500 hover:to-indigo-500
              active:scale-[0.98] transition-all duration-200"
          >
            Start Session
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ==================== SESSION SCREEN ====================
function SessionScreen() {
  const {
    isPaused, pauseSession, resumeSession, endSession,
    elapsedSeconds, sessionDuration, sessionMode, blsMode, bpm, ambientType, blsVolume,
    isSessionActive, currentStep, tick,
  } = useEMDRStore();

  // Timer tick
  useEffect(() => {
    const interval = setInterval(() => {
      tick();
    }, 1000);
    return () => clearInterval(interval);
  }, [tick]);

  // Sync audio engine state
  useEffect(() => {
    if (currentStep === 'session' && isSessionActive && !isPaused) {
      if (blsMode === 'audio' || blsMode === 'combined') {
        if (!emdrEngine.getIsBLSActive()) emdrEngine.startBLS();
      }
      if (ambientType !== 'none' && !emdrEngine.getIsAmbientActive()) {
        emdrEngine.startAmbient(ambientType);
      }
    }
    if (isPaused) {
      emdrEngine.stopBLS();
    }
    if (currentStep === 'complete' || !isSessionActive) {
      emdrEngine.stopBLS();
      emdrEngine.stopAmbient();
    }
  }, [currentStep, isSessionActive, isPaused, blsMode, ambientType]);

  const progress = (elapsedSeconds / sessionDuration) * 100;
  const timeLeft = sessionDuration - elapsedSeconds;

  const safePlacePrompts = [
    "Imagine a place where you feel completely safe and at peace...",
    "Notice the colors around you. What do you see?",
    "Feel the temperature. Is it warm or cool?",
    "What sounds can you hear in this place?",
    "Notice any scents or fragrances...",
    "Feel the ground beneath you. Feel supported.",
    "Let this place fill you with calm and safety.",
    "You can return here anytime you need peace.",
  ];
  const [promptIndex, setPromptIndex] = useState(0);

  useEffect(() => {
    if (sessionMode === 'safe-place' && !isPaused && isSessionActive) {
      const interval = setInterval(() => {
        setPromptIndex(i => (i + 1) % safePlacePrompts.length);
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [sessionMode, isPaused, isSessionActive]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col px-4 py-4 sm:py-6 max-w-2xl mx-auto"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${isPaused ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'}`} />
          <span className="text-xs text-slate-400">
            {isPaused ? 'Paused' : sessionMode === 'quick-calm' ? 'Calming...' : 
             sessionMode === 'butterfly-hug' ? 'Butterfly Hug' :
             sessionMode === 'breathe' ? 'Breathing' :
             sessionMode === 'safe-place' ? 'Safe Place' : 'Session'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={isPaused ? resumeSession : pauseSession}
            className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors"
          >
            {isPaused ? (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            )}
          </button>
          <button
            onClick={endSession}
            className="p-2 rounded-lg bg-white/[0.05] hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[10px] text-slate-500 font-mono">{formatTime(elapsedSeconds)}</span>
          <span className="text-[10px] text-slate-500 font-mono">{formatTime(timeLeft)} remaining</span>
        </div>
      </div>

      {/* Main session area */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        {/* Breathing circle for breathe mode */}
        {sessionMode === 'breathe' && <BreathingCircle />}

        {/* Safe place visualization */}
        {sessionMode === 'safe-place' && !isPaused && (
          <motion.div
            key={promptIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center px-4"
          >
            <p className="text-lg sm:text-xl text-slate-200 font-light leading-relaxed italic">
              &ldquo;{safePlacePrompts[promptIndex]}&rdquo;
            </p>
          </motion.div>
        )}

        {sessionMode === 'safe-place' && isPaused && (
          <p className="text-slate-500 text-sm">Paused - tap play to continue</p>
        )}

        {/* Visual BLS - eye tracker */}
        {(blsMode === 'visual' || blsMode === 'combined') && (
          <div className="w-full">
            <EyeTracker />
          </div>
        )}

        {/* Tapping guide */}
        {(blsMode === 'tapping' || blsMode === 'combined') && sessionMode === 'butterfly-hug' && (
          <div className="w-full">
            <TappingGuide />
          </div>
        )}

        {/* Butterfly hug for combined mode too */}
        {blsMode === 'combined' && sessionMode !== 'butterfly-hug' && (
          <div className="w-full">
            <TappingGuide />
          </div>
        )}

        {/* SUD check during session (smaller, inline) */}
        <div className="w-full max-w-sm mt-4">
          <InlineSUD />
        </div>
      </div>

      {/* Quick volume controls during session */}
      <div className="mt-6 pb-4 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500">Tone</span>
          <input
            type="range"
            min="0"
            max="100"
            value={blsVolume * 100}
            onChange={(e) => {
              const v = Number(e.target.value) / 100;
              useEMDRStore.getState().setBLSVolume(v);
              emdrEngine.setBLSVolume(v);
            }}
            className="w-20 h-1 bg-white/10 rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-400
              [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3
              [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-violet-400 [&::-moz-range-thumb]:border-0"
          />
        </div>
      </div>
    </motion.div>
  );
}

function InlineSUD() {
  const { currentSUD, setCurrentSUD } = useEMDRStore();
  return (
    <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/[0.02] border border-white/5">
      <span className="text-[10px] text-slate-500 shrink-0">Distress:</span>
      <div className="flex gap-1 flex-1">
        {[0,1,2,3,4,5,6,7,8,9,10].map(v => (
          <button
            key={v}
            onClick={() => setCurrentSUD(v)}
            className={`flex-1 h-5 rounded text-[9px] font-mono transition-all duration-200 ${
              v <= currentSUD
                ? v <= 3 ? 'bg-emerald-500/20 text-emerald-400' : v <= 6 ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400'
                : 'bg-white/[0.03] text-slate-600'
            }`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}

// ==================== COMPLETE SCREEN ====================
function CompleteScreen() {
  const { resetAll, currentSUD, elapsedSeconds, sessionMode } = useEMDRStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-[80vh] text-center px-6"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 
          border border-emerald-400/20 flex items-center justify-center mb-6"
      >
        <span className="text-4xl">✨</span>
      </motion.div>

      <h2 className="text-xl sm:text-2xl font-light text-white mb-2">Session Complete</h2>
      <p className="text-sm text-slate-400 mb-8 max-w-sm">
        Take a moment to notice how you feel. You can always come back for another session.
      </p>

      {/* Session summary */}
      <div className="w-full max-w-xs space-y-3 mb-8">
        <div className="flex justify-between py-2 border-b border-white/5">
          <span className="text-xs text-slate-500">Duration</span>
          <span className="text-xs text-slate-300 font-mono">{formatTime(elapsedSeconds)}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-white/5">
          <span className="text-xs text-slate-500">Current Distress</span>
          <span className={`text-xs font-mono ${
            currentSUD <= 3 ? 'text-emerald-400' : currentSUD <= 6 ? 'text-amber-400' : 'text-red-400'
          }`}>
            {currentSUD}/10
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        <button
          onClick={resetAll}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 
            text-white font-medium text-sm shadow-lg shadow-violet-500/20
            hover:shadow-violet-500/30 hover:from-violet-500 hover:to-indigo-500
            active:scale-[0.98] transition-all duration-200"
        >
          New Session
        </button>
        <button
          onClick={() => { emdrEngine.dispose(); resetAll(); }}
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors py-2"
        >
          Return to Home
        </button>
      </div>
    </motion.div>
  );
}

// ==================== MAIN APP ====================
export default function EMDRApp() {
  const { currentStep } = useEMDRStore();

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      emdrEngine.dispose();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Subtle background pattern */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full rounded-full bg-violet-500/[0.03] blur-[120px]" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full rounded-full bg-indigo-500/[0.03] blur-[120px]" />
      </div>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {currentStep === 'welcome' && <WelcomeScreen key="welcome" />}
          {currentStep === 'setup' && <SetupScreen key="setup" />}
          {currentStep === 'session' && <SessionScreen key="session" />}
          {currentStep === 'complete' && <CompleteScreen key="complete" />}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer className="relative z-10 pb-6 pt-4 text-center">
        <p className="text-[10px] text-slate-600">
          Bilateral stimulation tool for stress relief. Not a substitute for professional therapy.
        </p>
      </footer>
    </div>
  );
}

