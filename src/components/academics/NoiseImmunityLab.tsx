"use client";

import React, { useEffect, useRef, useState } from "react";
import { Activity, Pause, Play, RotateCcw } from "lucide-react";

const BIT_STREAM = [1, 0, 1, 1, 0, 1, 0, 0];

function hashNoise(idx: number, phaseOffset: number): number {
  const x = Math.sin(idx * 12.9898 + phaseOffset * 4.37) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

export default function NoiseImmunityLab() {
  const [noisePct, setNoisePct] = useState<number>(25);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const analogCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const digitalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<number>(0);

  const noiseVolts = (noisePct / 100) * 0.9;
  const maxLowWithNoise = 0.2 + noiseVolts;
  const minHighWithNoise = 4.2 - noiseVolts;
  const marginBreached = maxLowWithNoise >= 0.8 || minHighWithNoise <= 2.0;

  const analogStatus =
    noisePct < 15
      ? { label: "INTACT", color: "#1B6B46" }
      : noisePct < 45
      ? { label: "DEGRADED", color: "#9A6B10" }
      : { label: "CORRUPTED", color: "#A82835" };

  const digitalStatus = !marginBreached
    ? { label: "100% RECOVERED", color: "#1B6B46" }
    : { label: "MARGIN BREACHED", color: "#A82835" };

  useEffect(() => {
    let rafId = 0;

    const drawCanvases = () => {
      const analogCanvas = analogCanvasRef.current;
      const digitalCanvas = digitalCanvasRef.current;
      if (!analogCanvas || !digitalCanvas) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      // 1. Draw Analog Waveform
      {
        const rect = analogCanvas.getBoundingClientRect();
        const w = Math.max(260, Math.floor(rect.width));
        const h = 185;
        if (analogCanvas.width !== w * dpr || analogCanvas.height !== h * dpr) {
          analogCanvas.width = w * dpr;
          analogCanvas.height = h * dpr;
        }
        const ctx = analogCanvas.getContext("2d");
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, w, h);

          ctx.fillStyle = "#F4F1E8";
          ctx.fillRect(0, 0, w, h);

          // Subtle baseline & bounds
          const midY = h / 2;
          const amp = h * 0.34;
          ctx.strokeStyle = "rgba(24, 24, 22, 0.14)";
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(0, midY);
          ctx.lineTo(w, midY);
          ctx.stroke();

          // Clean original analog sine wave (reference)
          ctx.strokeStyle = "rgba(30, 86, 128, 0.5)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 2) {
            const t = (x / w) * Math.PI * 4 + phaseRef.current;
            const y = midY - Math.sin(t) * amp;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.setLineDash([]);

          // Distorted received analog wave
          ctx.strokeStyle = "#A82835";
          ctx.lineWidth = 2;
          ctx.beginPath();
          const analogJitter = (noisePct / 100) * (amp * 0.95);
          for (let x = 0; x <= w; x += 2) {
            const t = (x / w) * Math.PI * 4 + phaseRef.current;
            const jitter =
              hashNoise(x * 0.37, phaseRef.current * 2.1) * analogJitter;
            const y = Math.max(8, Math.min(h - 8, midY - Math.sin(t) * amp + jitter));
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();

          // Legend text
          ctx.font = "600 10.5px monospace";
          ctx.fillStyle = "#1E5680";
          ctx.fillText("--- CLEAN REF", 8, 16);
          ctx.fillStyle = "#A82835";
          ctx.fillText("— RECEIVED (+NOISE)", 104, 16);
        }
      }

      // 2. Draw Digital TTL Waveform
      {
        const rect = digitalCanvas.getBoundingClientRect();
        const w = Math.max(260, Math.floor(rect.width));
        const h = 185;
        if (digitalCanvas.width !== w * dpr || digitalCanvas.height !== h * dpr) {
          digitalCanvas.width = w * dpr;
          digitalCanvas.height = h * dpr;
        }
        const ctx = digitalCanvas.getContext("2d");
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, w, h);

          const padTop = 10;
          const padBot = 12;
          const plotH = h - padTop - padBot;
          const vToY = (v: number) => padTop + ((5 - v) / 5) * plotH;

          const y50 = vToY(5.0);
          const y20 = vToY(2.0);
          const y08 = vToY(0.8);
          const y00 = vToY(0.0);

          // HIGH band (2.0V - 5.0V)
          ctx.fillStyle = "rgba(27, 107, 70, 0.12)";
          ctx.fillRect(0, y50, w, y20 - y50);

          // FORBIDDEN band (0.8V - 2.0V)
          ctx.fillStyle = "rgba(154, 107, 16, 0.14)";
          ctx.fillRect(0, y20, w, y08 - y20);

          // LOW band (0.0V - 0.8V)
          ctx.fillStyle = "rgba(30, 86, 128, 0.12)";
          ctx.fillRect(0, y08, w, y00 - y08);

          // Threshold lines
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = "#1B6B46";
          ctx.beginPath();
          ctx.moveTo(0, y20);
          ctx.lineTo(w, y20);
          ctx.stroke();

          ctx.strokeStyle = "#1E5680";
          ctx.beginPath();
          ctx.moveTo(0, y08);
          ctx.lineTo(w, y08);
          ctx.stroke();
          ctx.setLineDash([]);

          // Labels for voltage bands
          ctx.font = "600 10.5px monospace";
          ctx.fillStyle = "#1B6B46";
          ctx.fillText("HIGH: 2.0 V – 5.0 V (1)", 8, y50 + 13);
          ctx.fillStyle = "#9A6B10";
          ctx.fillText("FORBIDDEN: 0.8 V – 2.0 V", 8, (y20 + y08) / 2 + 4);
          ctx.fillStyle = "#1E5680";
          ctx.fillText("LOW: 0.0 V – 0.8 V (0)", 8, y00 - 5);

          // Draw bit transitions with TTL levels + electrical noise
          const slotW = w / BIT_STREAM.length;
          ctx.strokeStyle = marginBreached ? "#A82835" : "#181816";
          ctx.lineWidth = 1.9;
          ctx.beginPath();

          for (let x = 0; x <= w; x += 2) {
            const bitIdx = Math.min(BIT_STREAM.length - 1, Math.floor(x / slotW));
            const bit = BIT_STREAM[bitIdx];
            const nominalV = bit === 1 ? 4.2 : 0.2;
            const n = hashNoise(x * 0.41, phaseRef.current * 2.5) * noiseVolts;
            const v = Math.max(0.0, Math.min(5.0, nominalV + n));
            const y = vToY(v);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();

          // Vertical bit boundaries
          ctx.strokeStyle = "rgba(24, 24, 22, 0.08)";
          ctx.lineWidth = 1;
          for (let i = 1; i < BIT_STREAM.length; i++) {
            const bx = i * slotW;
            ctx.beginPath();
            ctx.moveTo(bx, padTop);
            ctx.lineTo(bx, h - padBot);
            ctx.stroke();
          }
        }
      }

      if (isPlaying) {
        phaseRef.current += 0.04;
        rafId = requestAnimationFrame(drawCanvases);
      }
    };

    drawCanvases();

    const ro = new ResizeObserver(() => {
      if (!isPlaying) drawCanvases();
    });
    if (analogCanvasRef.current) ro.observe(analogCanvasRef.current);
    if (digitalCanvasRef.current) ro.observe(digitalCanvasRef.current);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [noisePct, isPlaying, marginBreached, noiseVolts]);

  const recoveredBits = BIT_STREAM.map((bit, i) => {
    const spike = Math.abs(hashNoise(i * 19 + 3, 1.5)) * noiseVolts;
    const worstV = bit === 1 ? 4.2 - spike : 0.2 + spike;
    const inForbidden = worstV > 0.8 && worstV < 2.0;
    return marginBreached && (inForbidden || noisePct >= 85) ? "?" : String(bit);
  });

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-noir-border pb-3">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            LAB 1.1A // NOISE IMMUNITY LAB
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            Analog Attenuation vs. Digital TTL Noise Margins
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-noir-bg border border-noir-border text-[10px] font-bold text-noir-bone hover:border-noir-bone transition-colors"
          >
            {isPlaying ? <Pause size={11} /> : <Play size={11} />}
            <span>{isPlaying ? "PAUSE" : "RUN"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setNoisePct(25);
              setIsPlaying(true);
            }}
            className="inline-flex items-center space-x-1 px-2.5 py-1 bg-noir-bg border border-noir-border text-[10px] font-bold text-noir-ash hover:text-noir-bone hover:border-noir-bone transition-colors"
            title="Reset Noise"
          >
            <RotateCcw size={11} />
            <span>RESET</span>
          </button>
        </div>
      </div>

      {/* Noise Slider Control */}
      <div className="p-3 sm:p-4 bg-noir-bg border border-noir-border space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="noise-slider"
            className="inline-flex items-center space-x-1.5 text-[11px] font-bold text-noir-bone uppercase tracking-wider"
          >
            <Activity size={13} className="text-noir-ochre" />
            <span>ELECTRICAL NOISE AMPLITUDE</span>
          </label>
          <div className="flex items-center space-x-2 text-xs font-mono">
            <span className="font-bold text-noir-bone">{noisePct}%</span>
            <span className="text-noir-dim">({noiseVolts.toFixed(2)} V peak)</span>
          </div>
        </div>

        <input
          id="noise-slider"
          type="range"
          min={0}
          max={100}
          value={noisePct}
          onChange={(e) => setNoisePct(Number(e.target.value))}
          className="w-full accent-[#9A6B10] cursor-pointer"
        />

        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
          <div className="flex flex-wrap gap-1.5">
            {[0, 30, 60, 90].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setNoisePct(preset)}
                className={`px-2 py-0.5 border font-mono font-bold transition-colors ${
                  noisePct === preset
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
                }`}
              >
                {preset}%
              </button>
            ))}
          </div>
          <span className="text-noir-dim font-mono">
            TTL Thresholds: V<sub>IL(max)</sub> = 0.8 V • V<sub>IH(min)</sub> = 2.0 V
          </span>
        </div>
      </div>

      {/* Dual Canvas Readouts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Analog Panel */}
        <div className="border border-noir-border bg-noir-bg p-3 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
            <span className="font-bold text-noir-bone uppercase">
              ANALOG WAVEFORM (CONTINUOUS)
            </span>
            <span
              className="font-bold px-1.5 py-0.5 border border-noir-border bg-noir-surface"
              style={{ color: analogStatus.color }}
            >
              {analogStatus.label}
            </span>
          </div>
          <canvas
            ref={analogCanvasRef}
            className="w-full h-[185px] border border-noir-border bg-noir-surface block"
          />
          <p className="text-[11px] text-noir-ash leading-relaxed">
            Every millivolt of noise adds directly to the continuous signal—shape distortion cannot be cleanly separated once mixed.
          </p>
        </div>

        {/* Digital TTL Panel */}
        <div className="border border-noir-border bg-noir-bg p-3 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
            <span className="font-bold text-noir-bone uppercase">
              DIGITAL TTL WAVEFORM (0 V – 5 V)
            </span>
            <span
              className="font-bold px-1.5 py-0.5 border border-noir-border bg-noir-surface"
              style={{ color: digitalStatus.color }}
            >
              {digitalStatus.label}
            </span>
          </div>
          <canvas
            ref={digitalCanvasRef}
            className="w-full h-[185px] border border-noir-border bg-noir-surface block"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono pt-0.5">
            <span className="text-noir-dim">RECOVERED BITS:</span>
            <span
              className="font-bold tracking-widest"
              style={{ color: marginBreached ? "#A82835" : "#1B6B46" }}
            >
              {recoveredBits.join(" ")}
            </span>
          </div>
          <p className="text-[11px] text-noir-ash leading-relaxed">
            As long as electrical hum stays below the forbidden gap (0.8 V – 2.0 V), the receiver still reads the exact stream <strong>1 0 1 1 0 1 0 0</strong> without a single bit error.
          </p>
        </div>
      </div>

      {/* Concise Plain-English TTL Textbook Key */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
        <div className="p-3 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-[#1B6B46] tracking-wider uppercase">
            VALID HIGH (1) &amp; LOW (0)
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Standard <strong>TTL</strong> (Transistor-Transistor Logic) treats anything from{" "}
            <strong>V<sub>IH(min)</sub> = 2.0 V to 5.0 V</strong> as Logic 1, and{" "}
            <strong>0.0 V to V<sub>IL(max)</sub> = 0.8 V</strong> as Logic 0.
          </p>
        </div>

        <div className="p-3 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-[#9A6B10] tracking-wider uppercase">
            FORBIDDEN REGION (0.8 V – 2.0 V)
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            This middle band is the <strong>indeterminate zone</strong>. If noise pushes a signal here, the gate cannot decide whether it is 0 or 1, producing <strong>?</strong> bit errors.
          </p>
        </div>

        <div className="p-3 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-[#1E5680] tracking-wider uppercase">
            NOISE MARGIN CUSHION
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Because nominal voltages sit far inside safe bands (0.2 V and 4.2 V), digital circuits absorb up to ~65% noise cleanly while analog audio/voltage blurs right away.
          </p>
        </div>
      </div>
    </div>
  );
}
