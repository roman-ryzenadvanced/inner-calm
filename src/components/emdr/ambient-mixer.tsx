'use client';

import { useT } from '@/lib/i18n-context';
import { useEMDRStore, type AmbientSoundType } from '@/lib/emdr-store';

export function AmbientMixer() {
  const { t } = useT();
  const { ambientType, ambientVolume, setAmbientType, setAmbientVolume } = useEMDRStore();

  const sounds: { type: AmbientSoundType; label: string; icon: string }[] = [
    { type: 'none', label: t('off'), icon: '🔇' },
    { type: 'rain', label: t('rain'), icon: '🌧️' },
    { type: 'ocean', label: t('ocean'), icon: '🌊' },
    { type: 'forest', label: t('forest'), icon: '🌿' },
    { type: 'creek', label: t('creek'), icon: '💧' },
    { type: 'wind', label: t('wind'), icon: '💨' },
    { type: 'whitenoise', label: t('whiteNoise'), icon: '📻' },
    { type: 'binaural', label: t('binaural'), icon: '🧠' },
  ];

  const handleChange = (type: AmbientSoundType) => {
    setAmbientType(type);
    import('@/lib/audio-engine').then(({ emdrEngine }) => {
      if (type === 'none') emdrEngine.stopAmbient();
      else { emdrEngine.setAmbientVolume(ambientVolume); emdrEngine.startAmbient(type); }
    });
  };

  const sliderClass = 'flex-1 h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer \
    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 \
    [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-400 \
    [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:shadow-violet-500/30 [&::-webkit-slider-thumb]:cursor-pointer \
    [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 \
    [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-violet-400 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer';

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-slate-300 tracking-wide">{t('ambientSound')}</h3>
      <div className="grid grid-cols-4 gap-2">
        {sounds.map((s) => (
          <button key={s.type} onClick={() => handleChange(s.type)}
            className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all duration-300 ${
              ambientType === s.type
                ? 'border-violet-400/40 bg-violet-500/10 shadow-sm shadow-violet-500/10'
                : 'border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/10'
            }`}>
            <span className="text-lg sm:text-xl">{s.icon}</span>
            <span className={`text-[10px] sm:text-xs font-medium ${ambientType === s.type ? 'text-violet-300' : 'text-slate-500'}`}>{s.label}</span>
          </button>
        ))}
      </div>
      {ambientType !== 'none' && (
        <div className="flex items-center gap-3 px-1">
          <span className="text-xs text-slate-500">🔊</span>
          <input type="range" min="0" max="100" value={ambientVolume * 100}
            onChange={(e) => {
              const vol = Number(e.target.value) / 100;
              setAmbientVolume(vol);
              import('@/lib/audio-engine').then(({ emdrEngine }) => { emdrEngine.setAmbientVolume(vol); });
            }} className={sliderClass} />
          <span className="text-xs text-slate-500 w-8 text-end font-mono">{Math.round(ambientVolume * 100)}%</span>
        </div>
      )}
      {ambientType === 'binaural' && (
        <p className="text-[10px] text-amber-400/80 px-1">🎧 {t('headphonesNote')}</p>
      )}
    </div>
  );
}