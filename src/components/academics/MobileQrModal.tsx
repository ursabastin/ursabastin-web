"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, QrCode, Smartphone, X } from "lucide-react";

const FALLBACK_URL = "https://ursabastin.me/academics/unit-1-electronics";

export default function MobileQrModal() {
  const [open, setOpen] = useState<boolean>(false);
  const [pageUrl, setPageUrl] = useState<string>(FALLBACK_URL);
  const [copied, setCopied] = useState<boolean>(false);
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.href);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&bgcolor=F4F1E8&color=181816&margin=8&data=${encodeURIComponent(
    pageUrl
  )}`;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      {/* Inline Header Trigger */}
      <button
        type="button"
        onClick={() => {
          setImgFailed(false);
          setOpen(true);
        }}
        className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-noir-surface border border-noir-border hover:border-noir-bone text-[10px] sm:text-[11px] font-mono font-bold text-noir-bone transition-colors shrink-0"
      >
        <Smartphone size={13} className="text-noir-ochre shrink-0" />
        <span>Study on Mobile (QR)</span>
      </button>

      {/* Subtle Floating Desktop Study Widget */}
      <button
        type="button"
        onClick={() => {
          setImgFailed(false);
          setOpen(true);
        }}
        className="fixed bottom-5 right-5 z-40 hidden sm:inline-flex items-center space-x-2 px-3.5 py-2 bg-noir-bone text-noir-bg border border-noir-bone shadow-lg hover:bg-noir-ochre transition-colors text-[11px] font-mono font-bold"
        title="Open Mobile QR Code"
      >
        <QrCode size={14} />
        <span>Study on Mobile (QR)</span>
      </button>

      {/* QR Code Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-noir-bone/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Study on Mobile QR Code"
        >
          <div
            className="bg-noir-surface border-2 border-noir-bone max-w-sm w-full p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-noir-border pb-3">
              <div className="inline-flex items-center space-x-2">
                <QrCode size={15} className="text-noir-ochre" />
                <span className="font-display text-sm font-bold text-noir-bone">
                  Mobile Study Sync
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 text-noir-ash hover:text-noir-bone border border-noir-border bg-noir-bg"
                aria-label="Close QR Modal"
              >
                <X size={14} />
              </button>
            </div>

            <div className="flex flex-col items-center space-y-3">
              <div className="p-3 bg-noir-surface border-2 border-noir-bone">
                {!imgFailed ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={qrSrc}
                    alt="QR Code to open Unit 1 Electronics Lab on mobile"
                    width={216}
                    height={216}
                    onError={() => setImgFailed(true)}
                    className="w-[216px] h-[216px] block"
                  />
                ) : (
                  <div className="w-[216px] h-[216px] flex flex-col items-center justify-center p-4 text-center bg-noir-bg border border-noir-border text-xs font-mono text-noir-ash space-y-2">
                    <QrCode size={28} className="text-noir-ochre" />
                    <span>
                      QR generator unreachable offline. Copy the URL below to open on mobile.
                    </span>
                  </div>
                )}
              </div>

              <p className="text-xs text-center text-noir-ash leading-relaxed">
                Scan with your smartphone to pull up this interactive simulator during college lectures or abhyasika study blocks.
              </p>
            </div>

            {/* Copyable URL Readout */}
            <div className="flex items-center gap-2 p-2 bg-noir-bg border border-noir-border">
              <span className="text-[10px] font-mono text-noir-bone truncate flex-1">
                {pageUrl}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center space-x-1 px-2 py-1 bg-noir-bone text-noir-bg text-[10px] font-mono font-bold hover:bg-noir-ochre transition-colors shrink-0"
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                <span>{copied ? "COPIED" : "COPY"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
