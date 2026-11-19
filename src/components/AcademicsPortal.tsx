"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Cpu,
  GraduationCap,
  Lock,
} from "lucide-react";
import { ACADEMIC_META, ACADEMIC_YEARS, AcademicSubject } from "@/data/academics";

export default function AcademicsPortal() {
  const [selectedYearId] = useState<string>("fy");
  const [selectedSemesterId] = useState<string>("sem-1");
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#elc-113-th") {
        setSelectedSubjectId("elc-113-th");
      } else if (!window.location.hash) {
        setSelectedSubjectId(null);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const activeYear =
    ACADEMIC_YEARS.find((y) => y.id === selectedYearId) ?? ACADEMIC_YEARS[0];
  const activeSemester =
    activeYear.semesters.find((s) => s.id === selectedSemesterId) ??
    activeYear.semesters[0];

  const selectedSubject: AcademicSubject | undefined =
    activeSemester.subjects.find((sub) => sub.id === selectedSubjectId);

  const openSubject = (subject: AcademicSubject) => {
    if (subject.status !== "active") return;
    setSelectedSubjectId(subject.id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${subject.id}`);
    }
  };

  const closeSubject = () => {
    setSelectedSubjectId(null);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  const breadcrumbPath = selectedSubject
    ? `ACADEMICS / ${activeYear.code} / ${activeSemester.code} / ${selectedSubject.code}`
    : `ACADEMICS / ${activeYear.code} / ${activeSemester.code}`;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Top Header */}
      <section className="space-y-3.5">
        <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
            {"//"} 02 — {ACADEMIC_META.tag}
          </span>
          <Link
            href="/"
            className="inline-flex items-center space-x-1 text-[10px] sm:text-[11px] text-noir-ash hover:text-noir-bone transition-colors shrink-0"
          >
            <ArrowLeft size={12} />
            <span>BACK TO OVERVIEW</span>
          </Link>
        </div>

        <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
          <GraduationCap size={12} className="shrink-0" />
          <span>{ACADEMIC_META.curriculum} • SYSTEMS VAULT</span>
        </div>

        <div className="space-y-1">
          <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone tracking-tight leading-snug">
            Curriculum Engine &amp; Systems Vault
          </h1>
          <div className="text-[11px] sm:text-xs font-mono font-semibold text-noir-ochre tracking-wider uppercase">
            {ACADEMIC_META.title}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
          {ACADEMIC_META.description}
        </p>

        {/* Monospace Breadcrumb Path */}
        <div className="px-3 py-2 bg-noir-surface border border-noir-border flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono">
          <span className="text-noir-bone font-semibold tracking-wider">
            {breadcrumbPath}
          </span>
          <span className="text-noir-dim uppercase">
            {selectedSubject ? "UNITS VIEW" : "SUBJECT MATRIX"}
          </span>
        </div>
      </section>

      {/* Level 1: Year Hierarchy (FY / SY / TY) */}
      <section className="space-y-2.5">
        <div className="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
          01 // ACADEMIC YEAR
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {ACADEMIC_YEARS.map((yr) => {
            const isActive = yr.status === "active";
            const isSelected = yr.id === activeYear.id;

            if (!isActive) {
              return (
                <div
                  key={yr.id}
                  title={yr.lockLabel ?? "Unlocks Next"}
                  className="relative group opacity-50 cursor-not-allowed"
                >
                  <div className="pointer-events-none select-none p-3 sm:p-4 bg-noir-surface border border-noir-border space-y-1.5 h-full">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display text-sm sm:text-base font-bold text-noir-bone">
                        {yr.code}
                      </span>
                      <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 backdrop-blur-sm bg-noir-surface/80 border border-noir-border text-[8px] sm:text-[9px] text-noir-dim font-bold uppercase">
                        <Lock size={9} className="shrink-0" />
                        <span className="hidden sm:inline">LOCKED</span>
                      </span>
                    </div>
                    <div className="text-[10px] sm:text-xs text-noir-ash truncate">
                      {yr.label}
                    </div>
                  </div>
                  <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-noir-bone text-noir-bg text-[9px] font-mono whitespace-nowrap z-20">
                    {yr.lockLabel ?? "Unlocks Next"}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={yr.id}
                className={`p-3 sm:p-4 border-2 transition-colors space-y-1.5 ${
                  isSelected
                    ? "bg-noir-surface border-noir-bone"
                    : "bg-noir-bg border-noir-border"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-display text-sm sm:text-base font-bold text-noir-bone">
                    {yr.code}
                  </span>
                  <span className="px-1.5 py-0.5 bg-noir-ochre-muted border border-noir-border text-[8px] sm:text-[9px] text-noir-ochre font-bold tracking-wider uppercase">
                    ACTIVE
                  </span>
                </div>
                <div className="text-[10px] sm:text-xs text-noir-ash truncate">
                  {yr.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Level 2: Semester Tabs (Under FY) */}
      <section className="space-y-2.5">
        <div className="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
          02 // SEMESTER ({activeYear.label.toUpperCase()})
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
          {activeYear.semesters.map((sem) => {
            const isActive = sem.status === "active";

            if (!isActive) {
              return (
                <div
                  key={sem.id}
                  title={sem.lockLabel ?? "Unlocks Next"}
                  className="relative group opacity-50 cursor-not-allowed"
                >
                  <div className="pointer-events-none select-none p-3.5 sm:p-4 bg-noir-surface border border-noir-border flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-noir-bone">
                        {sem.label}
                      </div>
                      <div className="text-[10px] text-noir-dim mt-0.5">
                        Upcoming Term • {sem.lockLabel ?? "Unlocks Next"}
                      </div>
                    </div>
                    <span className="inline-flex items-center space-x-1 px-2 py-0.5 backdrop-blur-sm bg-noir-surface/80 border border-noir-border text-[9px] text-noir-dim font-bold uppercase shrink-0">
                      <Lock size={10} />
                      <span>LOCKED</span>
                    </span>
                  </div>
                  <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-noir-bone text-noir-bg text-[9px] font-mono whitespace-nowrap z-20">
                    {sem.lockLabel ?? "Unlocks Next"}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={sem.id}
                className="p-3.5 sm:p-4 bg-noir-surface border-2 border-noir-bone flex items-center justify-between gap-2"
              >
                <div>
                  <div className="text-xs sm:text-sm font-bold text-noir-bone">
                    {sem.label}
                  </div>
                  <div className="text-[10px] text-noir-ash mt-0.5">
                    {sem.subjects.length} SUBJECTS •{" "}
                    {sem.subjects.reduce((acc, s) => acc + s.credits, 0)} CREDITS
                  </div>
                </div>
                <span className="px-2 py-0.5 bg-noir-bone text-noir-bg text-[9px] font-bold tracking-wider uppercase shrink-0">
                  ACTIVE
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Level 3 / 4: Subject Matrix OR Units View */}
      {!selectedSubject ? (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
              03 // {activeYear.code} {activeSemester.code} SUBJECT MATRIX (NEP 2024)
            </span>
            <span className="text-[10px] text-noir-dim uppercase">
              SELECT AN ACTIVE SUBJECT
            </span>
          </div>

          <div className="space-y-3">
            {activeSemester.subjects.map((subject) => {
              const isActive = subject.status === "active";

              if (isActive) {
                return (
                  <button
                    key={subject.id}
                    type="button"
                    onClick={() => openSubject(subject)}
                    className="w-full text-left border-2 border-noir-bone bg-noir-surface hover:bg-noir-card/50 transition-colors p-4 sm:p-6 space-y-3 group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 bg-noir-bone text-noir-bg text-[9px] sm:text-[10px] font-bold tracking-wider uppercase">
                          <Cpu size={11} className="shrink-0" />
                          <span>{subject.code}</span>
                        </span>
                        <span className="px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider uppercase">
                          ACTIVE • {subject.credits} CREDITS
                        </span>
                      </div>

                      <span className="inline-flex items-center space-x-1 text-[10px] sm:text-[11px] font-bold text-noir-bone group-hover:text-noir-ochre transition-colors">
                        <span>OPEN UNITS VIEW</span>
                        <ChevronRight size={14} />
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h2 className="font-display text-base sm:text-xl font-bold text-noir-bone">
                        {subject.title}
                      </h2>
                      {subject.department && (
                        <div className="text-[11px] font-mono text-noir-ochre font-semibold">
                          {subject.department}
                        </div>
                      )}
                      <p className="text-xs text-noir-ash leading-relaxed">
                        {subject.summary}
                      </p>
                    </div>

                    {subject.units && (
                      <div className="pt-1 flex flex-wrap items-center gap-2 text-[10px] font-mono text-noir-dim">
                        <span>{subject.units.length} MODULES INDEXED</span>
                        <span>•</span>
                        <span className="text-noir-ochre font-semibold">
                          ELC-113 UNIT 1.1: 100% COMPLETE
                        </span>
                      </div>
                    )}
                  </button>
                );
              }

              return (
                <div
                  key={subject.id}
                  title="Subject modules unlock next"
                  className="relative group opacity-55 cursor-not-allowed"
                >
                  <div className="pointer-events-none select-none border border-noir-border bg-noir-surface p-4 sm:p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 bg-noir-bg border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ash tracking-wider uppercase">
                          {subject.code}
                        </span>
                        <span className="text-[9px] sm:text-[10px] font-semibold text-noir-dim tracking-wider uppercase">
                          {subject.credits} CREDITS
                        </span>
                      </div>
                      <span className="inline-flex items-center space-x-1 px-2 py-0.5 backdrop-blur-sm bg-noir-bg/80 border border-noir-border text-[9px] text-noir-dim font-bold tracking-wider uppercase">
                        <BookOpen size={10} />
                        <span>PREVIEW</span>
                      </span>
                    </div>

                    <h3 className="font-display text-sm sm:text-base font-bold text-noir-bone">
                      {subject.title}
                    </h3>
                    <p className="text-xs text-noir-ash leading-relaxed">
                      {subject.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        /* Level 4: Subject Units View (ELC-113-TH) */
        <section id={selectedSubject.id} className="space-y-4 scroll-mt-16">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={closeSubject}
              className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-noir-surface border border-noir-border text-[10px] sm:text-[11px] font-bold text-noir-bone hover:border-noir-bone transition-colors"
            >
              <ArrowLeft size={12} />
              <span>BACK TO SEM 1 SUBJECTS</span>
            </button>

            <span className="text-[10px] text-noir-ochre font-bold tracking-wider uppercase">
              {selectedSubject.code} • {selectedSubject.credits} CREDITS •{" "}
              {selectedSubject.units?.length ?? 0} MODULES
            </span>
          </div>

          <div className="p-4 sm:p-5 bg-noir-surface border border-noir-border space-y-1.5">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              SUBJECT SYLLABUS MODULES
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              {selectedSubject.code}: {selectedSubject.title}
            </h2>
            {selectedSubject.department && (
              <div className="text-xs font-mono text-noir-ochre font-semibold">
                {selectedSubject.department}
              </div>
            )}
            <p className="text-xs text-noir-ash leading-relaxed">
              {selectedSubject.summary}
            </p>
          </div>

          <div className="space-y-3">
            {selectedSubject.units?.map((unit) => {
              if (unit.status === "active" && unit.href) {
                return (
                  <Link
                    key={unit.id}
                    href={unit.href}
                    className="block border-2 border-noir-bone bg-noir-surface hover:bg-noir-card/50 transition-colors p-4 sm:p-6 space-y-4 group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 bg-noir-bone text-noir-bg text-[9px] sm:text-[10px] font-bold tracking-wider uppercase">
                          {unit.code}
                        </span>
                        <span className="px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider uppercase">
                          ACTIVE • 100% COMPLETE
                        </span>
                      </div>

                      <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-noir-bone text-noir-bg text-[10px] sm:text-[11px] font-bold tracking-wider group-hover:bg-noir-ochre transition-colors w-fit">
                        <span>OPEN INTERACTIVE DASHBOARD</span>
                        <ArrowRight size={12} />
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-base sm:text-xl font-bold text-noir-bone">
                        {unit.title}
                      </h3>
                      <p className="text-xs text-noir-ash leading-relaxed">
                        {unit.description}
                      </p>
                    </div>

                    {unit.blocks && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {unit.blocks.map((block) => (
                          <div
                            key={block}
                            className="px-2.5 py-2 bg-noir-bg border border-noir-border text-[10px] sm:text-[11px] font-mono text-noir-bone font-medium"
                          >
                            {block}
                          </div>
                        ))}
                      </div>
                    )}
                  </Link>
                );
              }

              return (
                <div
                  key={unit.id}
                  title={unit.lockLabel ?? "Unlocks Next"}
                  className="relative group opacity-50 cursor-not-allowed"
                >
                  <div className="pointer-events-none select-none border border-noir-border bg-noir-surface p-4 sm:p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2 py-0.5 bg-noir-bg border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-dim tracking-wider uppercase">
                        {unit.code}
                      </span>
                      <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 backdrop-blur-sm bg-noir-surface/80 border border-noir-border text-[9px] sm:text-[10px] text-noir-dim font-bold tracking-wider uppercase">
                        <Lock size={10} className="shrink-0" />
                        <span>
                          LOCKED • {unit.lockLabel ?? "Unlocks Next"}
                        </span>
                      </span>
                    </div>

                    <h3 className="font-display text-sm sm:text-base font-bold text-noir-bone">
                      {unit.title}
                    </h3>
                    <p className="text-xs text-noir-ash leading-relaxed">
                      {unit.description}
                    </p>
                  </div>

                  {/* Subtle Hover Tooltip */}
                  <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute top-3 right-3 px-2 py-1 bg-noir-bone text-noir-bg text-[9px] font-mono tracking-wider uppercase z-20 shadow-sm">
                    {unit.lockLabel ?? "Unlocks Next"}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
