// EMDR Audio Engine - Web Audio API based bilateral stimulation & ambient sound generator
// Generates all sounds procedurally - no external audio files needed

export type AmbientSoundType = 'rain' | 'ocean' | 'forest' | 'whitenoise' | 'binaural' | 'creek' | 'wind' | 'none';

interface AudioEngineConfig {
  bpm: number;
  blsVolume: number;
  ambientVolume: number;
  ambientType: AmbientSoundType;
  blsToneFrequency: number;
  binauralBaseFreq: number;
  binauralBeatFreq: number;
}

export class EMDRAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private blsGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;

  // Bilateral stimulation
  private blsOscillator: OscillatorNode | null = null;
  private blsPanner: StereoPannerNode | null = null;
  private blsInterval: ReturnType<typeof setInterval> | null = null;
  private blsIsLeft = true;

  // Ambient sounds
  private ambientNodes: AudioNode[] = [];
  private ambientSourceNode: AudioBufferSourceNode | null = null;
  private ambientNoiseBuffer: AudioBuffer | null = null;

  // Binaural specific
  private binauralOscL: OscillatorNode | null = null;
  private binauralOscR: OscillatorNode | null = null;
  private binauralPanL: StereoPannerNode | null = null;
  private binauralPanR: StereoPannerNode | null = null;

  // Tapping sound
  private tapOsc: OscillatorNode | null = null;
  private tapGain: GainNode | null = null;

  private config: AudioEngineConfig;
  private isBLSActive = false;
  private isAmbientActive = false;

  constructor(config?: Partial<AudioEngineConfig>) {
    this.config = {
      bpm: 60,
      blsVolume: 0.5,
      ambientVolume: 0.3,
      ambientType: 'none',
      blsToneFrequency: 300,
      binauralBaseFreq: 200,
      binauralBeatFreq: 4,
      ...config,
    };
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 1.0;
      this.masterGain.connect(this.ctx.destination);

      this.blsGain = this.ctx.createGain();
      this.blsGain.gain.value = this.config.blsVolume;
      this.blsGain.connect(this.masterGain);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = this.config.ambientVolume;
      this.ambientGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  private createNoiseBuffer(seconds: number, type: 'white' | 'pink' | 'brown' = 'white'): AudioBuffer {
    const ctx = this.ensureContext();
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * seconds;
    const buffer = ctx.createBuffer(2, length, sampleRate);

    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        
        if (type === 'white') {
          data[i] = white;
        } else if (type === 'pink') {
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
          b6 = white * 0.115926;
        } else if (type === 'brown') {
          b0 = (b0 + (0.02 * white)) / 1.02;
          data[i] = b0 * 3.5;
        }
      }
    }
    return buffer;
  }

  // === BILATERAL STIMULATION (BLS) ===

  startBLS(): void {
    if (this.isBLSActive) return;
    this.ensureContext();
    this.isBLSActive = true;
    this.blsIsLeft = true;

    // Create a soft, pleasant tone for bilateral stimulation
    this.blsOscillator = this.ctx!.createOscillator();
    this.blsPanner = this.ctx!.createStereoPanner();
    
    this.blsOscillator.type = 'sine';
    this.blsOscillator.frequency.value = this.config.blsToneFrequency;
    this.blsPanner.pan.value = -1; // Start left
    
    // Add a gentle envelope for soft clicks
    const envGain = this.ctx!.createGain();
    envGain.gain.value = 0;
    
    this.blsOscillator.connect(this.blsPanner);
    this.blsPanner.connect(envGain);
    envGain.connect(this.blsGain!);

    this.blsOscillator.start();

    // Schedule alternating panning at BPM rate
    const intervalMs = 60000 / this.config.bpm;
    
    const tick = () => {
      if (!this.isBLSActive || !this.ctx || !this.blsPanner || !this.blsOscillator) return;
      
      const now = this.ctx.currentTime;
      this.blsIsLeft = !this.blsIsLeft;
      this.blsPanner.pan.setValueAtTime(this.blsIsLeft ? -1 : 1, now);
      
      // Soft click envelope
      const envGainNode = this.blsPanner.context.createGain();
      this.blsOscillator.connect(this.blsPanner);
    };

    // Use a more reliable scheduling approach
    this.blsInterval = setInterval(() => {
      if (!this.ctx || !this.blsPanner) return;
      const now = this.ctx.currentTime;
      this.blsIsLeft = !this.blsIsLeft;
      this.blsPanner.pan.setValueAtTime(this.blsIsLeft ? -0.8 : 0.8, now);
    }, intervalMs);

    // Play initial tone
    this.playBLSTick();
  }

  private playBLSTick(): void {
    if (!this.ctx || !this.isBLSActive) return;
    const now = this.ctx.currentTime;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.ctx.createStereoPanner();
    
    osc.type = 'sine';
    osc.frequency.value = this.config.blsToneFrequency;
    
    panner.pan.value = this.blsIsLeft ? -0.8 : 0.8;
    
    // Soft attack and decay for a gentle tick sound
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.6, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.blsGain!);
    
    osc.start(now);
    osc.stop(now + 0.2);
  }

  stopBLS(): void {
    this.isBLSActive = false;
    if (this.blsInterval) {
      clearInterval(this.blsInterval);
      this.blsInterval = null;
    }
    if (this.blsOscillator) {
      try { this.blsOscillator.stop(); } catch {}
      this.blsOscillator.disconnect();
      this.blsOscillator = null;
    }
    if (this.blsPanner) {
      this.blsPanner.disconnect();
      this.blsPanner = null;
    }
  }

  // Single tap sound (for butterfly hug)
  playTap(isLeft: boolean): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = ctx.createStereoPanner();

    osc.type = 'sine';
    osc.frequency.value = 250;

    panner.pan.value = isLeft ? -0.7 : 0.7;

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.4, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.blsGain!);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  // === AMBIENT SOUNDS ===

  startAmbient(type: AmbientSoundType): void {
    this.stopAmbient();
    if (type === 'none') return;

    this.ensureContext();
    this.config.ambientType = type;
    this.isAmbientActive = true;

    switch (type) {
      case 'rain': this.startRain(); break;
      case 'ocean': this.startOcean(); break;
      case 'forest': this.startForest(); break;
      case 'whitenoise': this.startWhiteNoise(); break;
      case 'binaural': this.startBinaural(); break;
      case 'creek': this.startCreek(); break;
      case 'wind': this.startWind(); break;
    }
  }

  private createNoiseSource(noiseType: 'white' | 'pink' | 'brown' = 'white', duration: number = 4): { source: AudioBufferSourceNode; buffer: AudioBuffer } {
    const ctx = this.ensureContext();
    const buffer = this.createNoiseBuffer(duration, noiseType);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    return { source, buffer };
  }

  private startRain(): void {
    const ctx = this.ensureContext();
    
    // Rain: filtered white noise
    const { source } = this.createNoiseSource('white', 4);
    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 8000;
    bandpass.Q.value = 0.5;

    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 2000;

    source.connect(highpass);
    highpass.connect(bandpass);
    bandpass.connect(this.ambientGain!);
    source.start();

    this.ambientNodes.push(source, bandpass, highpass);
    this.ambientSourceNode = source;

    // Add gentle "drip" modulation
    this.addRainDrips();
  }

  private addRainDrips(): void {
    if (!this.ctx) return;
    
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.3;
    lfoGain.gain.value = 0.08;
    
    lfo.connect(lfoGain);
    if (this.ambientGain) {
      lfoGain.connect(this.ambientGain.gain);
    }
    lfo.start();
    this.ambientNodes.push(lfo, lfoGain);
  }

  private startOcean(): void {
    const ctx = this.ensureContext();
    
    // Ocean: brown noise with LFO modulation
    const { source } = this.createNoiseSource('brown', 8);
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 500;
    lowpass.Q.value = 1.0;

    // LFO to simulate waves
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.08; // ~12.5 second wave cycle
    lfoGain.gain.value = 300;
    
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);
    lfo.start();

    source.connect(lowpass);
    lowpass.connect(this.ambientGain!);
    source.start();

    this.ambientNodes.push(source, lowpass, lfo, lfoGain);
    this.ambientSourceNode = source;
  }

  private startForest(): void {
    const ctx = this.ensureContext();
    
    // Forest base: filtered pink noise (wind through trees)
    const { source } = this.createNoiseSource('pink', 6);
    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1500;
    bandpass.Q.value = 0.3;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.15;
    lfoGain.gain.value = 400;
    lfo.connect(lfoGain);
    lfoGain.connect(bandpass.frequency);
    lfo.start();

    source.connect(bandpass);
    bandpass.connect(this.ambientGain!);
    source.start();

    this.ambientNodes.push(source, bandpass, lfo, lfoGain);
    this.ambientSourceNode = source;

    // Add subtle bird-like chirps
    this.addBirdChirps();
  }

  private addBirdChirps(): void {
    if (!this.ctx || !this.isAmbientActive) return;
    
    const playChirp = () => {
      if (!this.ctx || !this.isAmbientActive) return;
      
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      const baseFreq = 2000 + Math.random() * 2000;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.linearRampToValueAtTime(baseFreq * 1.2, now + 0.05);
      osc.frequency.linearRampToValueAtTime(baseFreq * 0.9, now + 0.12);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      
      osc.connect(gain);
      gain.connect(this.ambientGain!);
      
      osc.start(now);
      osc.stop(now + 0.2);
      
      // Schedule next chirp (random interval 2-8 seconds)
      const nextDelay = 2000 + Math.random() * 6000;
      setTimeout(playChirp, nextDelay);
    };
    
    setTimeout(playChirp, 1000 + Math.random() * 3000);
  }

  private startWhiteNoise(): void {
    const { source } = this.createNoiseSource('white', 4);
    source.connect(this.ambientGain!);
    source.start();
    this.ambientNodes.push(source);
    this.ambientSourceNode = source;
  }

  private startBinaural(): void {
    const ctx = this.ensureContext();
    
    // Binaural beats: slightly different frequencies in L and R
    this.binauralOscL = ctx.createOscillator();
    this.binauralOscR = ctx.createOscillator();
    this.binauralPanL = ctx.createStereoPanner();
    this.binauralPanR = ctx.createStereoPanner();

    const gainL = ctx.createGain();
    const gainR = ctx.createGain();
    gainL.gain.value = 0.3;
    gainR.gain.value = 0.3;

    this.binauralOscL.type = 'sine';
    this.binauralOscR.type = 'sine';
    this.binauralOscL.frequency.value = this.config.binauralBaseFreq;
    this.binauralOscR.frequency.value = this.config.binauralBaseFreq + this.config.binauralBeatFreq;

    this.binauralPanL.pan.value = -1;
    this.binauralPanR.pan.value = 1;

    this.binauralOscL.connect(gainL);
    gainL.connect(this.binauralPanL);
    this.binauralPanL.connect(this.ambientGain!);

    this.binauralOscR.connect(gainR);
    gainR.connect(this.binauralPanR);
    this.binauralPanR.connect(this.ambientGain!);

    this.binauralOscL.start();
    this.binauralOscR.start();

    this.ambientNodes.push(
      this.binauralOscL, this.binauralOscR,
      this.binauralPanL, this.binauralPanR,
      gainL, gainR
    );
  }

  private startCreek(): void {
    const ctx = this.ensureContext();
    
    // Creek: pink noise with water-like modulation
    const { source } = this.createNoiseSource('pink', 6);
    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 3000;
    bandpass.Q.value = 0.5;

    // Water gurgle effect
    const lfo1 = ctx.createOscillator();
    const lfoGain1 = ctx.createGain();
    lfo1.type = 'sine';
    lfo1.frequency.value = 0.5;
    lfoGain1.gain.value = 1000;
    lfo1.connect(lfoGain1);
    lfoGain1.connect(bandpass.frequency);
    lfo1.start();

    const lfo2 = ctx.createOscillator();
    const lfoGain2 = ctx.createGain();
    lfo2.type = 'sine';
    lfo2.frequency.value = 0.2;
    lfoGain2.gain.value = 0.1;
    lfo2.connect(lfoGain2);
    lfoGain2.connect(bandpass.Q);
    lfo2.start();

    source.connect(bandpass);
    bandpass.connect(this.ambientGain!);
    source.start();

    this.ambientNodes.push(source, bandpass, lfo1, lfoGain1, lfo2, lfoGain2);
    this.ambientSourceNode = source;
  }

  private startWind(): void {
    const ctx = this.ensureContext();
    
    // Wind: brown noise with slow modulation
    const { source } = this.createNoiseSource('brown', 8);
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 400;
    lowpass.Q.value = 2.0;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.12;
    lfoGain.gain.value = 250;
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);
    lfo.start();

    // Volume fluctuation for gusting effect
    const volLfo = ctx.createOscillator();
    const volLfoGain = ctx.createGain();
    volLfo.type = 'sine';
    volLfo.frequency.value = 0.05;
    volLfoGain.gain.value = 0.1;
    volLfo.connect(volLfoGain);
    volLfoGain.connect(this.ambientGain!.gain);
    volLfo.start();

    source.connect(lowpass);
    lowpass.connect(this.ambientGain!);
    source.start();

    this.ambientNodes.push(source, lowpass, lfo, lfoGain, volLfo, volLfoGain);
    this.ambientSourceNode = source;
  }

  stopAmbient(): void {
    this.isAmbientActive = false;
    this.ambientNodes.forEach(node => {
      try { node.disconnect(); } catch {}
      if (node instanceof OscillatorNode) {
        try { node.stop(); } catch {}
      }
      if (node instanceof AudioBufferSourceNode) {
        try { node.stop(); } catch {}
      }
    });
    this.ambientNodes = [];
    this.ambientSourceNode = null;
    this.binauralOscL = null;
    this.binauralOscR = null;
    this.binauralPanL = null;
    this.binauralPanR = null;
  }

  // === CONTROLS ===

  setBPM(bpm: number): void {
    this.config.bpm = bpm;
    if (this.isBLSActive) {
      this.stopBLS();
      this.startBLS();
    }
  }

  setBLSVolume(vol: number): void {
    this.config.blsVolume = vol;
    if (this.blsGain) {
      this.blsGain.gain.setValueAtTime(vol, this.ctx?.currentTime || 0);
    }
  }

  setAmbientVolume(vol: number): void {
    this.config.ambientVolume = vol;
    if (this.ambientGain) {
      this.ambientGain.gain.setValueAtTime(vol, this.ctx?.currentTime || 0);
    }
  }

  setToneFrequency(freq: number): void {
    this.config.blsToneFrequency = freq;
    if (this.blsOscillator) {
      this.blsOscillator.frequency.setValueAtTime(freq, this.ctx?.currentTime || 0);
    }
  }

  // === CLEANUP ===

  dispose(): void {
    this.stopBLS();
    this.stopAmbient();
    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.blsGain = null;
    this.ambientGain = null;
  }

  getIsBLSActive(): boolean { return this.isBLSActive; }
  getIsAmbientActive(): boolean { return this.isAmbientActive; }
  getAmbientType(): AmbientSoundType { return this.config.ambientType; }
}