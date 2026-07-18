'use client';

import { useEMDRStore, type AmbientSoundType } from '@/lib/emdr-store';

const ambientSounds: { type: AmbientSoundType; label: string; icon: string; description: string }[] = [
  { type: 'none', label: 'Off', icon: '🔇', description: 'No background sound' },
  { type: 'rain', label: 'Rain', icon: '🌧️', description: 'Gentle rainfall' },
  { type: 'ocean', label: 'Ocean', icon: '🌊', description: 'Rolling waves' },
  { type: 'forest', label: 'Forest', icon: '🌿', description: 'Birds & wind' },
  { type: 'creek', label: 'Creek', icon: '💧', description: 'Flowing water' },
  { type: 'wind', label: 'Wind', icon: '💨', description: 'Soft breeze' },
  { type: 'whitenoise', label: 'White Noise', icon: '📻', description: 'Pure white noise' },
  { type: 'binaural', label: 'Binaural', icon: '🧠', description: '4Hz theta beats' },
];

export function AmbientMixer() {
  const { ambientType, ambientVolume, setAmbientType, setAmbientVolume, currentStep } = useEMDRStore();

  const handleChange = (type: AmbientSoundType) => {
    setAmbientType(type);
    // Start/stop ambient in the audio engine
    import('@/lib/audio-engine').then(({ emdrEngine }) => {
      if (type === 'none') {
        emdrEngine.stopAmbient();
      } else {
        emdrEngine.setAmbientVolume(ambientVolume);
        emdrEngine.startAmbient(type);
      }
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-slate-300">Ambient Sound</h3>
      
      {/* Sound type grid */}
      <div className="grid grid-cols-4 gap-2">
        {ambientSounds.map((sound) => (
          <button
            key={sound.type}
            onClick={() => handleChange(sound.type)}
            className={`flex flex-col items-center gap-1.5 p-2.5 sm:p-3 rounded-xl border transition-all duration-200 ${
              ambientType === sound.type
                ? 'border-violet-400/40 bg-violet-500/10 shadow-sm shadow-violet-500/10'
                : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10'
            }`}
          >
            <span className="text-lg sm:text-xl">{sound.icon}</span>
            <span className={`text-[10px] sm:text-xs font-medium ${
              ambientType === sound.type ? 'text-violet-300' : 'text-slate-400'
            }`}>
              {sound.label}
            </span>
          </button>
        ))}
      </div>

      {ambientType !== 'none' && (
        <div className="flex items-center gap-3 px-1">
          <span className="text-xs text-slate-500">🔊</span>
          <input
            type="range"
            min="0"
            max="100"
            value={ambientVolume * 100}
            onChange={(e) => {
              const vol = Number(e.target.value) / 100;
              setAmbientVolume(vol);
              import('@/lib/audio-engine').then(({ emdrEngine }) => {
                emdrEngine.setAmbientVolume(vol);
              });
            }}
            className="flex-1 h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-400
              [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:shadow-violet-500/30
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4
              [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-violet-400
              [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
          />
          <span className="text-xs text-slate-500 w-8 text-right">{Math.round(ambientVolume * 100)}%</span>
        </div>
      )}

      {ambientType === 'binaural' && (
        <p className="text-[10px] text-amber-400/80 px-1">
          🎧 Use headphones for binaural beats to work effectively
        </p>
      )}
    </div>
  );
}