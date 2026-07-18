'use client';

import { useEMDRStore } from '@/lib/emdr-store';

const sudLevels = [
  { value: 0, label: 'No distress', color: 'from-emerald-500/20 to-emerald-600/10' },
  { value: 1, label: 'Barely noticeable', color: 'from-emerald-400/20 to-teal-500/10' },
  { value: 2, label: 'Mild', color: 'from-teal-400/20 to-cyan-500/10' },
  { value: 3, label: 'Low moderate', color: 'from-cyan-400/20 to-sky-500/10' },
  { value: 4, label: 'Moderate', color: 'from-sky-400/20 to-blue-500/10' },
  { value: 5, label: 'Medium high', color: 'from-blue-400/20 to-indigo-500/10' },
  { value: 6, label: 'High', color: 'from-indigo-400/20 to-violet-500/10' },
  { value: 7, label: 'Very high', color: 'from-violet-400/20 to-purple-500/10' },
  { value: 8, label: 'Intense', color: 'from-purple-400/20 to-fuchsia-500/10' },
  { value: 9, label: 'Extreme', color: 'from-fuchsia-400/20 to-pink-500/10' },
  { value: 10, label: 'Maximum', color: 'from-pink-400/20 to-red-500/10' },
];

export function SUDScale() {
  const { currentSUD, setCurrentSUD } = useEMDRStore();
  const level = sudLevels[currentSUD];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-300">How are you feeling?</h3>
        <span className="text-xs text-slate-500">SUD Scale</span>
      </div>

      {/* Visual gauge */}
      <div className={`relative h-20 rounded-2xl bg-gradient-to-r ${level.color} border border-white/5 flex items-center justify-center overflow-hidden`}>
        {/* Progress fill */}
        <div
          className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-violet-600/20 to-violet-400/10 transition-all duration-500"
          style={{ width: `${(currentSUD / 10) * 100}%` }}
        />
        <div className="relative text-center z-10">
          <p className="text-3xl font-light text-white">{currentSUD}</p>
          <p className="text-[10px] sm:text-xs text-white/60">{level.label}</p>
        </div>
      </div>

      {/* Quick select buttons */}
      <div className="flex gap-1.5">
        {sudLevels.map((s) => (
          <button
            key={s.value}
            onClick={() => setCurrentSUD(s.value)}
            className={`flex-1 py-2 rounded-lg text-xs font-mono font-medium transition-all duration-200 ${
              currentSUD === s.value
                ? 'bg-violet-500/20 text-violet-300 border border-violet-400/30 shadow-sm shadow-violet-500/10'
                : 'bg-white/[0.02] text-slate-500 border border-transparent hover:bg-white/[0.05] hover:text-slate-300'
            }`}
          >
            {s.value}
          </button>
        ))}
      </div>
      <p className="text-[10px] text-slate-600 text-center">
        0 = Completely calm &bull; 10 = Worst imaginable distress
      </p>
    </div>
  );
}