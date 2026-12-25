use leptos::prelude::*;
use leptos_router::components::A;

use crate::components::dossier_shell::DossierShell;
use crate::components::icons::{IconArrowLeft, IconBookOpen, IconGamepad2};
use crate::components::viewport_loop_video::ViewportLoopVideo;
use crate::data::media::OPERATING_PILLARS;

#[component]
pub fn JournalPage() -> impl IntoView {
    view! {
        <DossierShell>
            <div class="space-y-10 sm:space-y-12">
                // Page Header
                <div class="space-y-3 animate-fade-up">
                    <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                            "// 04 — METHODOLOGY, OFFLINE STUDY & OFF-HOURS"
                        </span>
                        <A
                            href="/"
                            attr:class="inline-flex items-center space-x-1 text-[10px] sm:text-[11px] text-noir-ash hover:text-noir-bone transition-colors shrink-0"
                        >
                            <IconArrowLeft size=12 />
                            <span>"BACK TO OVERVIEW"</span>
                        </A>
                    </div>

                    <h1 class="font-display text-xl sm:text-3xl font-bold text-noir-bone tracking-tight leading-snug">
                        "How the Work Runs — Principles, First-Principles Study & Daily Reality."
                    </h1>
                    <p class="text-xs sm:text-sm text-noir-ash leading-relaxed">
                        "Separated from products and commercial receipts: this section documents how I combine human product direction, multi-platform AI execution, offline computer science study, and personal craft."
                    </p>
                </div>

                // Core Ethos Quote Banner
                <section class="p-4 sm:p-6 bg-noir-surface border-l-4 border-noir-ochre border-y border-r border-noir-border space-y-2 animate-fade-up animate-delay-1">
                    <div class="inline-flex items-center space-x-1.5 text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                        <IconBookOpen size=12 />
                        <span>"OPERATING AXIOM"</span>
                    </div>
                    <p class="font-display text-base sm:text-xl font-bold text-noir-bone leading-snug">
                        "“Motion without logging disappears. Motion + logging compounds.”"
                    </p>
                    <p class="text-xs text-noir-ash leading-relaxed">
                        "Every project—whether an 8-minute Line Item breakdown, a Pure Rust web application, or a 30-day D2C run—is treated as a measurable experiment with explicit constraints, clean documentation, and honest post-mortems."
                    </p>
                </section>

                // Three-Track Execution Framework (Full Breakdown)
                <section class="space-y-3 animate-fade-up animate-delay-2">
                    <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ash tracking-wider sm:tracking-widest uppercase block">
                        "// THREE-TRACK EXECUTION FRAMEWORK"
                    </span>

                    <div class="space-y-3">
                        {OPERATING_PILLARS
                            .iter()
                            .map(|pillar| {
                                view! {
                                    <article class="p-4 sm:p-5 bg-noir-surface border border-noir-border space-y-2">
                                        <div class="flex flex-wrap items-center justify-between gap-2">
                                            <span class="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                                                {format!("{} // {}", pillar.index, pillar.tag)}
                                            </span>
                                            <span class="text-[10px] font-bold text-noir-bone">
                                                {pillar.title}
                                            </span>
                                        </div>
                                        <p class="text-xs font-semibold text-noir-bone/90 leading-relaxed">
                                            {pillar.summary}
                                        </p>
                                        <p class="text-xs text-noir-ash leading-relaxed pt-1 border-t border-noir-border/60">
                                            {pillar.detail}
                                        </p>
                                    </article>
                                }
                            })
                            .collect_view()}
                    </div>
                </section>

                // Off-Hours // Personal Rotation (Cleanly Separated from Business Homepage)
                <section class="space-y-3 animate-fade-up animate-delay-3">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ash tracking-wider sm:tracking-widest uppercase">
                            "// OFF-HOURS • DAILY REALITY"
                        </span>
                        <span class="inline-flex items-center space-x-1 text-[9px] sm:text-[10px] text-noir-dim tracking-wider sm:tracking-widest uppercase shrink-0">
                            <IconGamepad2 size=12 class="text-noir-ochre shrink-0" />
                            <span>"PERSONAL ROTATION"</span>
                        </span>
                    </div>

                    <div class="p-4 sm:p-5 bg-noir-surface border border-noir-border space-y-4">
                        <div class="flex flex-wrap items-baseline justify-between gap-2">
                            <div class="flex flex-wrap items-baseline gap-2">
                                <h2 class="font-display text-base sm:text-lg font-bold text-noir-bone">
                                    "Wuthering Waves"
                                </h2>
                                <span class="text-[10px] text-noir-dim tracking-wider uppercase">
                                    "Kuro Games • Solaris-3"
                                </span>
                            </div>
                            <span class="text-[9px] px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-bold tracking-wider sm:tracking-widest uppercase">
                                "OFF-HOURS"
                            </span>
                        </div>

                        <p class="text-xs text-noir-ash leading-relaxed">
                            "Outside of building systems, producing Line Item episodes, and studying offline, "
                            <strong class="text-noir-bone">"Wuthering Waves"</strong>
                            " is part of my daily rotation. Set on the post-apocalyptic world of "
                            <span class="text-noir-bone">"Solaris-3"</span>
                            " after "
                            <em>"The Lament"</em>
                            ", it centers around fast, precision-heavy action combat—frame-tight parries, extreme dodge-counters, absorbing Tacet Discord "
                            <span class="text-noir-bone">"Echoes"</span>
                            ", and Intro/Outro Concerto swaps. Playing it every day keeps me connected to responsive animation feel, audio feedback, and sharp visual pacing."
                        </p>

                        <ViewportLoopVideo />
                    </div>
                </section>
            </div>
        </DossierShell>
    }
}
