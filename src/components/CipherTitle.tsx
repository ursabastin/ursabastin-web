"use client";

import React, { useEffect, useState } from "react";

const CIPHER_POOL = ["▓", "▒", "░", "█", "◆", "◊", "Δ", "⌁", "§", "¤", "✕"];

interface CipherTitleProps {
  /** Pattern where '*' is replaced by live animated cipher blocks on desktop and normal masked text on mobile */
  pattern: string;
  className?: string;
}

export default function CipherTitle({
  pattern = "E******E E****E",
  className = "",
}: CipherTitleProps) {
  const [glyphs, setGlyphs] = useState<string[]>(() =>
    pattern.split("").map((ch, idx) =>
      ch === "*" ? CIPHER_POOL[idx % CIPHER_POOL.length] : ch
    )
  );
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const intervalMs = isHovered ? 75 : 420;
    const timer = setInterval(() => {
      setGlyphs(
        pattern.split("").map((ch) => {
          if (ch !== "*") return ch;
          return CIPHER_POOL[Math.floor(Math.random() * CIPHER_POOL.length)];
        })
      );
    }, intervalMs);

    return () => clearInterval(timer);
  }, [pattern, isHovered]);

  // Group characters by word so words never break in the middle on any screen size
  const words = pattern.split(" ");
  let charCursor = 0;

  return (
    <>
      {/* Mobile (< 640px): Clean normal masked title so mobile headers never deform */}
      <span
        className={`sm:hidden font-display font-bold text-noir-bone tracking-wider ${className}`}
      >
        {pattern}
      </span>

      {/* Desktop (>= 640px): Interactive animated cipher blocks grouped by word */}
      <span
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        title="Project name encrypted prior to formal IP ownership"
        className={`hidden sm:inline-flex items-center flex-wrap gap-x-3 gap-y-1.5 cursor-crosshair select-none ${className}`}
      >
        {words.map((word, wIdx) => {
          const wordStartIndex = charCursor;
          charCursor += word.length + 1; // +1 for the space
          return (
            <span
              key={wIdx}
              className="inline-flex items-center whitespace-nowrap gap-0.5"
            >
              {word.split("").map((ch, cIdx) => {
                const globalIdx = wordStartIndex + cIdx;
                if (ch === "*") {
                  return (
                    <span
                      key={cIdx}
                      className="inline-flex items-center justify-center w-[1.1em] h-[1.2em] bg-noir-bone text-noir-bg font-mono text-[0.72em] font-bold leading-none mx-[1px] shadow-[2px_2px_0px_#9A6B10] transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      {glyphs[globalIdx]}
                    </span>
                  );
                }
                return (
                  <span
                    key={cIdx}
                    className="font-display font-bold text-noir-bone"
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </>
  );
}
