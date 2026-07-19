'use client';

import { useEffect, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEMDRStore } from '@/lib/emdr-store';
import { emdrEngine } from '@/lib/emdr-engine';
import { useProgressStore, type Goal } from '@/lib/progress-store';
import { I18nProvider, useT, langNames, langFlags, isRTL, type Lang } from '@/lib/i18n-context';
import { EyeTracker } from '@/components/emdr/eye-tracker';
import { TappingGuide } from '@/components/emdr/tapping-guide';
import { BreathingCircle } from '@/components/emdr/breathing-circle';
import { AmbientMixer } from '@/components/emdr/ambient-mixer';
import { SessionControls } from '@/components/emdr/session-controls';
import { SUDScale } from '@/components/emdr/sud-scale';
import { SessionSelector } from '@/components/emdr/session-selector';

function formatTime(s: number) { return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; }

// ---- Language Picker ----
function LangPicker() {
  const { lang, setLang } = useT();
  const langs: Lang[] = ['en','ru','he'];
  return (
    <div className="flex items-center gap-1.5 bg-white/[0.04] rounded-2xl p-1 border border-white/[0.06]">
      {langs.map(l => (
        <button key={l} onClick={() => setLang(l)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-300 ${
            lang === l ? 'bg-white/10 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'
          }`}>
          <span>{langFlags[l]}</span>
          <span className="hidden sm:inline">{langNames[l]}</span>
        </button>
      ))}
    </div>
  );
}

// ---- Glass Card ----
function Glass({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] ${className}`}>
      {children}
    </div>
  );
}

// ---- Score Badge (shown on welcome) ----
function ScoreBadge() {
  const { t } = useT();
  const { totalPoints, level, currentStreak, totalSessions, totalMinutes } = useProgressStore();
  return (
    <div className="flex items-center justify-center gap-5 sm:gap-8 py-3">
      <div className="text-center">
        <p className="text-2xl font-light text-violet-300 tabular-nums">{totalPoints}</p>
        <p className="text-[10px] text-slate-500 mt-0.5">{t('points')}</p>
      </div>
      <div className="w-px h-8 bg-white/[0.06]" />
      <div className="text-center">
        <p className="text-2xl font-light text-amber-300 tabular-nums">{level}</p>
        <p className="text-[10px] text-slate-500 mt-0.5">{t('level')}</p>
      </div>
      <div className="w-px h-8 bg-white/[0.06]" />
      <div className="text-center">
        <p className="text-2xl font-light text-emerald-300 tabular-nums">{currentStreak}</p>
        <p className="text-[10px] text-slate-500 mt-0.5">{t('streak')}</p>
      </div>
      <div className="w-px h-8 bg-white/[0.06]" />
      <div className="text-center">
        <p className="text-2xl font-light text-sky-300 tabular-nums">{totalSessions}</p>
        <p className="text-[10px] text-slate-500 mt-0.5">{t('totalSessions')}</p>
      </div>
    </div>
  );
}

// ---- WELCOME ----
function WelcomeScreen() {
  const { t } = useT();
  const { setCurrentStep } = useEMDRStore();
  const [showStats, setShowStats] = useState(false);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[85vh] text-center px-6">

      <LangPicker />

      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 20 }}
        className="relative mt-10 mb-6">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[1.75rem] bg-gradient-to-br from-violet-500/20 to-indigo-600/15 border border-violet-400/15 flex items-center justify-center shadow-2xl shadow-violet-500/10">
          <span className="text-5xl sm:text-6xl">🧠</span>
        </div>
        <div className="absolute -inset-6 rounded-[2.5rem] bg-violet-500/[0.04] blur-3xl" />
      </motion.div>

      <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="text-3xl sm:text-4xl md:text-5xl font-extralight text-white tracking-tight">
        {t('appName')}
      </motion.h1>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        className="text-sm sm:text-base text-slate-400 mt-3 max-w-md leading-relaxed font-light">
        {t('appSubtitle')}
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="mt-8 w-full max-w-xs">
        <button onClick={() => setCurrentStep('setup')}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium text-[15px] shadow-xl shadow-violet-500/20 hover:shadow-violet-500/30 hover:from-violet-500 hover:to-indigo-500 active:scale-[0.97] transition-all duration-300">
          {t('beginSession')}
        </button>
        <p className="text-[10px] text-slate-600 mt-3 font-light">{t('appFree')}</p>
      </motion.div>

      {/* Stats toggle */}
      <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        onClick={() => setShowStats(s => !s)} className="mt-6 text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1.5">
        <svg className={`w-3.5 h-3.5 transition-transform ${showStats ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
        {t('stats')}
      </motion.button>

      <AnimatePresence>
        {showStats && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="w-full max-w-sm overflow-hidden">
            <Glass className="mt-3 p-5"><ScoreBadge /></Glass>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        className="mt-6 max-w-md w-full">
        <div className="rounded-2xl bg-amber-500/[0.04] border border-amber-500/10 p-4">
          <p className="text-[11px] text-amber-300/60 leading-relaxed font-light">
            <span className="font-medium text-amber-300/80">{t('disclaimer').split(':')[0]}:</span>{t('disclaimer').split(':').slice(1).join(':')}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ---- SETUP ----
function SetupScreen() {
  const { t } = useT();
  const { setCurrentStep, startSession, sessionMode, ambientType, bpm, blsMode, blsVolume, toneFrequency, currentSUD } = useEMDRStore();

  const handleStart = useCallback(() => {
    emdrEngine.setBPM(bpm);
    emdrEngine.setBLSVolume(blsVolume);
    emdrEngine.setToneFrequency(toneFrequency);
    if (blsMode === 'audio' || blsMode === 'combined') emdrEngine.startBLS();
    if (ambientType !== 'none') emdrEngine.startAmbient(ambientType);
    startSession();
  }, [blsMode, ambientType, bpm, blsVolume, toneFrequency, startSession]);

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      className="min-h-screen px-4 py-6 sm:py-8 max-w-2xl mx-auto pb-24">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => setCurrentStep('welcome')}
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
          {t('back')}
        </button>
        <span className="text-xs text-slate-600 font-medium tracking-wider uppercase">{t('setup')}</span>
      </div>

      <div className="space-y-6">
        <Glass className="p-5 sm:p-6"><SessionSelector /></Glass>
        <Glass className="p-5 sm:p-6"><SessionControls /></Glass>
        <Glass className="p-5 sm:p-6"><AmbientMixer /></Glass>
        <Glass className="p-5 sm:p-6"><SUDScale /></Glass>

        <div className="fixed bottom-0 inset-x-0 z-30 bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent pt-8 pb-6 px-4">
          <div className="max-w-2xl mx-auto">
            <button onClick={handleStart}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium text-[15px] shadow-xl shadow-violet-500/20 hover:shadow-violet-500/30 hover:from-violet-500 hover:to-indigo-500 active:scale-[0.97] transition-all duration-300">
              {t('startSession')}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ---- SESSION ----
function SessionScreen() {
  const { t } = useT();
  const { isPaused, pauseSession, resumeSession, endSession, elapsedSeconds, sessionDuration, sessionMode, blsMode, bpm, ambientType, blsVolume, isSessionActive, currentStep, tick } = useEMDRStore();

  useEffect(() => { const i = setInterval(tick, 1000); return () => clearInterval(i); }, [tick]);

  useEffect(() => {
    if (currentStep === 'session' && isSessionActive && !isPaused) {
      if (blsMode === 'audio' || blsMode === 'combined') { if (!emdrEngine.getIsBLSActive()) emdrEngine.startBLS(); }
      if (ambientType !== 'none' && !emdrEngine.getIsAmbientActive()) emdrEngine.startAmbient(ambientType);
    }
    if (isPaused) emdrEngine.stopBLS();
    if (currentStep === 'complete' || !isSessionActive) { emdrEngine.stopBLS(); emdrEngine.stopAmbient(); }
  }, [currentStep, isSessionActive, isPaused, blsMode, ambientType]);

  const progress = (elapsedSeconds / sessionDuration) * 100;
  const timeLeft = sessionDuration - elapsedSeconds;
  const safePlacePrompts = [t('sp1'),t('sp2'),t('sp3'),t('sp4'),t('sp5'),t('sp6'),t('sp7'),t('sp8')];
  const [promptIndex, setPromptIndex] = useState(0);
  const { currentSUD, setCurrentSUD } = useEMDRStore();
  const sessionLabels: Record<string, string> = {
    'quick-calm': t('calming'), 'butterfly-hug': t('butterflyHug'), 'breathe': t('breathing'), 'safe-place': t('safePlace'), 'bls-only': t('session'),
  };

  useEffect(() => {
    if (sessionMode === 'safe-place' && !isPaused && isSessionActive) {
      const i = setInterval(() => setPromptIndex(p => (p + 1) % safePlacePrompts.length), 8000);
      return () => clearInterval(i);
    }
  }, [sessionMode, isPaused, isSessionActive, safePlacePrompts.length]);

  const sliderCls = 'w-20 h-1 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-400 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-violet-400 [&::-moz-range-thumb]:border-0';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col px-4 py-4 sm:py-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${isPaused ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'}`} />
          <span className="text-xs text-slate-400 font-medium">{isPaused ? t('paused') : sessionLabels[sessionMode]}</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={isPaused ? resumeSession : pauseSession} className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors">
            {isPaused
              ? <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              : <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>}
          </button>
          <button onClick={endSession} className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      </div>

      <div className="mb-6">
        <div className="h-1 bg-white/[0.04] rounded-full overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[10px] text-slate-600 font-mono">{formatTime(elapsedSeconds)}</span>
          <span className="text-[10px] text-slate-600 font-mono">{formatTime(timeLeft)} {t('remaining')}</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        {sessionMode === 'breathe' && <BreathingCircle />}
        {sessionMode === 'safe-place' && !isPaused && (
          <motion.div key={promptIndex} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center px-6">
            <p className="text-lg sm:text-xl text-slate-200 font-light leading-relaxed italic">&ldquo;{safePlacePrompts[promptIndex]}&rdquo;</p>
          </motion.div>
        )}
        {sessionMode === 'safe-place' && isPaused && <p className="text-slate-500 text-sm">{t('paused')}</p>}
        {(blsMode === 'visual' || blsMode === 'combined') && <div className="w-full"><EyeTracker /></div>}
        {(blsMode === 'tapping' || blsMode === 'combined') && <div className="w-full"><TappingGuide /></div>}
        <div className="w-full max-w-sm mt-4">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <span className="text-[10px] text-slate-500 shrink-0">{t('distress')}:</span>
            <div className="flex gap-1 flex-1">
              {[0,1,2,3,4,5,6,7,8,9,10].map(v => (
                <button key={v} onClick={() => setCurrentSUD(v)}
                  className={`flex-1 h-5 rounded-lg text-[9px] font-mono transition-all duration-200 ${
                    v <= currentSUD ? v <= 3 ? 'bg-emerald-500/20 text-emerald-400' : v <= 6 ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400' : 'bg-white/[0.02] text-slate-700'
                  }`}>{v}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pb-4 flex items-center justify-center gap-2">
        <span className="text-[10px] text-slate-600">{t('tone')}</span>
        <input type="range" min="0" max="100" value={blsVolume * 100}
          onChange={(e) => { const v = Number(e.target.value)/100; useEMDRStore.getState().setBLSVolume(v); emdrEngine.setBLSVolume(v); }}
          className={sliderCls} />
      </div>
    </motion.div>
  );
}

// ---- COMPLETE ----
function CompleteScreen() {
  const { t } = useT();
  const { resetAll, currentSUD, elapsedSeconds, sessionMode, blsMode, sessionDuration } = useEMDRStore();
  const recordSession = useProgressStore(s => s.recordSession);
  const { totalPoints, level, currentStreak, totalSessions } = useProgressStore();
  const [pointsEarned, setPointsEarned] = useState(0);
  const [showCloud, setShowCloud] = useState(false);
  const [token, setToken] = useState('');
  const [loadToken, setLoadToken] = useState('');
  const [cloudMsg, setCloudMsg] = useState('');
  const [cloudMsgType, setCloudMsgType] = useState<'ok'|'err'>('ok');
  const { saveToken: savedToken, setSaveToken } = useProgressStore();

  useEffect(() => {
    const pts = recordSession({
      date: new Date().toISOString(),
      mode: sessionMode,
      blsMode,
      duration: elapsedSeconds,
      sudBefore: 5, // will use stored value from setup
      sudAfter: currentSUD,
    });
    requestAnimationFrame(() => setPointsEarned(pts));
  }, []);

  const handleSave = async () => {
    const data = { totalPoints, level, currentStreak, totalSessions, totalMinutes: useProgressStore.getState().totalMinutes, history: useProgressStore.getState().history.slice(0,10), goals: useProgressStore.getState().goals };
    try {
      const res = await fetch('/api/save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data, token: savedToken || undefined }) });
      const json = await res.json();
      if (json.success) { setToken(json.token); setSaveToken(json.token); setCloudMsg(t('saveSuccess')); setCloudMsgType('ok'); }
      else { setCloudMsg(t('saveError')); setCloudMsgType('err'); }
    } catch { setCloudMsg(t('saveError')); setCloudMsgType('err'); }
  };

  const handleLoad = async () => {
    if (!loadToken.trim()) return;
    try {
      const res = await fetch(`/api/load?token=${encodeURIComponent(loadToken.trim())}`);
      const json = await res.json();
      if (json.success) { setCloudMsg(t('loadSuccess')); setCloudMsgType('ok'); }
      else { setCloudMsg(t('invalidToken')); setCloudMsgType('err'); }
    } catch { setCloudMsg(t('loadError')); setCloudMsgType('err'); }
  };

  const copyToken = () => {
    if (token) { navigator.clipboard.writeText(token); setCloudMsg(t('copied')); setCloudMsgType('ok'); }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[80vh] text-center px-6">

      <motion.div initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500/15 to-teal-500/10 border border-emerald-400/15 flex items-center justify-center mb-6 shadow-2xl shadow-emerald-500/10">
        <span className="text-5xl">✨</span>
      </motion.div>

      <h2 className="text-2xl sm:text-3xl font-extralight text-white mb-2 tracking-tight">{t('sessionComplete')}</h2>
      <p className="text-sm text-slate-400 mb-8 max-w-sm font-light">{t('sessionCompleteDesc')}</p>

      {/* Points earned animation */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="w-full max-w-xs mb-6">
        <Glass className="p-5">
          <div className="flex justify-between items-center py-2.5 border-b border-white/[0.04]">
            <span className="text-xs text-slate-500">{t('duration')}</span>
            <span className="text-sm text-slate-200 font-mono">{formatTime(elapsedSeconds)}</span>
          </div>
          <div className="flex justify-between items-center py-2.5 border-b border-white/[0.04]">
            <span className="text-xs text-slate-500">{t('currentDistress')}</span>
            <span className={`text-sm font-mono ${currentSUD <= 3 ? 'text-emerald-400' : currentSUD <= 6 ? 'text-amber-400' : 'text-red-400'}`}>{currentSUD}/10</span>
          </div>
          <div className="flex justify-between items-center py-2.5">
            <span className="text-xs text-slate-500">{t('pointsEarned')}</span>
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: 'spring', stiffness: 300 }}
              className="text-sm font-mono text-violet-300">+{pointsEarned}</motion.span>
          </div>
        </Glass>
      </motion.div>

      {/* Cloud save section */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        className="w-full max-w-xs mb-6">
        <button onClick={() => setShowCloud(s => !s)}
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1.5 mx-auto">
          <svg className={`w-3.5 h-3.5 transition-transform ${showCloud ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
          {t('cloudSave')}
        </button>
        <AnimatePresence>
          {showCloud && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <Glass className="mt-3 p-5 space-y-4">
                {/* Save */}
                <div>
                  <button onClick={handleSave} className="w-full py-2.5 rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-300 text-xs font-medium hover:bg-violet-500/15 transition-colors">
                    {t('saveProgress')}
                  </button>
                  {token && (
                    <div className="mt-2 flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <code className="flex-1 text-[11px] text-slate-300 font-mono text-start break-all">{token}</code>
                      <button onClick={copyToken} className="text-[10px] text-violet-400 hover:text-violet-300 shrink-0 px-2 py-1 rounded-lg bg-violet-400/10">{t('copyToken')}</button>
                    </div>
                  )}
                  {token && <p className="text-[10px] text-slate-600 mt-1">{t('tokenHint')}</p>}
                </div>
                {/* Load */}
                <div className="flex gap-2">
                  <input type="text" value={loadToken} onChange={e => setLoadToken(e.target.value)} placeholder={t('pasteToken')}
                    className="flex-1 bg-white/[0.03] border border-white/[0.06] rounded-xl px-3 py-2.5 text-xs text-slate-300 placeholder:text-slate-700 focus:outline-none focus:border-violet-400/30" dir="ltr" />
                  <button onClick={handleLoad} className="px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/[0.06] text-xs text-slate-300 hover:bg-white/[0.08] transition-colors">{t('loadToken')}</button>
                </div>
                {cloudMsg && <p className={`text-[11px] text-center ${cloudMsgType === 'ok' ? 'text-emerald-400' : 'text-red-400'}`}>{cloudMsg}</p>}
              </Glass>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        <button onClick={resetAll}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium text-[15px] shadow-xl shadow-violet-500/20 hover:shadow-violet-500/30 active:scale-[0.97] transition-all duration-300">
          {t('newSession')}
        </button>
        <button onClick={() => { emdrEngine.dispose(); resetAll(); }}
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors py-2">
          {t('returnHome')}
        </button>
      </div>
    </motion.div>
  );
}

// ---- GOALS SCREEN ----
function GoalsScreen() {
  const { t } = useT();
  const { goals, addGoal, removeGoal, totalSessions, currentStreak, totalMinutes, getWeeklySessionCount, history } = useProgressStore();
  const [adding, setAdding] = useState(false);
  const [goalType, setGoalType] = useState<string>('sessions_total');
  const [goalTarget, setGoalTarget] = useState(5);

  const goalTypes = [
    { type: 'sessions_total', label: t('sessionGoal'), default: 10 },
    { type: 'sessions_week', label: t('weeklyGoal'), default: 5 },
    { type: 'sud_target', label: t('sudGoal'), default: 3 },
    { type: 'streak', label: t('streakGoal'), default: 7 },
    { type: 'minutes_total', label: t('minutesGoal'), default: 60 },
  ];

  const handleAdd = () => {
    addGoal(goalType as any, goalTarget);
    setAdding(false);
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      className="min-h-screen px-4 py-6 sm:py-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-light text-white tracking-wide">{t('goals')}</h2>
      </div>

      {goals.length === 0 && !adding && (
        <Glass className="p-8 text-center">
          <p className="text-3xl mb-3">🎯</p>
          <p className="text-sm text-slate-500">{t('noGoals')}</p>
        </Glass>
      )}

      <div className="space-y-3">
        {goals.map(g => {
          const pct = g.completed ? 100 : Math.min(100, Math.round((g.current / g.target) * 100));
          return (
            <Glass key={g.id} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{g.completed ? '🎉' : '🎯'}</span>
                  <span className={`text-sm font-medium ${g.completed ? 'text-emerald-300 line-through opacity-60' : 'text-slate-200'}`}>
                    {t(g.type === 'sessions_total' ? 'sessionGoal' : g.type === 'sessions_week' ? 'weeklyGoal' : g.type === 'sud_target' ? 'sudGoal' : g.type === 'streak' ? 'streakGoal' : 'minutesGoal', { n: g.target })}
                  </span>
                </div>
                <button onClick={() => removeGoal(g.id)} className="text-slate-700 hover:text-red-400 transition-colors p-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-700 ${g.completed ? 'bg-emerald-400' : 'bg-violet-400'}`} style={{ width: `${pct}%` }} />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-[10px] text-slate-600">{g.current}/{g.target}</span>
                <span className="text-[10px] text-slate-600">{pct}%</span>
              </div>
            </Glass>
          );
        })}
      </div>

      {adding && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
          <Glass className="p-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {goalTypes.map(gt => (
                <button key={gt.type} onClick={() => { setGoalType(gt.type); setGoalTarget(gt.default); }}
                  className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${goalType === gt.type ? 'bg-violet-500/20 text-violet-300 border border-violet-400/30' : 'bg-white/[0.02] text-slate-500 border border-white/[0.06]'}`}>
                  {gt.label.replace('{n}', String(gt.default))}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <input type="number" value={goalTarget} onChange={e => setGoalTarget(Number(e.target.value))}
                className="flex-1 bg-white/[0.03] border border-white/[0.06] rounded-xl px-3 py-2.5 text-sm text-slate-300 font-mono focus:outline-none focus:border-violet-400/30" dir="ltr" />
              <button onClick={handleAdd} className="px-5 py-2.5 rounded-xl bg-violet-500/15 border border-violet-400/20 text-violet-300 text-xs font-medium">{t('addGoal')}</button>
              <button onClick={() => setAdding(false)} className="px-3 py-2.5 rounded-xl text-slate-500 text-xs hover:text-slate-300">{t('back')}</button>
            </div>
          </Glass>
        </motion.div>
      )}

      {!adding && (
        <button onClick={() => setAdding(true)}
          className="mt-4 w-full py-3 rounded-2xl border border-dashed border-white/10 text-slate-500 text-xs hover:border-violet-400/30 hover:text-violet-300 transition-all">
          + {t('addGoal')}
        </button>
      )}
    </motion.div>
  );
}

// ---- MAIN APP ----
export default function EMDRApp() {
  const { currentStep } = useEMDRStore();

  useEffect(() => { return () => { emdrEngine.dispose(); }; }, []);

  return (
    <I18nProvider>
      <div className="min-h-screen bg-gradient-to-b from-[#0a0a12] via-[#0d0d18] to-[#0a0a12] text-white">
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-1/2 -left-1/3 w-2/3 h-full rounded-full bg-violet-500/[0.025] blur-[150px]" />
          <div className="absolute -bottom-1/3 -right-1/3 w-2/3 h-2/3 rounded-full bg-indigo-500/[0.02] blur-[120px]" />
          <div className="absolute top-1/4 right-0 w-1/3 h-1/3 rounded-full bg-fuchsia-500/[0.01] blur-[100px]" />
        </div>

        <div className="relative z-10">
          <AnimatePresence mode="wait">
            {currentStep === 'welcome' && <WelcomeScreen key="welcome" />}
            {currentStep === 'setup' && <SetupScreen key="setup" />}
            {currentStep === 'session' && <SessionScreen key="session" />}
            {currentStep === 'complete' && <CompleteScreen key="complete" />}
            {currentStep === 'goals' && <GoalsScreen key="goals" />}
          </AnimatePresence>
        </div>

        {/* Bottom nav */}
        {currentStep === 'welcome' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            className="fixed bottom-0 inset-x-0 z-20 bg-gradient-to-t from-[#0a0a12] via-[#0a0a12]/90 to-transparent pt-8 pb-5">
            <div className="flex items-center justify-center gap-6">
              <BottomNavLink step="welcome" labelKey="appName" icon="🧠" />
              <BottomNavLink step="goals" labelKey="goals" icon="🎯" />
            </div>
          </motion.div>
        )}

        <footer className="relative z-10 pb-5 pt-3 text-center">
          <FooterText />
        </footer>
      </div>
    </I18nProvider>
  );
}

function BottomNavLink({ step, labelKey, icon }: { step: string; labelKey: string; icon: string }) {
  const { t } = useT();
  const { currentStep, setCurrentStep } = useEMDRStore();
  const active = currentStep === step;
  return (
    <button onClick={() => setCurrentStep(step as any)}
      className={`flex flex-col items-center gap-1.5 px-5 py-2 rounded-2xl transition-all duration-300 ${active ? 'bg-white/[0.06]' : 'hover:bg-white/[0.02]'}`}>
      <span className={`text-lg transition-transform ${active ? 'scale-110' : ''}`}>{icon}</span>
      <span className={`text-[10px] font-medium ${active ? 'text-white' : 'text-slate-600'}`}>{t(labelKey)}</span>
    </button>
  );
}

const GITHUB_REPO = 'https://github.com/roman-ryzenadvanced/inner-calm';

function FooterText() {
  const { t } = useT();
  return (
    <div className="flex flex-col items-center gap-1.5">
      <p className="text-[10px] text-slate-700 font-light">{t('footer')}</p>
      <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-[10px] text-slate-500 hover:text-slate-300 transition-colors duration-200">
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
        {t('credits')}
      </a>
    </div>
  );
}