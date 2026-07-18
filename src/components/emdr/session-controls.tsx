'use client';

import { useEMDRStore, type BLSMode } from '@/lib/emdr-store';

const blsModes: { mode: BLSMode; label: string; icon: string; desc: string }[] = [
  { mode: 'visual', label: 'Eye Movement', icon: '👁️', desc: 'Follow the dot' },
  { mode: 'audio', label: 'Audio Tones', icon: '🔔', desc: 'Alternating L/R' },
  { mode: 'tapping', label: 'Butterfly Hug', icon: '🦋', desc: 'Self-tapping guide' },
  { mode: 'combined', label: 'Combined', icon: '✨', desc: 'Visual + Audio' },
];

export function SessionControls() {
  const {
    blsMode, bpm, blsVolume, toneFrequency, sessionDuration,
    setBLSMode, setBPM, setBLSVolume, setToneFrequency, setSessionDuration,
  } = useEMDRStore();

  const handleBPMChange = (val: number) => {
    setBPM(val);
    import('@/lib/audio-engine').then(({ emdrEngine }) => {
      emdrEngine.setBPM(val);
    });
  };

  const handleBLSVolChange = (val: number) => {
    setBLSVolume(val);
    import('@/lib/audio-engine').then(({ emdrEngine }) => {
      emdrEngine.setBLSVolume(val);
    });
  };

  const handleToneChange = (val: number) => {
    setToneFrequency(val);
    import('@/lib/audio-engine').then(({ emdrEngine }) => {
      emdrEngine.setToneFrequency(val);
    });
  };

  const durationPresets = [
    { label: '1m', seconds: 60 },
    { label: '2m', seconds: 120 },
    { label: '5m', seconds: 300 },
    { label: '10m', seconds: 600 },
    { label: '15m', seconds: 900 },
    { label: '20m', seconds: 1200 },
  ];

  return (
    <div className="space-y-5">
      {/* BLS Mode Selection */}
      <div>
        <h3 className="text-sm font-medium text-slate-300 mb-3">Stimulation Mode</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {blsModes.map((m) => (
            <button
              key={m.mode}
              onClick={() => setBLSMode(m.mode)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all duration-200 ${
                blsMode === m.mode
                  ? 'border-violet-400/40 bg-violet-500/10 shadow-sm shadow-violet-500/10'
                  : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10'
              }`}
            >
              <span className="text-lg">{m.icon}</span>
              <span className={`text-xs font-medium ${
                blsMode === m.mode ? 'text-violet-300' : 'text-slate-400'
              }`}>
                {m.label}
              </span>
              <span className="text-[10px] text-slate-500">{m.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Speed / BPM */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-slate-300">Speed</h3>
          <span className="text-xs text-violet-400 font-mono">{bpm} BPM</span>
        </div>
        <input
          type="range"
          min="30"
          max="120"
          value={bpm}
          onChange={(e) => handleBPMChange(Number(e.target.value))}
          className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-400
            [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:shadow-violet-500/30
            [&::-webkit-slider-thumb]:cursor-pointer
            [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4
            [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-violet-400
            [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
        />
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-slate-600">Slow</span>
          <span className="text-[10px] text-slate-600">Fast</span>
        </div>
      </div>

      {/* BLS Volume */}
      {(blsMode === 'audio' || blsMode === 'combined') && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-300">Tone Volume</h3>
            <span className="text-xs text-violet-400 font-mono">{Math.round(blsVolume * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={blsVolume * 100}
            onChange={(e) => handleBLSVolChange(Number(e.target.value) / 100)}
            className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-400
              [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:shadow-violet-500/30
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4
              [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-violet-400
              [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
          />
        </div>
      )}

      {/* Tone Frequency */}
      {(blsMode === 'audio' || blsMode === 'combined') && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-300">Tone Pitch</h3>
            <span className="text-xs text-violet-400 font-mono">{toneFrequency} Hz</span>
          </div>
          <input
            type="range"
            min="100"
            max="800"
            value={toneFrequency}
            onChange={(e) => handleToneChange(Number(e.target.value))}
            className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-400
              [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:shadow-violet-500/30
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4
              [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-violet-400
              [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
          />
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-slate-600">Deep</span>
            <span className="text-[10px] text-slate-600">Bright</span>
          </div>
        </div>
      )}

      {/* Duration */}
      <div>
        <h3 className="text-sm font-medium text-slate-300 mb-3">Duration</h3>
        <div className="flex flex-wrap gap-2">
          {durationPresets.map((p) => (
            <button
              key={p.seconds}
              onClick={() => setSessionDuration(p.seconds)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                sessionDuration === p.seconds
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-400/30'
                  : 'bg-white/[0.03] text-slate-400 border border-white/5 hover:bg-white/[0.06]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}