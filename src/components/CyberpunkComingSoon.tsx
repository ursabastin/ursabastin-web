"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

const GLYPHS = "01!@#$%^&*()_+-=[]{}|;:,.<>?/░▒▓█⚡⌁§¥";
const TARGET_TEXT = "COMING SOON";

export default function CyberpunkComingSoon() {
  const [displayText, setDisplayText] = useState("COMING SOON");
  const [isScrambling, setIsScrambling] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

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

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 200, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.4, now + 0.05);

        // Boosted volume from 0.04 to 0.22
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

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

      // Primary High Sine Bell / Sonar Ping (Signal beacon) - Boosted to 0.35
      const oscHigh = ctx.createOscillator();
      const gainHigh = ctx.createGain();
      oscHigh.type = "sine";
      oscHigh.frequency.setValueAtTime(940, now);
      oscHigh.frequency.exponentialRampToValueAtTime(880, now + 0.45);

      gainHigh.gain.setValueAtTime(0.35, now);
      gainHigh.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

      oscHigh.connect(gainHigh);
      gainHigh.connect(ctx.destination);
      oscHigh.start(now);
      oscHigh.stop(now + 0.75);

      // Secondary Overtone Ping (Cybernetic metallic chime) - Boosted to 0.20
      const oscMid = ctx.createOscillator();
      const gainMid = ctx.createGain();
      oscMid.type = "triangle";
      oscMid.frequency.setValueAtTime(1420, now + 0.04);
      oscMid.frequency.exponentialRampToValueAtTime(710, now + 0.35);

      gainMid.gain.setValueAtTime(0.20, now + 0.04);
      gainMid.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      oscMid.connect(gainMid);
      gainMid.connect(ctx.destination);
      oscMid.start(now + 0.04);
      oscMid.stop(now + 0.42);

      // Sub-Bass Resonance Pulse (60Hz deep spatial weight) - Boosted to 0.45
      const oscSub = ctx.createOscillator();
      const gainSub = ctx.createGain();
      oscSub.type = "sine";
      oscSub.frequency.setValueAtTime(75, now);
      oscSub.frequency.exponentialRampToValueAtTime(38, now + 0.6);

      gainSub.gain.setValueAtTime(0.45, now);
      gainSub.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      oscSub.connect(gainSub);
      gainSub.connect(ctx.destination);
      oscSub.start(now);
      oscSub.stop(now + 0.65);
    } catch {
      // Audio fallback
    }
  }, [audioEnabled, getAudioContext]);

  // Sound 3: Heavy Glitch EMP Burst & Cybernetic Distortion (Triggered on Click)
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

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1800, now);
      filter.Q.setValueAtTime(3.5, now);

      const noiseGain = ctx.createGain();
      // Boosted noise to 0.30
      noiseGain.gain.setValueAtTime(0.30, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      whiteNoise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      whiteNoise.start(now);
      whiteNoise.stop(now + 0.12);

      // Deep electro-mechanical relay punch - Boosted to 0.40
      const punchOsc = ctx.createOscillator();
      const punchGain = ctx.createGain();
      punchOsc.type = "square";
      punchOsc.frequency.setValueAtTime(120, now);
      punchOsc.frequency.exponentialRampToValueAtTime(30, now + 0.15);

      punchGain.gain.setValueAtTime(0.40, now);
      punchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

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

      // Boosted to 0.22
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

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

        soundTick++;
        if (soundTick % 2 === 0) {
          playDecipherChirp(600 + Math.random() * 400);
        }

        if (iteration >= TARGET_TEXT.length) {
          clearInterval(interval);
          setIsScrambling(false);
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
    <div className="relative min-h-screen w-full bg-agitator-paper text-agitator-black font-mono flex items-center justify-center p-4 sm:p-8 select-none overflow-hidden">
      {/* Background Textures: Grid, Dot Matrix, and Subtle CRT Scanlines */}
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
          FLOATING "COMING SOON" DISTORTED TEXT
          (No background box, pure floating typographic monolith)
      ======================================================== */}
      <div
        onClick={() => triggerScramble(true)}
        onMouseEnter={() => triggerScramble(false)}
        className="relative z-20 cursor-pointer text-center px-4 py-8 animate-float-slow group transition-transform duration-500 hover:scale-[1.02]"
      >
        {/* Cyan Glitch Sliced Underlay */}
        <div
          className="absolute inset-0 flex items-center justify-center font-display font-black text-6xl sm:text-8xl md:text-9xl lg:text-[11vw] tracking-tight text-agitator-cyan mix-blend-multiply opacity-80 pointer-events-none animate-glitch-slice-2 uppercase leading-none whitespace-normal sm:whitespace-nowrap"
          aria-hidden="true"
        >
          {displayText}
        </div>

        {/* Red Glitch Sliced Underlay */}
        <div
          className="absolute inset-0 flex items-center justify-center font-display font-black text-6xl sm:text-8xl md:text-9xl lg:text-[11vw] tracking-tight text-agitator-red mix-blend-multiply opacity-80 pointer-events-none animate-glitch-slice-1 uppercase leading-none whitespace-normal sm:whitespace-nowrap"
          aria-hidden="true"
        >
          {displayText}
        </div>

        {/* Main High-Contrast Brutal Black Headline */}
        <h1 className="relative font-display font-black text-6xl sm:text-8xl md:text-9xl lg:text-[11vw] tracking-tight text-agitator-black leading-none uppercase drop-shadow-[5px_5px_0px_#FFE600] group-hover:drop-shadow-[7px_7px_0px_#FF003C] transition-all whitespace-normal sm:whitespace-nowrap">
          {displayText}
        </h1>
      </div>

      {/* ========================================================
          MINIMALIST DISCREET SFX CONTROLLER (BOTTOM RIGHT)
      ======================================================== */}
      <div className="absolute bottom-6 right-6 z-30">
        <button
          onClick={() => {
            const nextState = !audioEnabled;
            setAudioEnabled(nextState);
            if (nextState) {
              playBeaconPing();
            }
          }}
          title={audioEnabled ? "Mute Cyber SFX" : "Enable Cyber SFX"}
          className={`p-2 border border-agitator-black/40 text-xs flex items-center space-x-1.5 transition-all shadow-brutal-sm ${
            audioEnabled
              ? "bg-agitator-yellow text-agitator-black hover:bg-agitator-black hover:text-agitator-yellow"
              : "bg-agitator-paper hover:bg-agitator-paper-dark text-agitator-charcoal opacity-60"
          }`}
        >
          {audioEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
          <span className="text-[10px] font-bold tracking-wider">{audioEnabled ? "SFX ON" : "MUTED"}</span>
        </button>
      </div>
    </div>
  );
}
