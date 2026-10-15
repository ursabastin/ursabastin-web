"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Radio, Volume2, VolumeX } from "lucide-react";

const GLYPHS = "01!@#$%^&*()_+-=[]{}|;:,.<>?/░▒▓█⚡⌁§¥";
const TARGET_TEXT = "COMING SOON";

export default function CyberpunkComingSoon() {
  const [displayText, setDisplayText] = useState("COMING SOON");
  const [isScrambling, setIsScrambling] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [beaconActive, setBeaconActive] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);

  // Initialize or resume AudioContext safely after user gesture
  const getAudioContext = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  // Sound 1: Netrunner Data Packet Decipher Chirp (Micro-burst FM synthesis)
  const playDecipherChirp = useCallback(
    (freq = 820) => {
      if (!audioEnabled) return;
      const ctx = getAudioContext();
      if (!ctx) return;

      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Modulated frequency slip
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 200, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.4, now + 0.05);

        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.05);
      } catch {
        // Fallback for audio restrictions
      }
    },
    [audioEnabled, getAudioContext]
  );

  // Sound 2: "Coming Soon" Carrier Beacon (Dual-Tone Telemetry Sonar Ping + Sub-Harmonic Drone)
  const playBeaconPing = useCallback(() => {
    if (!audioEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      setBeaconActive(true);
      setTimeout(() => setBeaconActive(false), 800);

      // Primary High Sine Bell / Sonar Ping (Signal beacon)
      const oscHigh = ctx.createOscillator();
      const gainHigh = ctx.createGain();
      oscHigh.type = "sine";
      oscHigh.frequency.setValueAtTime(940, now);
      oscHigh.frequency.exponentialRampToValueAtTime(880, now + 0.45);

      gainHigh.gain.setValueAtTime(0.07, now);
      gainHigh.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);

      oscHigh.connect(gainHigh);
      gainHigh.connect(ctx.destination);
      oscHigh.start(now);
      oscHigh.stop(now + 0.75);

      // Secondary Overtone Ping (Cybernetic metallic chime)
      const oscMid = ctx.createOscillator();
      const gainMid = ctx.createGain();
      oscMid.type = "triangle";
      oscMid.frequency.setValueAtTime(1420, now + 0.04);
      oscMid.frequency.exponentialRampToValueAtTime(710, now + 0.35);

      gainMid.gain.setValueAtTime(0.025, now + 0.04);
      gainMid.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

      oscMid.connect(gainMid);
      gainMid.connect(ctx.destination);
      oscMid.start(now + 0.04);
      oscMid.stop(now + 0.42);

      // Sub-Bass Resonance Pulse (60Hz deep spatial weight)
      const oscSub = ctx.createOscillator();
      const gainSub = ctx.createGain();
      oscSub.type = "sine";
      oscSub.frequency.setValueAtTime(75, now);
      oscSub.frequency.exponentialRampToValueAtTime(38, now + 0.6);

      gainSub.gain.setValueAtTime(0.09, now);
      gainSub.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

      oscSub.connect(gainSub);
      gainSub.connect(ctx.destination);
      oscSub.start(now);
      oscSub.stop(now + 0.65);
    } catch {
      // Audio fallback
    }
  }, [audioEnabled, getAudioContext]);

  // Sound 3: Heavy Glitch EMP Burst & Cybernetic Distortion (Triggered on Card Click)
  const playGlitchEMP = useCallback(() => {
    if (!audioEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;

      // Noise buffer generator for authentic static tear
      const bufferSize = Math.floor(ctx.sampleRate * 0.12);
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      // Bandpass filter to sculpt cybernetic static tear
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1800, now);
      filter.Q.setValueAtTime(3.5, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.06, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

      whiteNoise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      whiteNoise.start(now);
      whiteNoise.stop(now + 0.12);

      // Deep electro-mechanical relay punch
      const punchOsc = ctx.createOscillator();
      const punchGain = ctx.createGain();
      punchOsc.type = "square";
      punchOsc.frequency.setValueAtTime(120, now);
      punchOsc.frequency.exponentialRampToValueAtTime(30, now + 0.15);

      punchGain.gain.setValueAtTime(0.08, now);
      punchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

      punchOsc.connect(punchGain);
      punchGain.connect(ctx.destination);

      punchOsc.start(now);
      punchOsc.stop(now + 0.16);
    } catch {
      // Audio fallback
    }
  }, [audioEnabled, getAudioContext]);

  // Sound 4: Terminal CRT Degauss / Ambient Hover Charge
  const playTerminalCharge = useCallback(() => {
    if (!audioEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.1);

      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.12);
    } catch {
      // Audio fallback
    }
  }, [audioEnabled, getAudioContext]);

  // Decipher / Scramble animation with synchronized data chirps
  const triggerScramble = useCallback(
    (isClick = false) => {
      if (isScrambling) return;
      setIsScrambling(true);

      if (isClick) {
        playGlitchEMP();
      } else {
        playTerminalCharge();
      }

      let iteration = 0;
      let soundTick = 0;

      const interval = setInterval(() => {
        setDisplayText(() =>
          TARGET_TEXT.split("")
            .map((letter, index) => {
              if (letter === " ") return " ";
              if (index < iteration) {
                return TARGET_TEXT[index];
              }
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join("")
        );

        // Emit micro cybernetic data chirps during deciphering
        soundTick++;
        if (soundTick % 2 === 0) {
          playDecipherChirp(600 + Math.random() * 400);
        }

        if (iteration >= TARGET_TEXT.length) {
          clearInterval(interval);
          setIsScrambling(false);
          // Play conclusive carrier beacon sound when decipher finishes!
          playBeaconPing();
        }
        iteration += 1 / 3;
      }, 45);
    },
    [isScrambling, playGlitchEMP, playTerminalCharge, playDecipherChirp, playBeaconPing]
  );

  // Initial decipher on mount
  useEffect(() => {
    const timeout = setTimeout(() => {
      triggerScramble(false);
    }, 500);
    return () => clearTimeout(timeout);
  }, [triggerScramble]);

  // Periodic atmospheric carrier beacon (every 14s) matching "Coming Soon" intercept
  useEffect(() => {
    const beaconTimer = setInterval(() => {
      playBeaconPing();
    }, 14000);
    return () => clearInterval(beaconTimer);
  }, [playBeaconPing]);

  return (
    <div className="relative min-h-screen w-full bg-agitator-paper text-agitator-black font-mono flex items-center justify-center p-4 sm:p-8 md:p-12 selection:bg-agitator-yellow selection:text-agitator-black overflow-hidden">
      {/* Background Textures: Grid, Dot Matrix, and Scanlines */}
      <div className="absolute inset-0 bg-agitator-grid opacity-60 pointer-events-none z-0" />
      <div className="absolute inset-0 bg-dot-matrix opacity-25 pointer-events-none z-0" />
      <div className="absolute inset-0 scanline-overlay z-10 pointer-events-none" />

      {/* Gigantic Cyberpunk Watermark Outline */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none font-display text-[26vw] font-black tracking-tighter text-agitator-black/[0.035] leading-none z-0 uppercase"
        aria-hidden="true"
      >
        URSA
      </div>

      {/* ========================================================
          THE CYBERPUNK AGITATOR "COMING SOON" MARQUEE CARD
          (Exclusively centered on the page, nothing else)
      ======================================================== */}
      <div
        onClick={() => triggerScramble(true)}
        onMouseEnter={() => triggerScramble(false)}
        className="group relative z-20 cursor-pointer w-full max-w-4xl bg-agitator-paper-light border-4 border-agitator-black shadow-brutal-lg hover:shadow-brutal transition-all duration-300 px-6 sm:px-12 py-8 sm:py-14 select-none"
      >
        {/* Technical Corner Brackets in Rebel Neon Red */}
        <span className="absolute -top-2.5 -left-2.5 w-6 h-6 border-t-4 border-l-4 border-agitator-red pointer-events-none transition-transform group-hover:scale-110" />
        <span className="absolute -top-2.5 -right-2.5 w-6 h-6 border-t-4 border-r-4 border-agitator-red pointer-events-none transition-transform group-hover:scale-110" />
        <span className="absolute -bottom-2.5 -left-2.5 w-6 h-6 border-b-4 border-l-4 border-agitator-red pointer-events-none transition-transform group-hover:scale-110" />
        <span className="absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b-4 border-r-4 border-agitator-red pointer-events-none transition-transform group-hover:scale-110" />

        {/* Industrial Hazard Tape Strip Accents */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-hazard-stripes-sm" />
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-hazard-stripes-sm" />

        {/* Header Telemetry Inside Card */}
        <div className="flex flex-wrap items-center justify-between border-b border-agitator-black/20 pb-3 mb-6 gap-2 text-[10px] sm:text-xs font-mono text-agitator-charcoal uppercase tracking-widest">
          {/* Signal Intercept Status */}
          <div className="flex items-center space-x-2 font-bold">
            <Radio
              size={13}
              className={`text-agitator-red transition-all ${
                beaconActive ? "scale-125 text-agitator-yellow" : "animate-pulse"
              }`}
            />
            <span>INTERCEPT PROTOCOL // HARMONIC DISTORTION</span>
          </div>

          {/* Right Action & Audio Controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                const nextState = !audioEnabled;
                setAudioEnabled(nextState);
                if (nextState) {
                  playBeaconPing();
                }
              }}
              title={audioEnabled ? "Mute Cyber Synth Sound" : "Enable Cyber Synth Sound"}
              className={`px-2 py-0.5 border border-agitator-black text-[10px] flex items-center space-x-1 transition-all ${
                audioEnabled
                  ? "bg-agitator-black text-agitator-yellow font-bold"
                  : "bg-agitator-paper hover:bg-agitator-paper-card text-agitator-charcoal"
              }`}
            >
              {audioEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
              <span className="hidden sm:inline">{audioEnabled ? "SFX ON" : "SFX MUTED"}</span>
            </button>

            <span className="bg-agitator-yellow px-2 py-0.5 border border-agitator-black font-extrabold text-agitator-black shadow-brutal-sm group-hover:bg-agitator-black group-hover:text-agitator-yellow transition-colors">
              CLICK OR HOVER TO DECIPHER
            </span>
          </div>
        </div>

        {/* THE DISTORTED "COMING SOON" CENTERPIECE */}
        <div className="relative py-6 sm:py-10 text-center flex items-center justify-center">
          {/* Cyan Glitch Sliced Underlay */}
          <div
            className="absolute inset-0 flex items-center justify-center font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-agitator-cyan mix-blend-multiply opacity-75 pointer-events-none animate-glitch-slice-2 uppercase leading-none"
            aria-hidden="true"
          >
            {displayText}
          </div>

          {/* Red Glitch Sliced Underlay */}
          <div
            className="absolute inset-0 flex items-center justify-center font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-agitator-red mix-blend-multiply opacity-75 pointer-events-none animate-glitch-slice-1 uppercase leading-none"
            aria-hidden="true"
          >
            {displayText}
          </div>

          {/* Main High-Contrast Brutal Black Headline */}
          <h1 className="relative font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-agitator-black leading-none uppercase drop-shadow-[5px_5px_0px_#FFE600] group-hover:drop-shadow-[6px_6px_0px_#FF003C] transition-all">
            {displayText}
          </h1>
        </div>

        {/* Sub-label Barcode & Agitator Stencil Footer inside Card */}
        <div className="mt-6 pt-4 border-t border-agitator-black/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-agitator-charcoal">
          {/* Rebel Barcode Graphic */}
          <div className="flex items-center space-x-2">
            <svg className="h-6 w-36 text-agitator-black fill-current" viewBox="0 0 160 30">
              <rect x="0" y="0" width="3" height="30" />
              <rect x="6" y="0" width="6" height="30" />
              <rect x="16" y="0" width="2" height="30" />
              <rect x="22" y="0" width="8" height="30" />
              <rect x="34" y="0" width="4" height="30" />
              <rect x="42" y="0" width="2" height="30" />
              <rect x="48" y="0" width="6" height="30" />
              <rect x="58" y="0" width="3" height="30" />
              <rect x="65" y="0" width="10" height="30" />
              <rect x="80" y="0" width="3" height="30" />
              <rect x="86" y="0" width="5" height="30" />
              <rect x="95" y="0" width="2" height="30" />
              <rect x="100" y="0" width="8" height="30" />
              <rect x="112" y="0" width="4" height="30" />
              <rect x="120" y="0" width="2" height="30" />
              <rect x="126" y="0" width="7" height="30" />
              <rect x="136" y="0" width="3" height="30" />
              <rect x="143" y="0" width="6" height="30" />
              <rect x="154" y="0" width="4" height="30" />
            </svg>
            <span className="font-mono text-[10px] tracking-widest font-bold">URS-2026-X09</span>
          </div>

          {/* Sovereign Architecture Stencil */}
          <div className="flex items-center space-x-2 font-bold text-[11px]">
            <span className="px-2 py-0.5 bg-agitator-red text-white">INTERCEPTED</span>
            <span>SOVEREIGN ARCHITECTURE OF URSABASTIN</span>
          </div>
        </div>
      </div>
    </div>
  );
}
