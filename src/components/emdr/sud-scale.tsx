'use client';

import { useT } from '@/lib/i18n-context';
import { useEMDRStore } from '@/lib/emdr-store';

const sudKeys = ['noDistress','barelyNoticeable','mild','lowModerate','moderate','mediumHigh','high','veryHigh','intense','extreme','maximum'];

export function SUDScale() {
  const { t } = useT();
  const { currentSUD, setCurrentSUD } = useEMDRStore();
  const label = t(sudKeys[currentSUD]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-300 tracking-wide">{t('howFeeling')}</h3>
        <span className="text-[11px] text-slate-600 font-medium">{t('sudScale')}</span>
      </div>
      <div className="relative h-24 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-center overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-violet-600/15 to-violet-400/5 transition-all duration-500"
          style={{ width: `${(currentSUD / 10) * 100}%` }} />
        <div className="relative text-center z-10">
          <p className="text-4xl font-extralight text-white tabular-nums">{currentSUD}</p>
          <p className="text-[11px] text-white/50 mt-1">{label}</p>
        </div>
      </div>
      <div className="flex gap-1">
        {sudKeys.map((_, i) => (
          <button key={i} onClick={() => setCurrentSUD(i)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-mono font-medium transition-all duration-200 ${
              currentSUD === i
                ? 'bg-violet-500/20 text-violet-300 border border-violet-400/30 shadow-sm shadow-violet-500/10'
                : 'bg-white/[0.015] text-slate-600 border border-transparent hover:bg-white/[0.04] hover:text-slate-300'
            }`}>
            {i}
          </button>
        ))}
      </div>
      <p className="text-[10px] text-slate-600 text-center">{t('sudHint')}</p>
    </div>
  );
}