"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Radio,
  Zap,
  Terminal,
  Copy,
  Check,
  ShieldAlert,
  Send,
  Volume2,
  VolumeX,
  Activity,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const GLYPHS = "01!@#$%^&*()_+-=[]{}|;:,.<>?/░▒▓█⚡⌁§¥";
const TARGET_TEXT = "COMING SOON";

export default function CyberpunkComingSoon() {
  // Scramble / Decipher state for "COMING SOON"
  const [displayText, setDisplayText] = useState("COMING SOON");
  const [isScrambling, setIsScrambling] = useState(false);
  const [overclock, setOverclock] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  // Telemetry real-time clocks
  const [timeUTC, setTimeUTC] = useState("");
  const [frequency, setFrequency] = useState("108.42");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Transmission newsletter form state
  const [emailInput, setEmailInput] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "locking" | "locked">("idle");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "[SYS] CARRIER DETECTED: 108.42 MHz",
    "[SYS] MONOLITH BUFFER: RECONSTRUCTION PHASE 04",
    "[SYS] AGITATOR PROTOCOL: ACTIVE DISRUPTION",
  ]);

  const audioCtxRef = useRef<AudioContext | null>(null);

  // Play subtle cyber beep
  const playCyberBeep = useCallback(
    (freq = 440, type: OscillatorType = "sawtooth", duration = 0.06) => {
      if (!audioEnabled) return;
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.5, ctx.currentTime + duration);

        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + duration);
      } catch {
        // Audio error silent fallback
      }
    },
    [audioEnabled]
  );

  // Decipher / Scramble animation
  const triggerScramble = useCallback(() => {
    if (isScrambling) return;
    setIsScrambling(true);
    playCyberBeep(780, "square", 0.08);

    let iteration = 0;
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

      if (iteration >= TARGET_TEXT.length) {
        clearInterval(interval);
        setIsScrambling(false);
      }
      iteration += 1 / 3;
    }, 45);
  }, [isScrambling, playCyberBeep]);

  // Real-time clock & oscillating frequency
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeUTC(now.toTimeString().split(" ")[0] + " UTC");
      const jitter = (108.4 + Math.random() * 0.09).toFixed(2);
      setFrequency(jitter);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Initial scramble on mount
  useEffect(() => {
    const timeout = setTimeout(() => {
      triggerScramble();
    }, 400);
    return () => clearTimeout(timeout);
  }, [triggerScramble]);

  // Trigger overclock burst
  const handleOverclockToggle = () => {
    const newState = !overclock;
    setOverclock(newState);
    playCyberBeep(newState ? 920 : 330, "sawtooth", 0.15);
    triggerScramble();

    if (newState) {
      setTerminalLogs((prev) => [
        `[${new Date().toISOString().slice(11, 19)}] >> OVERCLOCK ACTIVATED: +150% HARMONIC JITTER`,
        ...prev.slice(0, 4),
      ]);
      setTimeout(() => {
        setOverclock(false);
      }, 5000);
    }
  };

  // Copy helper
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    playCyberBeep(650, "sine", 0.05);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  // Handle frequency subscription
  const handleLockFrequency = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;

    setFormStatus("locking");
    playCyberBeep(520, "triangle", 0.1);

    setTimeout(() => {
      setFormStatus("locked");
      playCyberBeep(880, "sine", 0.15);
      setTerminalLogs((prev) => [
        `[${new Date().toISOString().slice(11, 19)}] >> FREQUENCY ${emailInput.trim()} LOCKED INTO AGITATOR BUFFER`,
        ...prev.slice(0, 4),
      ]);
      try {
        localStorage.setItem("ursabastin_registered_carrier", emailInput.trim());
      } catch {
        // storage fallback
      }
    }, 1200);
  };

  return (
    <div
      className={`relative min-h-screen w-full bg-agitator-paper text-agitator-black font-mono flex flex-col justify-between selection:bg-agitator-yellow selection:text-agitator-black overflow-x-hidden ${
        overclock ? "animate-pulse" : ""
      }`}
    >
      {/* Background Textures: Grid, Noise, and CRT Scanlines */}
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
          TOP UTILITY & REBEL TRANSMISSION BANNER
      ======================================================== */}
      <header className="relative z-20 w-full border-b-2 border-agitator-black bg-agitator-paper-light">
        {/* Yellow & Black Hazard Stripe Trim */}
        <div className="h-2 w-full bg-hazard-stripes-sm border-b border-agitator-black" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Left: Brand Monogram & Agitator Broadcast State */}
          <div className="flex items-center space-x-3">
            <span className="px-2.5 py-1 bg-agitator-black text-agitator-yellow font-display font-bold text-sm tracking-wider uppercase shadow-brutal-sm">
              URSABASTIN
            </span>
            <div className="hidden sm:flex items-center space-x-2 text-[11px] tracking-wider text-agitator-charcoal font-semibold">
              <span className="h-2 w-2 rounded-full bg-agitator-red animate-ping" />
              <span>[SIGNAL INTERCEPT // CLASSIFIED]</span>
            </div>
          </div>

          {/* Center: Live Carrier Telemetry */}
          <div className="flex items-center space-x-4 text-[11px] text-agitator-charcoal">
            <div className="flex items-center space-x-1.5 bg-agitator-paper-card px-2.5 py-1 border border-agitator-black/40">
              <Activity size={12} className="text-agitator-red animate-pulse" />
              <span className="font-bold">FREQ:</span>
              <span className="text-agitator-black font-extrabold">{frequency} MHz</span>
            </div>

            <div className="hidden md:flex items-center space-x-1.5 bg-agitator-paper-card px-2.5 py-1 border border-agitator-black/40">
              <span className="font-bold">CHRONO:</span>
              <span className="font-extrabold text-agitator-black">{timeUTC || "SYNCING..."}</span>
            </div>
          </div>

          {/* Right: Audio Synthesizer & Overdrive Controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                setAudioEnabled(!audioEnabled);
                playCyberBeep(600, "sine", 0.05);
              }}
              title={audioEnabled ? "Mute Cyber Synth" : "Enable Cyber Synth Sound"}
              className={`p-1.5 border border-agitator-black text-xs flex items-center space-x-1 transition-all ${
                audioEnabled
                  ? "bg-agitator-yellow text-agitator-black shadow-brutal-sm font-bold"
                  : "bg-agitator-paper hover:bg-agitator-paper-card text-agitator-charcoal"
              }`}
            >
              {audioEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
              <span className="text-[10px] hidden sm:inline">{audioEnabled ? "AUDIO ON" : "AUDIO OFF"}</span>
            </button>

            <button
              onClick={handleOverclockToggle}
              className={`px-2.5 py-1 border-2 border-agitator-black text-[11px] font-bold tracking-wider uppercase transition-all flex items-center space-x-1.5 ${
                overclock
                  ? "bg-agitator-red text-white shadow-brutal-yellow"
                  : "bg-agitator-yellow text-agitator-black hover:bg-agitator-black hover:text-agitator-yellow shadow-brutal-sm"
              }`}
            >
              <Zap size={12} className={overclock ? "animate-bounce" : ""} />
              <span>{overclock ? "OVERCLOCK ACTIVE" : "STIMULATE GLITCH"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* ========================================================
          MAIN CENTERPIECE: DISTORTED "COMING SOON"
      ======================================================== */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-12 md:py-20">
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center">
          
          {/* Top Stamp / Agitator Caution Marker */}
          <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2">
            <span className="px-3 py-1 bg-agitator-black text-white text-[11px] font-bold tracking-widest uppercase border border-agitator-black shadow-brutal-sm flex items-center space-x-1.5">
              <ShieldAlert size={12} className="text-agitator-yellow" />
              <span>DIRECTIVE 0x404 // DORMANT RECONSTRUCTION</span>
            </span>

            <span className="px-3 py-1 bg-agitator-yellow text-agitator-black text-[11px] font-extrabold tracking-widest uppercase border border-agitator-black shadow-brutal-sm">
              PHASE: SOVEREIGN REBUILD
            </span>
          </div>

          {/* ========================================================
              THE DISTORTED CYBERPUNK "COMING SOON" MARQUEE
          ======================================================== */}
          <div
            onClick={triggerScramble}
            onMouseEnter={triggerScramble}
            className="group relative cursor-pointer my-4 sm:my-8 px-4 sm:px-12 py-8 sm:py-14 bg-agitator-paper-light border-4 border-agitator-black shadow-brutal-lg hover:shadow-brutal transition-all duration-300 w-full max-w-4xl"
          >
            {/* Technical Corner Brackets */}
            <span className="absolute -top-2 -left-2 w-5 h-5 border-t-4 border-l-4 border-agitator-red pointer-events-none" />
            <span className="absolute -top-2 -right-2 w-5 h-5 border-t-4 border-r-4 border-agitator-red pointer-events-none" />
            <span className="absolute -bottom-2 -left-2 w-5 h-5 border-b-4 border-l-4 border-agitator-red pointer-events-none" />
            <span className="absolute -bottom-2 -right-2 w-5 h-5 border-b-4 border-r-4 border-agitator-red pointer-events-none" />

            {/* Industrial Hazard Tape Stripe Accent */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-hazard-stripes-sm" />
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-hazard-stripes-sm" />

            {/* Header Telemetry inside Card */}
            <div className="flex items-center justify-between border-b border-agitator-black/20 pb-3 mb-6 text-[10px] sm:text-xs font-mono text-agitator-charcoal uppercase tracking-widest">
              <span className="flex items-center space-x-1 font-bold">
                <Radio size={12} className="text-agitator-red" />
                <span>INTERCEPT PROTOCOL // HARMONIC DISTORTION</span>
              </span>
              <span className="bg-agitator-yellow px-2 py-0.5 border border-agitator-black font-extrabold text-agitator-black">
                CLICK OR HOVER TO DECIPHER
              </span>
            </div>

            {/* THE DISTORTED TEXT CENTERPIECE */}
            <div className="relative py-4 select-none">
              {/* Cyan Glitch Sliced Underlay */}
              <div
                className="absolute inset-0 flex items-center justify-center font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-agitator-cyan mix-blend-multiply opacity-75 pointer-events-none animate-glitch-slice-2 uppercase"
                aria-hidden="true"
              >
                {displayText}
              </div>

              {/* Red Glitch Sliced Underlay */}
              <div
                className="absolute inset-0 flex items-center justify-center font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-agitator-red mix-blend-multiply opacity-75 pointer-events-none animate-glitch-slice-1 uppercase"
                aria-hidden="true"
              >
                {displayText}
              </div>

              {/* Main Brutal Black High-Contrast Layer */}
              <h1 className="relative font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-agitator-black leading-none uppercase drop-shadow-[4px_4px_0px_#FFE600]">
                {displayText}
              </h1>
            </div>

            {/* Sub-label Barcode & Agitator Stencil */}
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

              {/* Status Indicator */}
              <div className="flex items-center space-x-2 font-bold text-[11px]">
                <span className="px-2 py-0.5 bg-agitator-red text-white">INTERCEPTED</span>
                <span>SOVEREIGN ARCHITECTURE OF URSABASTIN</span>
              </div>
            </div>
          </div>

          {/* Sub-Manifesto Dossier Statement */}
          <div className="max-w-2xl mx-auto mt-6 text-sm sm:text-base text-agitator-charcoal leading-relaxed font-mono">
            <p className="bg-agitator-paper-card p-4 border-2 border-agitator-black shadow-brutal-sm">
              <span className="font-bold text-agitator-red block mb-1">
                {"// AGITATOR BROADCAST NOTICE:"}
              </span>
              The public monolith is being re-engineered into an uncompromising, high-frequency digital fortress. All sovereign systems, House of Sabastin assets, and cognitive frameworks are compiling behind this encrypted signal.
            </p>
          </div>

          {/* ========================================================
              INTERACTIVE FREQUENCY DISPATCH (NOTIFY ME)
          ======================================================== */}
          <div className="w-full max-w-xl mx-auto mt-10">
            <div className="bg-agitator-paper-light border-3 border-agitator-black p-5 shadow-brutal">
              <div className="flex items-center justify-between mb-3 text-xs font-bold uppercase tracking-wider text-agitator-black border-b border-agitator-black pb-2">
                <span className="flex items-center space-x-1.5">
                  <Terminal size={14} className="text-agitator-red" />
                  <span>TRANSMISSION DISPATCH // LOCK FREQUENCY</span>
                </span>
                <span className="text-[10px] text-agitator-charcoal bg-agitator-yellow px-1.5 py-0.5 border border-agitator-black">
                  RELAY 01
                </span>
              </div>

              {formStatus === "locked" ? (
                <div className="p-4 bg-agitator-yellow border-2 border-agitator-black text-center space-y-1">
                  <div className="flex items-center justify-center space-x-2 font-extrabold text-sm uppercase">
                    <Check size={16} className="text-agitator-black" />
                    <span>FREQUENCY LOCKED: CARRIER BUFFER ENROLLED</span>
                  </div>
                  <p className="text-xs text-agitator-charcoal">
                    You will receive the unencrypted launch transmission when systems reach full apex.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleLockFrequency} className="space-y-3">
                  <p className="text-xs text-agitator-charcoal text-left">
                    Input your email or relay address to be notified the exact second the monolith goes live:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      required
                      placeholder="netrunner@domain.com"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      disabled={formStatus === "locking"}
                      className="flex-1 px-3.5 py-2.5 bg-agitator-paper border-2 border-agitator-black text-xs font-mono text-agitator-black placeholder-agitator-charcoal/50 focus:outline-none focus:bg-white focus:border-agitator-red transition-all"
                    />
                    <button
                      type="submit"
                      disabled={formStatus === "locking"}
                      className="px-5 py-2.5 bg-agitator-black hover:bg-agitator-red text-white hover:text-white font-display font-bold text-xs uppercase tracking-wider border-2 border-agitator-black transition-all flex items-center justify-center space-x-2 shadow-brutal-sm"
                    >
                      {formStatus === "locking" ? (
                        <span>SYNCHRONIZING...</span>
                      ) : (
                        <>
                          <span>DISPATCH</span>
                          <Send size={12} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* Terminal Logs Readout */}
              <div className="mt-4 pt-3 border-t border-agitator-black/20 text-left">
                <div className="text-[10px] font-mono text-agitator-charcoal/80 space-y-0.5">
                  {terminalLogs.map((log, idx) => (
                    <div key={idx} className="truncate">
                      <span className="text-agitator-red font-bold">&gt;</span> {log}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================
              TACTICAL COMMS & CHANNELS MATRIX
          ======================================================== */}
          <div className="w-full max-w-2xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* GitHub */}
            <a
              href="https://github.com/ursabastin"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 bg-agitator-paper-light border-2 border-agitator-black hover:bg-agitator-yellow transition-all shadow-brutal-sm flex items-center justify-between text-xs font-bold uppercase group"
            >
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-sm">GH //</span>
                <span>GITHUB</span>
              </div>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* X / Twitter */}
            <a
              href="https://x.com/ursabastin"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 bg-agitator-paper-light border-2 border-agitator-black hover:bg-agitator-yellow transition-all shadow-brutal-sm flex items-center justify-between text-xs font-bold uppercase group"
            >
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-sm">X //</span>
                <span>TWITTER</span>
              </div>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Direct Dispatch Copy */}
            <button
              onClick={() => handleCopy("contact@ursabastin.me", "email")}
              className="p-3.5 bg-agitator-paper-light border-2 border-agitator-black hover:bg-agitator-red hover:text-white transition-all shadow-brutal-sm flex items-center justify-between text-xs font-bold uppercase text-left group"
            >
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-sm">EM //</span>
                <span>{copiedKey === "email" ? "COPIED RELAY!" : "CONTACT"}</span>
              </div>
              {copiedKey === "email" ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
        </div>
      </main>

      {/* ========================================================
          BOTTOM AGITATOR FOOTER & TELEMETRY STRIP
      ======================================================== */}
      <footer className="relative z-20 w-full border-t-2 border-agitator-black bg-agitator-paper-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-3 text-agitator-charcoal font-semibold">
            <span className="font-bold text-agitator-black">URSABASTIN</span>
            <span>{"//"}</span>
            <span className="text-[11px]">ALL SYSTEMS COHERENT © 2026</span>
          </div>

          <div className="flex items-center space-x-4 text-[11px] text-agitator-charcoal">
            <span className="flex items-center space-x-1">
              <Sparkles size={11} className="text-agitator-red" />
              <span>THEME: AGITATOR OFF-WHITE SPEC</span>
            </span>
            <span>{"|"}</span>
            <span className="font-bold text-agitator-black">DEV BUFFER: BRANCH/DEVELOPMENT</span>
          </div>
        </div>

        {/* Bottom Red & Black Hazard Trim */}
        <div className="h-2 w-full bg-hazard-stripes-red border-t border-agitator-black" />
      </footer>
    </div>
  );
}
