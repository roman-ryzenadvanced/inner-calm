'use client';

import { useT } from '@/lib/i18n-context';
import { useEMDRStore, type SessionMode } from '@/lib/emdr-store';

export function SessionSelector() {
  const { t } = useT();
  const { sessionMode, setSessionMode } = useEMDRStore();

  const sessions: { mode: SessionMode; label: string; icon: string; desc: string; color: string }[] = [
    { mode: 'quick-calm', label: t('quickCalm'), icon: '🌊', desc: t('quickCalmDesc'), color: 'from-violet-500/10 to-indigo-500/5' },
    { mode: 'butterfly-hug', label: t('butterflyHug'), icon: '🦋', desc: t('butterflyHugDesc'), color: 'from-pink-500/10 to-rose-500/5' },
    { mode: 'breathe', label: t('breatheReset'), icon: '🌬️', desc: t('breatheResetDesc'), color: 'from-teal-500/10 to-cyan-500/5' },
    { mode: 'safe-place', label: t('safePlace'), icon: '🏠', desc: t('safePlaceDesc'), color: 'from-amber-500/10 to-orange-500/5' },
    { mode: 'bls-only', label: t('blsOnly'), icon: '⚡', desc: t('blsOnlyDesc'), color: 'from-slate-500/10 to-slate-400/5' },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-slate-300 tracking-wide">{t('chooseSession')}</h3>
      <div className="space-y-2">
        {sessions.map((s) => (
          <button
            key={s.mode}
            onClick={() => setSessionMode(s.mode)}
            className={`w-full text-start p-4 rounded-2xl border transition-all duration-300 ${
              sessionMode === s.mode
                ? `border-violet-400/30 bg-gradient-to-r ${s.color} shadow-sm`
                : 'border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <span className="text-xl mt-0.5 shrink-0">{s.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`text-[15px] font-medium ${sessionMode === s.mode ? 'text-violet-200' : 'text-slate-300'}`}>
                    {s.label}
                  </p>
                  {sessionMode === s.mode && (
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}