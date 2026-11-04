"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Volume2, VolumeX, Copy, Check, ArrowUpRight, Mail } from "lucide-react";
import DesktopSideline3D from "@/components/DesktopSideline3D";

const NAV_ITEMS = [
  { index: "00", label: "OVERVIEW", href: "/" },
  { index: "01", label: "PRODUCTS", href: "/systems" },
];

const TAGGED_RECIPIENT = "ursabastin+site@gmail.com";
const DISPLAY_EMAIL = "ursabastin@gmail.com";
const EMAIL_SUBJECT = "[URSABASTIN.ME // SIGNAL] — Direct Inquiry";
const EMAIL_BODY = [
  "// ORIGIN: ursabastin.me",
  "// FILTER TAG: #URSABASTIN-WEB",
  "----------------------------------------",
  "",
  "Message:",
  "",
  "",
  "----------------------------------------",
  "Name / Handle: ",
  "Topic (Product / Collaboration / General): ",
].join("\n");

interface DossierShellProps {
  children: React.ReactNode;
}

export default function DossierShell({ children }: DossierShellProps) {
  const pathname = usePathname();
  const [istTime, setIstTime] = useState<string>("--:--:--");
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ursabastin-sfx");
      if (saved !== null) {
        setAudioEnabled(saved === "true");
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(now);
        setIstTime(formatted);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const getAudioContext = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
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

  const playTick = useCallback(
    (freq = 320, gainLevel = 0.04) => {
      if (!audioEnabled) return;
      const ctx = getAudioContext();
      if (!ctx) return;

      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.45, now + 0.025);

        gain.gain.setValueAtTime(gainLevel, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.025);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.028);
      } catch {
        // Ignore audio context restrictions
      }
    },
    [audioEnabled, getAudioContext]
  );

  const toggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    try {
      window.localStorage.setItem("ursabastin-sfx", String(next));
    } catch {
      // Ignore storage errors
    }
    if (next) {
      playTick(520, 0.06);
    }
  };

  // Smart Direct Email Launcher:
  // - On Mobile (Android/iOS): Triggers native mailto: (opens Gmail/Mail app with pre-filled tag & template)
  // - On Desktop: Opens Gmail Web Compose directly in a new tab with pre-filled tag & template
  const handleDirectEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    playTick(460, 0.05);

    const encodedTo = encodeURIComponent(TAGGED_RECIPIENT);
    const encodedSubject = encodeURIComponent(EMAIL_SUBJECT);
    const encodedBody = encodeURIComponent(EMAIL_BODY);

    const isMobile =
      typeof navigator !== "undefined" &&
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

    if (isMobile) {
      window.location.href = `mailto:${TAGGED_RECIPIENT}?subject=${encodedSubject}&body=${encodedBody}`;
    } else {
      const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSubject}&body=${encodedBody}`;
      window.open(gmailWebUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopyEmail = () => {
    playTick(480, 0.05);
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(DISPLAY_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <div className="relative min-h-screen w-full bg-noir-bg text-noir-bone font-mono flex flex-col justify-between selection:bg-noir-bone selection:text-noir-bg">
      {/* Subtle Light Paper Grid & Texture */}
      <div className="fixed inset-0 bg-noir-grid pointer-events-none z-0" />
      <div className="fixed inset-0 noir-grain pointer-events-none z-0" />

      {/* Desktop-Only 3D Sideline Geometric Projections (Hidden on Phone/Mobile) */}
      <DesktopSideline3D />

      {/* Main Frame */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-5 sm:px-6 pt-8 sm:pt-12 pb-16 flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="pb-6 border-b border-noir-border">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              onClick={() => playTick(380, 0.04)}
              className="group inline-flex items-center space-x-3 focus:outline-none"
            >
              <div className="relative w-8 h-8 rounded-sm overflow-hidden border border-noir-border group-hover:border-noir-bone transition-colors bg-noir-surface">
                <Image
                  src="/ursabastin-pfp.png"
                  alt="Ursabastin Logo"
                  width={32}
                  height={32}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-bold text-sm leading-none tracking-widest text-noir-bone group-hover:text-noir-ochre transition-colors">
                    URSABASTIN
                  </span>
                  <span className="font-mono text-[10px] leading-none tracking-wider text-noir-ash font-normal">
                    also sabios
                  </span>
                </div>
                <span className="text-[10px] text-noir-dim tracking-wider mt-1">
                  HUMAN DIRECTION × AI EXECUTION
                </span>
              </div>
            </Link>

            {/* Telemetry & Audio */}
            <div className="flex items-center space-x-3 text-[11px] text-noir-ash">
              <div className="hidden sm:flex items-center space-x-2 px-2.5 py-1 bg-noir-surface border border-noir-border">
                <span className="w-1.5 h-1.5 rounded-full bg-noir-ochre" />
                <span className="tracking-wider">IST</span>
                <span className="text-noir-dim">•</span>
                <span className="tabular-nums text-noir-bone">{istTime}</span>
              </div>

              <button
                onClick={toggleAudio}
                title={audioEnabled ? "Mute Tactile Ticks" : "Enable Tactile Ticks"}
                className={`px-2 py-1 border text-[10px] tracking-wider flex items-center space-x-1 transition-colors ${
                  audioEnabled
                    ? "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone hover:text-noir-bone"
                    : "bg-noir-bg border-noir-border/60 text-noir-dim hover:text-noir-ash"
                }`}
              >
                {audioEnabled ? <Volume2 size={11} /> : <VolumeX size={11} />}
                <span>{audioEnabled ? "SFX" : "MUTE"}</span>
              </button>
            </div>
          </div>

          {/* Navigation Index */}
          <nav
            aria-label="Primary Navigation"
            className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px]"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => playTick(280, 0.02)}
                  onClick={() => playTick(420, 0.05)}
                  className={`inline-flex items-center space-x-1.5 py-0.5 transition-colors ${
                    active
                      ? "text-noir-bone font-bold border-b-2 border-noir-bone"
                      : "text-noir-ash hover:text-noir-bone"
                  }`}
                >
                  <span className="text-[10px] text-noir-dim">{item.index}</span>
                  <span className="tracking-wider">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </header>

        {/* Page Content */}
        <main className="py-10 flex-1">{children}</main>

        {/* Footer (No visible policies link — policies are accessible by direct URL only) */}
        <footer className="pt-6 border-t border-noir-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-noir-ash">
          <div className="flex flex-wrap items-center gap-3">
            {/* Direct Tagged Email Launcher (Opens Gmail Web on Desktop / Mail App on Mobile) */}
            <a
              href={`mailto:${TAGGED_RECIPIENT}?subject=${encodeURIComponent(
                EMAIL_SUBJECT
              )}&body=${encodeURIComponent(EMAIL_BODY)}`}
              onClick={handleDirectEmail}
              title="Open pre-tagged email in Gmail (Desktop) or Mail app (Mobile)"
              className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-noir-bone text-noir-bg font-bold tracking-wider hover:bg-noir-ochre transition-colors"
            >
              <Mail size={12} />
              <span>DIRECT EMAIL</span>
              <ArrowUpRight size={11} />
            </a>

            {/* Quick Copy Button */}
            <button
              onClick={handleCopyEmail}
              title="Copy email address"
              className="inline-flex items-center space-x-1 px-2 py-1 bg-noir-surface border border-noir-border text-noir-ash hover:text-noir-bone hover:border-noir-bone transition-colors"
            >
              {copiedEmail ? (
                <Check size={11} className="text-noir-ochre" />
              ) : (
                <Copy size={11} />
              )}
              <span>{copiedEmail ? "COPIED" : DISPLAY_EMAIL}</span>
            </button>

            <span className="text-noir-dim">/</span>

            <a
              href="https://github.com/ursabastin"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTick(400, 0.04)}
              className="inline-flex items-center space-x-1 hover:text-noir-bone transition-colors"
            >
              <span>GITHUB</span>
              <ArrowUpRight size={11} />
            </a>
          </div>

          <div className="flex items-center space-x-2 text-[10px] text-noir-dim tracking-wider">
            <Image
              src="/ursabastin-pfp.png"
              alt="URSABASTIN Logo"
              width={16}
              height={16}
              className="rounded-sm border border-noir-border"
            />
            <span className="inline-flex items-baseline gap-1.5">
              <span className="text-noir-bone font-semibold">URSABASTIN</span>
              <span className="text-[9px] text-noir-dim">also sabios</span>
              <span>{"//"} © {new Date().getFullYear()}</span>
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
