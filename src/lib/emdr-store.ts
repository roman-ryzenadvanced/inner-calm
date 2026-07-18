import { create } from 'zustand';
import type { AmbientSoundType } from './audio-engine';

export type SessionMode = 'quick-calm' | 'butterfly-hug' | 'breathe' | 'safe-place' | 'bls-only';
export type BLSMode = 'visual' | 'audio' | 'tapping' | 'combined';

interface EMDRState {
  // Session
  sessionMode: SessionMode;
  isSessionActive: boolean;
  sessionStartTime: number | null;
  sessionDuration: number; // in seconds
  elapsedSeconds: number;

  // BLS Settings
  blsMode: BLSMode;
  bpm: number; // 30-120
  blsVolume: number; // 0-1
  toneFrequency: number; // Hz

  // Ambient
  ambientType: AmbientSoundType;
  ambientVolume: number; // 0-1

  // Visual settings
  visualSpeed: number; // 0.5-2x multiplier
  showTrail: boolean;

  // SUD Scale
  currentSUD: number; // 0-10

  // UI State
  currentStep: 'welcome' | 'setup' | 'session' | 'complete' | 'goals';
  isPaused: boolean;
  showInfo: boolean;

  // Actions
  setSessionMode: (mode: SessionMode) => void;
  setBLSMode: (mode: BLSMode) => void;
  setBPM: (bpm: number) => void;
  setBLSVolume: (vol: number) => void;
  setAmbientType: (type: AmbientSoundType) => void;
  setAmbientVolume: (vol: number) => void;
  setToneFrequency: (freq: number) => void;
  setVisualSpeed: (speed: number) => void;
  setShowTrail: (show: boolean) => void;
  setCurrentSUD: (sud: number) => void;
  setSessionDuration: (seconds: number) => void;
  setCurrentStep: (step: 'welcome' | 'setup' | 'session' | 'complete') => void;
  startSession: () => void;
  pauseSession: () => void;
  resumeSession: () => void;
  endSession: () => void;
  resetAll: () => void;
  tick: () => void;
}

const defaultState = {
  sessionMode: 'quick-calm' as SessionMode,
  isSessionActive: false,
  sessionStartTime: null,
  sessionDuration: 120, // 2 minutes default
  elapsedSeconds: 0,
  blsMode: 'combined' as BLSMode,
  bpm: 60,
  blsVolume: 0.5,
  toneFrequency: 300,
  ambientType: 'none' as AmbientSoundType,
  ambientVolume: 0.3,
  visualSpeed: 1.0,
  showTrail: true,
  currentSUD: 5,
  currentStep: 'welcome' as const,
  isPaused: false,
  showInfo: false,
};

export const useEMDRStore = create<EMDRState>((set, get) => ({
  ...defaultState,

  setSessionMode: (mode) => set({ sessionMode: mode }),
  setBLSMode: (mode) => set({ blsMode: mode }),
  setBPM: (bpm) => set({ bpm: Math.max(30, Math.min(120, bpm)) }),
  setBLSVolume: (vol) => set({ blsVolume: Math.max(0, Math.min(1, vol)) }),
  setAmbientType: (type) => set({ ambientType: type }),
  setAmbientVolume: (vol) => set({ ambientVolume: Math.max(0, Math.min(1, vol)) }),
  setToneFrequency: (freq) => set({ toneFrequency: Math.max(100, Math.min(800, freq)) }),
  setVisualSpeed: (speed) => set({ visualSpeed: Math.max(0.5, Math.min(2, speed)) }),
  setShowTrail: (show) => set({ showTrail: show }),
  setCurrentSUD: (sud) => set({ currentSUD: Math.max(0, Math.min(10, sud)) }),
  setSessionDuration: (seconds) => set({ sessionDuration: seconds }),
  setCurrentStep: (step) => set({ currentStep: step }),

  startSession: () => set({
    isSessionActive: true,
    isPaused: false,
    sessionStartTime: Date.now(),
    elapsedSeconds: 0,
    currentStep: 'session',
  }),

  pauseSession: () => set({ isPaused: true }),
  resumeSession: () => set({ isPaused: false }),

  endSession: () => set({
    isSessionActive: false,
    isPaused: false,
    sessionStartTime: null,
    currentStep: 'complete',
  }),

  resetAll: () => set({ ...defaultState }),

  tick: () => {
    const { isSessionActive, isPaused, sessionDuration, elapsedSeconds, currentStep } = get();
    if (!isSessionActive || isPaused || currentStep !== 'session') return;
    
    const newElapsed = elapsedSeconds + 1;
    if (newElapsed >= sessionDuration) {
      set({ elapsedSeconds: sessionDuration, isSessionActive: false, currentStep: 'complete' });
    } else {
      set({ elapsedSeconds: newElapsed });
    }
  },
}));