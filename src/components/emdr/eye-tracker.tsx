'use client';

import { useEffect, useRef } from 'react';
import { useEMDRStore } from '@/lib/emdr-store';

export function EyeTracker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const posRef = useRef(0);
  const trailRef = useRef<{ x: number; y: number; alpha: number }[]>([]);
  const storeRef = useRef(useEMDRStore.getState);

  useEffect(() => {
    const doAnimate = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        animRef.current = requestAnimationFrame(doAnimate);
        return;
      }

      const state = storeRef.current();
      const { bpm, visualSpeed, showTrail, isSessionActive, isPaused, blsMode, currentStep } = state;

      const isVisible = currentStep === 'session' && isSessionActive && !isPaused && (blsMode === 'visual' || blsMode === 'combined');

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        animRef.current = requestAnimationFrame(doAnimate);
        return;
      }

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      if (!isVisible) {
        animRef.current = requestAnimationFrame(doAnimate);
        return;
      }

      const speed = (bpm / 60) * visualSpeed;
      posRef.current += speed * 0.016;

      const amplitude = w * 0.38;
      const centerX = w / 2;
      const x = centerX + Math.sin(posRef.current * Math.PI) * amplitude;
      const y = h / 2;

      if (showTrail) {
        trailRef.current.push({ x, y, alpha: 1.0 });
        if (trailRef.current.length > 25) trailRef.current.shift();

        trailRef.current.forEach((point, i) => {
          point.alpha -= 0.04;
          if (point.alpha > 0) {
            const size = 4 + (i / trailRef.current.length) * 8;
            ctx.beginPath();
            ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(168, 162, 255, ${point.alpha * 0.3})`;
            ctx.fill();
          }
        });
      }

      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 50);
      gradient.addColorStop(0, 'rgba(168, 162, 255, 0.25)');
      gradient.addColorStop(0.5, 'rgba(168, 162, 255, 0.08)');
      gradient.addColorStop(1, 'rgba(168, 162, 255, 0)');
      ctx.beginPath();
      ctx.arc(x, y, 50, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      const dotGrad = ctx.createRadialGradient(x, y, 0, x, y, 16);
      dotGrad.addColorStop(0, '#c8c3ff');
      dotGrad.addColorStop(0.6, '#a8a2ff');
      dotGrad.addColorStop(1, 'rgba(139, 92, 246, 0.6)');
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.fillStyle = dotGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#ede9fe';
      ctx.fill();

      animRef.current = requestAnimationFrame(doAnimate);
    };

    animRef.current = requestAnimationFrame(doAnimate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div className="relative w-full h-32 sm:h-40 md:h-52 rounded-2xl overflow-hidden bg-gradient-to-b from-slate-800/40 to-slate-900/60 border border-white/5">
      <div className="absolute inset-0 flex items-center justify-between px-6 pointer-events-none">
        <div className="w-2 h-2 rounded-full bg-violet-400/30 animate-pulse" />
        <div className="w-2 h-2 rounded-full bg-violet-400/30 animate-pulse" />
      </div>
      <div className="absolute inset-0 flex items-center pointer-events-none">
        <div className="w-px h-8 bg-white/5 mx-auto" />
      </div>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}