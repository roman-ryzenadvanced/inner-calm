'use client';

import { useEMDRStore, type SessionMode } from '@/lib/emdr-store';

const sessions: { mode: SessionMode; label: string; icon: string; desc: string; color: string }[] = [
  {
    mode: 'quick-calm',
    label: 'Quick Calm',
    icon: '🌊',
    desc: 'Bilateral stimulation with ambient sounds for instant stress relief. Great for anxiety, overwhelming moments, or daily reset.',
    color: 'from-violet-500/10 to-indigo-500/5',
  },
  {
    mode: 'butterfly-hug',
    label: 'Butterfly Hug',
    icon: '🦋',
    desc: 'Guided self-tapping technique used in EMDR therapy. Cross your arms and tap alternating shoulders in rhythm.',
    color: 'from-pink-500/10 to-rose-500/5',
  },
  {
    mode: 'breathe',
    label: 'Breathe & Reset',
    icon: '🌬️',
    desc: '4-7-8 breathing combined with bilateral stimulation. Deeply calming for nervous system regulation.',
    color: 'from-teal-500/10 to-cyan-500/5',
  },
  {
    mode: 'safe-place',
    label: 'Safe Place',
    icon: '🏠',
    desc: 'Visualize your calm, safe place while receiving gentle bilateral stimulation. Build inner resources and stability.',
    color: 'from-amber-500/10 to-orange-500/5',
  },
  {
    mode: 'bls-only',
    label: 'BLS Only',
    icon: '⚡',
    desc: 'Pure bilateral stimulation without extras. For those familiar with EMDR who want direct control.',
    color: 'from-slate-500/10 to-slate-400/5',
  },
];

export function SessionSelector() {
  const { sessionMode, setSessionMode } = useEMDRStore();

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-slate-300">Choose Your Session</h3>
      <div className="space-y-2">
        {sessions.map((s) => (
          <button
            key={s.mode}
            onClick={() => setSessionMode(s.mode)}
            className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
              sessionMode === s.mode
                ? `border-violet-400/30 bg-gradient-to-r ${s.color} shadow-sm`
                : 'border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="text-xl mt-0.5">{s.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`text-sm font-medium ${
                    sessionMode === s.mode ? 'text-violet-200' : 'text-slate-300'
                  }`}>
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