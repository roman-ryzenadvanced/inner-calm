'use client';

import { useT } from '@/lib/i18n-context';
import { useEMDRStore, type BLSMode } from '@/lib/emdr-store';

export function SessionControls() {
  const { t } = useT();
  const {
    blsMode, bpm, blsVolume, toneFrequency, sessionDuration,
    setBLSMode, setBPM, setBLSVolume, setToneFrequency, setSessionDuration,
  } = useEMDRStore();

  const handleBPMChange = (val: number) => {
    setBPM(val);
    import('@/lib/audio-engine').then(({ emdrEngine }) => { emdrEngine.setBPM(val); });
  };
  const handleBLSVolChange = (val: number) => {
    setBLSVolume(val);
    import('@/lib/audio-engine').then(({ emdrEngine }) => { emdrEngine.setBLSVolume(val); });
  };
  const handleToneChange = (val: number) => {
    setToneFrequency(val);
    import('@/lib/audio-engine').then(({ emdrEngine }) => { emdrEngine.setToneFrequency(val); });
  };

  const blsModes: { mode: BLSMode; label: string; icon: string; desc: string }[] = [
    { mode: 'visual', label: t('eyeMovement'), icon: '👁️', desc: t('followDot') },
    { mode: 'audio', label: t('audioTones'), icon: '🔔', desc: t('alternatingLR') },
    { mode: 'tapping', label: t('butterflyTap'), icon: '🦋', desc: t('selfTapGuide') },
    { mode: 'combined', label: t('combined'), icon: '✨', desc: t('visualAudio') },
  ];

  const durationPresets = [
    { label: '1m', seconds: 60 }, { label: '2m', seconds: 120 }, { label: '5m', seconds: 300 },
    { label: '10m', seconds: 600 }, { label: '15m', seconds: 900 }, { label: '20m', seconds: 1200 },
  ];

  const sliderClass = 'w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer \
    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 \
    [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-400 \
    [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:shadow-violet-500/30 [&::-webkit-slider-thumb]:cursor-pointer \
    [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 \
    [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-violet-400 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer';

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium text-slate-300 mb-3 tracking-wide">{t('stimulationMode')}</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {blsModes.map((m) => (
            <button key={m.mode} onClick={() => setBLSMode(m.mode)}
              className={`flex flex-col items-center gap-1.5 p-3.5 rounded-2xl border transition-all duration-300 ${
                blsMode === m.mode
                  ? 'border-violet-400/40 bg-violet-500/10 shadow-sm shadow-violet-500/10'
                  : 'border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/10'
              }`}>
              <span className="text-lg">{m.icon}</span>
              <span className={`text-xs font-medium ${blsMode === m.mode ? 'text-violet-300' : 'text-slate-400'}`}>{m.label}</span>
              <span className="text-[10px] text-slate-600">{m.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-sm font-medium text-slate-300">{t('speed')}</h3>
          <span className="text-xs text-violet-400 font-mono bg-violet-400/10 px-2 py-0.5 rounded-md">{bpm} BPM</span>
        </div>
        <input type="range" min="30" max="120" value={bpm} onChange={(e) => handleBPMChange(Number(e.target.value))} className={sliderClass} />
        <div className="flex justify-between mt-1.5">
          <span className="text-[10px] text-slate-600">{t('slow')}</span>
          <span className="text-[10px] text-slate-600">{t('fast')}</span>
        </div>
      </div>

      {(blsMode === 'audio' || blsMode === 'combined') && (
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-sm font-medium text-slate-300">{t('toneVolume')}</h3>
            <span className="text-xs text-violet-400 font-mono bg-violet-400/10 px-2 py-0.5 rounded-md">{Math.round(blsVolume * 100)}%</span>
          </div>
          <input type="range" min="0" max="100" value={blsVolume * 100} onChange={(e) => handleBLSVolChange(Number(e.target.value) / 100)} className={sliderClass} />
        </div>
      )}

      {(blsMode === 'audio' || blsMode === 'combined') && (
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-sm font-medium text-slate-300">{t('tonePitch')}</h3>
            <span className="text-xs text-violet-400 font-mono bg-violet-400/10 px-2 py-0.5 rounded-md">{toneFrequency} Hz</span>
          </div>
          <input type="range" min="100" max="800" value={toneFrequency} onChange={(e) => handleToneChange(Number(e.target.value))} className={sliderClass} />
          <div className="flex justify-between mt-1.5">
            <span className="text-[10px] text-slate-600">{t('deep')}</span>
            <span className="text-[10px] text-slate-600">{t('bright')}</span>
          </div>
        </div>
      )}

      <div>
        <h3 className="text-sm font-medium text-slate-300 mb-3 tracking-wide">{t('duration')}</h3>
        <div className="flex flex-wrap gap-2">
          {durationPresets.map((p) => (
            <button key={p.seconds} onClick={() => setSessionDuration(p.seconds)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-300 ${
                sessionDuration === p.seconds
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-400/30 shadow-sm shadow-violet-500/10'
                  : 'bg-white/[0.02] text-slate-400 border border-white/[0.06] hover:bg-white/[0.05]'
              }`}>
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}