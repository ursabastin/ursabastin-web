use leptos::prelude::*;
use leptos_router::components::A;

use crate::components::cipher_title::CipherTitle;
use crate::components::commercial_proof::CommercialProofSection;
use crate::components::dossier_shell::DossierShell;
use crate::components::icons::{IconArrowLeft, IconArrowUpRight, IconGamepad2, IconSparkles};
use crate::components::viewport_loop_video::ViewportLoopVideo;
use crate::data::projects::{FUTURE_PROJECT, SHIPPED_SYSTEMS};

#[component]
pub fn SystemsPage() -> impl IntoView {
    view! {
        <DossierShell>
            <div class="space-y-10 sm:space-y-12">
                // Header
                <div class="space-y-3 animate-fade-up">
                    <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                            "// 01 — PRODUCTS, EXECUTION PROOF & FUTURE HORIZON"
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
                        "Product Direction & AI Orchestration, Grounded by Real Execution."
                    </h1>
                    <p class="text-xs sm:text-sm text-noir-ash leading-relaxed">
                        "Each software system below was developed by defining functional specifications and orchestrating AI models across platforms, accompanied by verified records from a 30-day e-commerce run."
                    </p>
                </div>

                // Current Products List
                <div class="space-y-6 sm:space-y-8 animate-fade-up animate-delay-1">
                    {SHIPPED_SYSTEMS
                        .iter()
                        .map(|sys| {
                            let is_cipher = sys.name.contains('*');
                            view! {
                                <article
                                    id=sys.id
                                    class="border border-noir-border bg-noir-surface p-4 sm:p-7 space-y-5 sm:space-y-6 scroll-mt-16 transition-colors hover:border-noir-bone"
                                >
                                    <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-4">
                                        <div class="flex items-center space-x-2.5 min-w-0">
                                            <span class="text-xs text-noir-ochre font-bold shrink-0">
                                                {sys.index}
                                            </span>
                                            <h2 class="font-display text-base sm:text-xl font-bold text-noir-bone leading-snug">
                                                {if is_cipher {
                                                    view! { <CipherTitle pattern=sys.name /> }.into_any()
                                                } else {
                                                    view! { {sys.name} }.into_any()
                                                }}
                                            </h2>
                                        </div>

                                        <div class="flex flex-wrap items-center gap-2">
                                            <span class="inline-flex items-center space-x-1 text-[9px] sm:text-[10px] px-2 sm:px-2.5 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-semibold tracking-wider sm:tracking-widest whitespace-nowrap">
                                                <IconSparkles size=10 class="shrink-0" />
                                                <span>{sys.status}</span>
                                            </span>
                                            {sys.live_url.map(|url| {
                                                view! {
                                                    <a
                                                        href=url
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        class="inline-flex items-center space-x-1 px-2.5 py-0.5 bg-noir-bone text-noir-bg text-[9px] sm:text-[10px] font-bold tracking-wider hover:bg-noir-ochre transition-colors whitespace-nowrap"
                                                    >
                                                        <span>"LIVE SITE"</span>
                                                        <IconArrowUpRight size=11 />
                                                    </a>
                                                }
                                            })}
                                        </div>
                                    </div>

                                    <div class="text-xs sm:text-sm font-semibold text-noir-ash leading-snug">
                                        {sys.subtitle}
                                    </div>

                                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                                        <div class="p-3.5 sm:p-4 bg-noir-bg border border-noir-border space-y-1.5">
                                            <div class="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
                                                "HUMAN DIRECTION"
                                            </div>
                                            <p class="text-xs text-noir-bone leading-relaxed">
                                                {sys.human_direction}
                                            </p>
                                        </div>

                                        <div class="p-3.5 sm:p-4 bg-noir-bg border border-noir-border space-y-1.5">
                                            <div class="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                                                "AI IMPLEMENTATION"
                                            </div>
                                            <p class="text-xs text-noir-bone leading-relaxed">
                                                {sys.ai_execution}
                                            </p>
                                        </div>
                                    </div>

                                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
                                        {sys.metrics
                                            .iter()
                                            .map(|m| {
                                                view! {
                                                    <div class="px-3 py-2 sm:p-3 bg-noir-bg border border-noir-border flex items-center justify-between sm:block gap-2">
                                                        <div class="text-[9px] text-noir-dim tracking-wider sm:tracking-widest uppercase">
                                                            {m.label}
                                                        </div>
                                                        <div class="text-xs sm:text-sm font-bold text-noir-bone sm:mt-0.5">
                                                            {m.value}
                                                        </div>
                                                    </div>
                                                }
                                            })
                                            .collect_view()}
                                    </div>

                                    <div class="space-y-2">
                                        <div class="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
                                            "WHAT THE PRODUCT DOES"
                                        </div>
                                        <ul class="space-y-2 text-xs text-noir-ash leading-relaxed">
                                            {sys.what_it_does
                                                .iter()
                                                .map(|point| {
                                                    view! {
                                                        <li class="flex items-start space-x-2.5">
                                                            <span class="text-noir-ochre pt-0.5">"▪"</span>
                                                            <span>{*point}</span>
                                                        </li>
                                                    }
                                                })
                                                .collect_view()}
                                        </ul>
                                    </div>
                                </article>
                            }
                        })
                        .collect_view()}
                </div>

                // Verified Past Commercial Execution
                <CommercialProofSection />

                // Active Showcase Section: logs
                <article
                    id=FUTURE_PROJECT.id
                    class="border border-noir-border bg-noir-surface p-4 sm:p-7 space-y-4 scroll-mt-16 animate-fade-up animate-delay-4"
                >
                    <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-4">
                        <div class="min-w-0">
                            <div class="text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                                {FUTURE_PROJECT.code}
                            </div>
                            <div class="flex flex-wrap items-baseline gap-2 mt-1">
                                <h2 class="font-display text-lg sm:text-2xl font-bold text-noir-bone">
                                    {FUTURE_PROJECT.name}
                                </h2>
                                <span class="font-mono text-xs sm:text-sm text-noir-dim">
                                    "- active project"
                                </span>
                            </div>
                        </div>

                        <span class="w-fit shrink-0 inline-flex items-center space-x-1.5 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-noir-ochre text-[9px] sm:text-[10px] font-bold tracking-wider sm:tracking-widest uppercase">
                            <span>{FUTURE_PROJECT.status}</span>
                        </span>
                    </div>

                    <p class="text-xs text-noir-ash leading-relaxed">
                        {FUTURE_PROJECT.subtitle}
                    </p>

                    <div class="grid grid-cols-2 gap-2 sm:gap-2.5 pt-1">
                        {FUTURE_PROJECT
                            .metrics
                            .iter()
                            .map(|m| {
                                view! {
                                    <div class="px-3 py-2 sm:p-3 bg-noir-bg border border-noir-border flex items-center justify-between sm:block gap-2">
                                        <div class="text-[9px] text-noir-dim tracking-wider sm:tracking-widest uppercase">
                                            {m.label}
                                        </div>
                                        <div class="text-xs sm:text-sm font-bold text-noir-bone sm:mt-0.5">
                                            {m.value}
                                        </div>
                                    </div>
                                }
                            })
                            .collect_view()}
                    </div>
                </article>

                // Daily Reality // Wuthering Waves + Loop Video
                <section class="space-y-3 animate-fade-up animate-delay-5">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ash tracking-wider sm:tracking-widest uppercase">
                            "// DAILY REALITY • WHAT I PLAY"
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
                                "DAILY REALITY"
                            </span>
                        </div>

                        <p class="text-xs text-noir-ash leading-relaxed">
                            "Outside of directing AI builds and studying offline, "
                            <strong class="text-noir-bone">"Wuthering Waves"</strong>
                            " is part of my daily reality. Set on the post-apocalyptic world of "
                            <span class="text-noir-bone">"Solaris-3"</span>
                            " after "
                            <em>"The Lament"</em>
                            ", it centers around fast, precision-heavy action combat—frame-tight parries, extreme dodge-counters, absorbing Tacet Discord "
                            <span class="text-noir-bone">"Echoes"</span>
                            ", and Intro/Outro Concerto swaps. Playing it every day keeps me connected to the exact kind of responsive combat feel and ruined-world atmosphere I care about."
                        </p>

                        <ViewportLoopVideo />
                    </div>
                </section>
            </div>
        </DossierShell>
    }
}
