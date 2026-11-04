"use client";

import React, { useEffect, useState } from "react";

const CIPHER_POOL = ["▓", "▒", "░", "█", "◆", "◊", "Δ", "⌁", "§", "¤", "✕"];

interface CipherTitleProps {
  /** Pattern where '*' is replaced by live animated cipher blocks and other chars stay fixed */
  pattern: string;
  className?: string;
}

export default function CipherTitle({
  pattern = "L***S O* G***",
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

  return (
    <span
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      title="Project name encrypted prior to formal IP ownership"
      className={`inline-flex items-center flex-wrap gap-0.5 cursor-crosshair select-none ${className}`}
    >
      {pattern.split("").map((ch, idx) => {
        if (ch === " ") {
          return <span key={idx} className="inline-block w-2.5 sm:w-3.5" />;
        }
        if (ch === "*") {
          return (
            <span
              key={idx}
              className="inline-flex items-center justify-center w-[1.15em] h-[1.25em] bg-noir-bone text-noir-bg font-mono text-[0.75em] font-bold leading-none mx-[1px] shadow-[2px_2px_0px_#9A6B10] transition-transform duration-150 hover:-translate-y-0.5"
            >
              {glyphs[idx]}
            </span>
          );
        }
        return (
          <span key={idx} className="font-display font-bold text-noir-bone">
            {ch}
          </span>
        );
      })}
    </span>
  );
}
