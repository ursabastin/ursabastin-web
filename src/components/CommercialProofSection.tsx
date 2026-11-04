"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  TrendingUp,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import {
  SNEASER_EXECUTION_SUMMARY,
  PROOF_IMAGES,
  ProofImageItem,
} from "@/data/proof";

export default function CommercialProofSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showAllPillars, setShowAllPillars] = useState<boolean>(true);

  const selectedItem: ProofImageItem | null =
    selectedIndex !== null ? PROOF_IMAGES[selectedIndex] : null;

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + PROOF_IMAGES.length) % PROOF_IMAGES.length
    );
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % PROOF_IMAGES.length);
  };

  return (
    <section id="past-execution-proof" className="space-y-4 scroll-mt-16">
      {/* Section Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-noir-ochre tracking-widest uppercase">
          {"//"} PAST DEED &amp; PROOF ARCHIVE (6 VERIFIED SCREENSHOTS)
        </span>
        <span className="inline-flex items-center space-x-1.5 text-[10px] px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-bold tracking-widest uppercase">
          <ShieldCheck size={11} />
          <span>{SNEASER_EXECUTION_SUMMARY.status}</span>
        </span>
      </div>

      {/* Main Dossier Container */}
      <div className="border-2 border-noir-bone bg-noir-surface p-5 sm:p-7 space-y-6">
        {/* Top Title & Core Headline */}
        <div className="space-y-2 border-b border-noir-border pb-4">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            {SNEASER_EXECUTION_SUMMARY.code}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-noir-bone tracking-tight">
              {SNEASER_EXECUTION_SUMMARY.title}
            </h2>
            <span className="inline-flex items-center space-x-1 text-[10px] px-2.5 py-1 bg-noir-bone text-noir-bg font-bold tracking-widest uppercase">
              <TrendingUp size={11} />
              <span>₹5L REAL REVENUE • ₹2L ACTUAL PROFIT</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-noir-bone/90 leading-relaxed pt-1">
            {SNEASER_EXECUTION_SUMMARY.headline}
          </p>
        </div>

        {/* 6-Card Key Numbers Ledger */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {SNEASER_EXECUTION_SUMMARY.keyNumbers.map((item, idx) => (
            <div
              key={item.label}
              className={`p-3 border ${
                idx < 2
                  ? "bg-noir-ochre-muted/60 border-noir-ochre"
                  : "bg-noir-bg border-noir-border"
              }`}
            >
              <div className="text-[9px] font-bold text-noir-dim tracking-widest uppercase">
                {item.label}
              </div>
              <div className="text-sm sm:text-base font-bold text-noir-bone mt-0.5">
                {item.value}
              </div>
              <div className="text-[10px] text-noir-ash mt-0.5">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Full Story & Why It Was Closed in 30 Days */}
        <div className="space-y-3 text-xs text-noir-ash leading-relaxed">
          {SNEASER_EXECUTION_SUMMARY.storyParagraphs.map((para, idx) => (
            <p
              key={idx}
              className={
                idx === 2
                  ? "p-3.5 bg-noir-bg border-l-2 border-noir-ochre text-noir-bone font-medium"
                  : ""
              }
            >
              {para}
            </p>
          ))}
        </div>

        {/* 4-Part How I Did It Breakdown */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
              WHAT I ACTUALLY DID (@JORDANBOWN + INDIAN YOUTUBERS + IG TREND)
            </span>
            <button
              type="button"
              onClick={() => setShowAllPillars((prev) => !prev)}
              className="text-[10px] font-bold text-noir-ochre hover:underline tracking-wider uppercase"
            >
              {showAllPillars ? "COLLAPSE STEPS" : "EXPAND STEPS"}
            </button>
          </div>

          {showAllPillars && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SNEASER_EXECUTION_SUMMARY.executionPillars.map((pillar) => (
                <div
                  key={pillar.step}
                  className="p-3.5 bg-noir-bg border border-noir-border space-y-1"
                >
                  <div className="text-[9px] font-bold text-noir-ochre tracking-widest uppercase">
                    {pillar.step}
                  </div>
                  <div className="text-xs font-bold text-noir-bone">
                    {pillar.heading}
                  </div>
                  <p className="text-[11px] text-noir-ash leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Curated High-Weight Proof Gallery */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[10px] font-bold text-noir-bone tracking-widest uppercase">
              SCREENSHOT ARCHIVE (CLICK ANY IMAGE TO ENLARGE)
            </div>
            <div className="text-[10px] text-noir-dim">
              Showing 6 curated high-weight proofs
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROOF_IMAGES.map((proof, index) => (
              <div
                key={proof.id}
                onClick={() => setSelectedIndex(index)}
                className="group cursor-pointer border border-noir-border bg-noir-bg hover:border-noir-bone transition-all flex flex-col justify-between overflow-hidden"
              >
                {/* Top Card Header */}
                <div className="p-3 border-b border-noir-border flex items-center justify-between gap-2 bg-noir-surface/70">
                  <div className="truncate">
                    <div className="text-[9px] font-bold text-noir-ochre tracking-widest uppercase">
                      {proof.code}
                    </div>
                    <div className="text-xs font-bold text-noir-bone truncate mt-0.5">
                      {proof.title}
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center space-x-1 px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-[10px] font-bold text-noir-ochre">
                    <span>{proof.primaryMetric}</span>
                  </span>
                </div>

                {/* Image Preview Container */}
                <div className="relative bg-noir-card/50 p-3 flex items-center justify-center min-h-[240px] max-h-[320px] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={proof.imageUrl}
                    alt={proof.title}
                    className="max-h-[290px] w-auto object-contain border border-noir-border shadow-sm group-hover:scale-[1.02] transition-transform duration-200"
                    loading="lazy"
                  />
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-noir-bone/90 text-noir-bg text-[9px] font-bold tracking-widest uppercase inline-flex items-center space-x-1 opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={10} />
                    <span>INSPECT</span>
                  </div>
                </div>

                {/* Card Footer Caption */}
                <div className="p-3 border-t border-noir-border space-y-1.5 bg-noir-bg">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-noir-bone">
                    <span>{proof.secondaryMetric}</span>
                    <span className="text-noir-dim">{proof.dateLabel}</span>
                  </div>
                  <p className="text-[11px] text-noir-ash leading-relaxed">
                    {proof.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reality & Compliance Footnote */}
        <div className="p-3 bg-noir-bg border border-noir-border flex items-start space-x-2.5 text-[11px] text-noir-ash">
          <CheckCircle2
            size={14}
            className="text-noir-ochre shrink-0 mt-0.5"
          />
          <div>
            <span className="font-bold text-noir-bone">
              Full Honesty Note:{" "}
            </span>
            I did not invent a custom methodology for this store—I followed{" "}
            <strong className="text-noir-bone">@JordanBown</strong> on YouTube,
            Indian dropshipping YouTubers, and what was trending on Instagram.
            While the dashboard spiked to ₹21.9 Lakh in gross orders placed,
            the real fulfilled revenue before I closed the store (out of fear
            for my mom&apos;s bank accounts) was{" "}
            <strong className="text-noir-bone">₹5 Lakh</strong>, and the actual
            net profit was{" "}
            <strong className="text-noir-bone">
              ₹2,15,016 (~₹2 Lakh)
            </strong>
            .
          </div>
        </div>
      </div>

      {/* Full-Screen Lightbox Modal for Inspecting Any Proof */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-noir-bone/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="bg-noir-surface border-2 border-noir-bone max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-3.5 sm:p-4 border-b border-noir-border flex items-center justify-between gap-3 bg-noir-bg">
              <div>
                <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                  {selectedItem.code} • {selectedItem.dateLabel}
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-noir-bone mt-0.5">
                  {selectedItem.title}
                </h3>
              </div>

              <div className="flex items-center space-x-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="p-1.5 bg-noir-surface border border-noir-border text-noir-bone hover:border-noir-bone transition-colors"
                  title="Previous Proof"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="p-1.5 bg-noir-surface border border-noir-border text-noir-bone hover:border-noir-bone transition-colors"
                  title="Next Proof"
                >
                  <ChevronRight size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="p-1.5 bg-noir-bone text-noir-bg hover:bg-noir-ochre transition-colors"
                  title="Close"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Modal Image Body */}
            <div className="flex-1 overflow-y-auto p-4 bg-noir-card/40 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                className="max-h-[62vh] w-auto object-contain border border-noir-border shadow-md"
              />
            </div>

            {/* Modal Footer Details */}
            <div className="p-4 border-t border-noir-border bg-noir-bg space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-noir-bone">
                  {selectedItem.subtitle}
                </span>
                <span className="px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-bold text-[10px] tracking-wider">
                  {selectedItem.primaryMetric} • {selectedItem.secondaryMetric}
                </span>
              </div>
              <p className="text-xs text-noir-ash leading-relaxed">
                {selectedItem.caption}
              </p>
              <div className="flex items-center space-x-1.5 text-[11px] text-noir-dim pt-0.5">
                <AlertCircle size={12} className="text-noir-ochre shrink-0" />
                <span>{selectedItem.technicalNote}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
