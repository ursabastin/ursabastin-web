use leptos::prelude::*;
use leptos_router::components::A;

use crate::components::dossier_shell::DossierShell;
use crate::components::icons::{
    IconArrowRight, IconArrowUpRight, IconBookOpen, IconLayers, IconLineItemMark, IconPlay,
    IconRadio, IconShieldCheck, IconSparkles, IconTerminal,
};
use crate::data::media::{LINE_ITEM_EPISODES, LINE_ITEM_HANDLE, LINE_ITEM_URL, OPERATING_PILLARS};
use crate::data::projects::SHIPPED_SYSTEMS;

#[component]
pub fn HomePage() -> impl IntoView {
    view! {
        <DossierShell>
            <div class="space-y-10 sm:space-y-12">
                // Executive Positioning Hero (2.6-Second Clarity)
                <section class="space-y-4 sm:space-y-5 animate-fade-up">
                    <div class="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase leading-snug">
                        <IconSparkles size=11 class="shrink-0" />
                        <span>"INDEPENDENT SYSTEMS STUDIO • MEDIA • VERIFIED PROOF"</span>
                    </div>

                    <h1 class="font-display text-2xl sm:text-3xl font-bold text-noir-bone tracking-tight leading-snug">
                        "Building Pure Rust systems, publishing real-math financial media, and logging verifiable execution."
                    </h1>

                    <p class="text-xs sm:text-sm text-noir-ash leading-relaxed max-w-2xl">
                        "I'm Sabastin ("
                        <span class="text-noir-bone font-semibold">"ursabastin / sabios"</span>
                        ") — directing AI-orchestrated software systems, producing the anti-guru financial documentary channel "
                        <span class="text-noir-bone font-semibold">"Line Item"</span>
                        ", and studying foundational computer science offline."
                    </p>

                    <div class="flex flex-wrap items-center gap-2.5 pt-1">
                        <a
                            href=LINE_ITEM_URL
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex items-center space-x-2 px-3.5 py-2 bg-noir-bone text-noir-bg text-[11px] font-bold tracking-wider hover:bg-noir-ochre transition-colors"
                        >
                            <IconPlay size=11 />
                            <span>"WATCH LINE ITEM"</span>
                            <IconArrowUpRight size=12 />
                        </a>

                        <A
                            href="/proof"
                            attr:class="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-noir-surface border border-noir-border text-noir-bone text-[11px] font-semibold tracking-wider hover:border-noir-bone transition-colors"
                        >
                            <IconShieldCheck size=12 class="text-noir-ochre" />
                            <span>"VIEW VERIFIED PROOF"</span>
                            <IconArrowRight size=12 />
                        </A>

                        <A
                            href="/systems"
                            attr:class="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-transparent border border-noir-border text-noir-ash text-[11px] font-semibold tracking-wider hover:text-noir-bone hover:border-noir-bone transition-colors"
                        >
                            <IconTerminal size=12 />
                            <span>"EXPLORE SYSTEMS"</span>
                        </A>
                    </div>
                </section>

                // Verified At-a-Glance Ledger Strip
                <section class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 animate-fade-up animate-delay-1">
                    <div class="p-3 sm:p-3.5 bg-noir-surface border border-noir-border space-y-1">
                        <div class="text-[9px] font-bold text-noir-ochre tracking-widest uppercase">
                            "FLAGSHIP MEDIA"
                        </div>
                        <div class="font-display text-sm sm:text-base font-bold text-noir-bone">
                            "Line Item"
                        </div>
                        <div class="text-[10px] text-noir-ash leading-snug">
                            "8m Anti-Guru Finance"
                        </div>
                    </div>

                    <div class="p-3 sm:p-3.5 bg-noir-surface border border-noir-border space-y-1">
                        <div class="text-[9px] font-bold text-noir-ochre tracking-widest uppercase">
                            "SETTLED D2C NET"
                        </div>
                        <div class="font-display text-sm sm:text-base font-bold text-noir-bone">
                            "₹2.15 Lakh"
                        </div>
                        <div class="text-[10px] text-noir-ash leading-snug">
                            "30-Day Bank Payouts"
                        </div>
                    </div>

                    <div class="p-3 sm:p-3.5 bg-noir-surface border border-noir-border space-y-1">
                        <div class="text-[9px] font-bold text-noir-ochre tracking-widest uppercase">
                            "ORGANIC REACH"
                        </div>
                        <div class="font-display text-sm sm:text-base font-bold text-noir-bone">
                            "1.6M+ Views"
                        </div>
                        <div class="text-[10px] text-noir-ash leading-snug">
                            "10 Short-Form Reels"
                        </div>
                    </div>

                    <div class="p-3 sm:p-3.5 bg-noir-surface border border-noir-border space-y-1">
                        <div class="text-[9px] font-bold text-noir-ochre tracking-widest uppercase">
                            "ENGINEERING STACK"
                        </div>
                        <div class="font-display text-sm sm:text-base font-bold text-noir-bone">
                            "100% Rust"
                        </div>
                        <div class="text-[10px] text-noir-ash leading-snug">
                            "Zero Node.js WASM"
                        </div>
                    </div>
                </section>

                // Featured Active Publication Spotlight: Line Item
                <section class="space-y-3 animate-fade-up animate-delay-2">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="inline-flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                            <IconRadio size=12 />
                            <span>"// ACTIVE PUBLICATION SPOTLIGHT"</span>
                        </span>
                        <A
                            href="/media"
                            attr:class="inline-flex items-center space-x-1 text-[10px] sm:text-[11px] font-semibold text-noir-ash hover:text-noir-bone transition-colors"
                        >
                            <span>"FULL MEDIA DIRECTORY"</span>
                            <IconArrowRight size=12 />
                        </A>
                    </div>

                    <div class="bg-noir-bone text-noir-surface border-2 border-noir-bone p-5 sm:p-6 space-y-5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-noir-ash/50 pb-4">
                            <div class="flex items-center space-x-3.5 min-w-0">
                                <div class="w-11 h-11 shrink-0 border border-noir-ash/60 overflow-hidden">
                                    <IconLineItemMark size=44 class="w-full h-full" />
                                </div>
                                <div class="min-w-0">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <h2 class="font-display text-lg sm:text-xl font-bold tracking-wide text-noir-surface">
                                            "LINE ITEM"
                                        </h2>
                                        <span class="text-[10px] px-2 py-0.5 bg-noir-ochre text-noir-bone font-bold tracking-widest uppercase">
                                            {LINE_ITEM_HANDLE}
                                        </span>
                                    </div>
                                    <p class="text-[11px] text-noir-border mt-0.5">
                                        "We don't sell courses or hype. We just check the math — line by line."
                                    </p>
                                </div>
                            </div>

                            <a
                                href=LINE_ITEM_URL
                                target="_blank"
                                rel="noopener noreferrer"
                                class="w-fit shrink-0 inline-flex items-center space-x-1.5 px-3 py-1.5 bg-noir-surface text-noir-bone text-[10px] font-bold tracking-wider uppercase hover:bg-noir-ochre hover:text-noir-bone transition-colors"
                            >
                                <span>"OPEN YOUTUBE"</span>
                                <IconArrowUpRight size=12 />
                            </a>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {LINE_ITEM_EPISODES
                                .iter()
                                .map(|ep| {
                                    view! {
                                        <div class="p-3.5 bg-noir-bone border border-noir-ash/50 space-y-2 flex flex-col justify-between">
                                            <div class="space-y-1.5">
                                                <div class="flex items-center justify-between gap-2 text-[9px] tracking-widest uppercase">
                                                    <span class="font-bold text-noir-ochre-muted">
                                                        {format!("{} • {}", ep.number, ep.runtime)}
                                                    </span>
                                                    <span class="text-noir-border">
                                                        {ep.status}
                                                    </span>
                                                </div>
                                                <h3 class="font-display text-sm font-bold text-noir-surface leading-snug">
                                                    {ep.title}
                                                </h3>
                                                <p class="text-[11px] text-noir-border leading-relaxed">
                                                    {ep.thesis}
                                                </p>
                                            </div>
                                            <div class="pt-2 border-t border-noir-ash/40 flex items-center justify-between gap-2 text-[10px]">
                                                <span class="text-noir-border-light truncate">
                                                    {ep.publish_label}
                                                </span>
                                                {ep.youtube_url.map(|url| {
                                                    view! {
                                                        <a
                                                            href=url
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            class="shrink-0 inline-flex items-center space-x-1 text-noir-ochre-muted font-bold hover:underline"
                                                        >
                                                            <span>"WATCH"</span>
                                                            <IconArrowUpRight size=11 />
                                                        </a>
                                                    }
                                                })}
                                            </div>
                                        </div>
                                    }
                                })
                                .collect_view()}
                        </div>
                    </div>
                </section>

                // 4-Section Architecture Directory (Clear Separation by Domain)
                <section class="space-y-3 animate-fade-up animate-delay-3">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ash tracking-wider sm:tracking-widest uppercase">
                            "// DIRECTORY — EXPLORE BY SECTION"
                        </span>
                        <span class="text-[10px] text-noir-dim tracking-wider uppercase">
                            "4 DEDICATED ARCHIVES"
                        </span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <A
                            href="/media"
                            attr:class="group p-4 sm:p-5 bg-noir-surface border border-noir-border hover:border-noir-bone transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between space-y-3"
                        >
                            <div class="space-y-1.5">
                                <div class="flex items-center justify-between text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                                    <span>"01 // MEDIA & CHANNELS"</span>
                                    <IconPlay size=12 class="text-noir-dim group-hover:text-noir-ochre transition-colors" />
                                </div>
                                <h3 class="font-display text-base font-bold text-noir-bone">
                                    "Line Item & Editorial Network"
                                </h3>
                                <p class="text-xs text-noir-ash leading-relaxed">
                                    "Episode catalog, anti-guru editorial standards, visual production pipeline, and active social channels."
                                </p>
                            </div>
                            <div class="inline-flex items-center space-x-1 text-[10px] font-bold text-noir-bone tracking-wider uppercase group-hover:text-noir-ochre transition-colors">
                                <span>"OPEN MEDIA SECTION"</span>
                                <IconArrowRight size=12 />
                            </div>
                        </A>

                        <A
                            href="/systems"
                            attr:class="group p-4 sm:p-5 bg-noir-surface border border-noir-border hover:border-noir-bone transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between space-y-3"
                        >
                            <div class="space-y-1.5">
                                <div class="flex items-center justify-between text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                                    <span>{format!("02 // SYSTEMS ({})", SHIPPED_SYSTEMS.len())}</span>
                                    <IconLayers size=13 class="text-noir-dim group-hover:text-noir-ochre transition-colors" />
                                </div>
                                <h3 class="font-display text-base font-bold text-noir-bone">
                                    "Software & Architecture Lab"
                                </h3>
                                <p class="text-xs text-noir-ash leading-relaxed">
                                    "Pure Rust WASM web runtime, local-first Field Analytics pipelines, OmniFlow Pro v3.0, and archived products."
                                </p>
                            </div>
                            <div class="inline-flex items-center space-x-1 text-[10px] font-bold text-noir-bone tracking-wider uppercase group-hover:text-noir-ochre transition-colors">
                                <span>"OPEN SYSTEMS LAB"</span>
                                <IconArrowRight size=12 />
                            </div>
                        </A>

                        <A
                            href="/proof"
                            attr:class="group p-4 sm:p-5 bg-noir-surface border border-noir-border hover:border-noir-bone transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between space-y-3"
                        >
                            <div class="space-y-1.5">
                                <div class="flex items-center justify-between text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                                    <span>"03 // COMMERCIAL PROOF"</span>
                                    <IconShieldCheck size=13 class="text-noir-dim group-hover:text-noir-ochre transition-colors" />
                                </div>
                                <h3 class="font-display text-base font-bold text-noir-bone">
                                    "Verified Track Record & Receipts"
                                </h3>
                                <p class="text-xs text-noir-ash leading-relaxed">
                                    "April 2024 30-day D2C footwear case study with 6 inspectable payout, Shopify, and organic reach receipts."
                                </p>
                            </div>
                            <div class="inline-flex items-center space-x-1 text-[10px] font-bold text-noir-bone tracking-wider uppercase group-hover:text-noir-ochre transition-colors">
                                <span>"INSPECT 6 RECEIPTS"</span>
                                <IconArrowRight size=12 />
                            </div>
                        </A>

                        <A
                            href="/journal"
                            attr:class="group p-4 sm:p-5 bg-noir-surface border border-noir-border hover:border-noir-bone transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between space-y-3"
                        >
                            <div class="space-y-1.5">
                                <div class="flex items-center justify-between text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                                    <span>"04 // JOURNAL & OFF-HOURS"</span>
                                    <IconBookOpen size=13 class="text-noir-dim group-hover:text-noir-ochre transition-colors" />
                                </div>
                                <h3 class="font-display text-base font-bold text-noir-bone">
                                    "Methodology, Study & Personal Craft"
                                </h3>
                                <p class="text-xs text-noir-ash leading-relaxed">
                                    "How human product direction, AI execution, and offline CS study work together—plus daily off-hours rotation."
                                </p>
                            </div>
                            <div class="inline-flex items-center space-x-1 text-[10px] font-bold text-noir-bone tracking-wider uppercase group-hover:text-noir-ochre transition-colors">
                                <span>"READ FIELD NOTES"</span>
                                <IconArrowRight size=12 />
                            </div>
                        </A>
                    </div>
                </section>

                // Compact Operating Framework Strip
                <section class="space-y-3 animate-fade-up animate-delay-4">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ash tracking-wider sm:tracking-widest uppercase">
                            "// OPERATING STANDARD"
                        </span>
                        <A
                            href="/journal"
                            attr:class="inline-flex items-center space-x-1 text-[10px] text-noir-ochre font-semibold hover:underline"
                        >
                            <span>"FULL METHODOLOGY"</span>
                            <IconArrowRight size=11 />
                        </A>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                        {OPERATING_PILLARS
                            .iter()
                            .map(|pillar| {
                                view! {
                                    <div class="p-3.5 sm:p-4 bg-noir-surface border border-noir-border space-y-1">
                                        <div class="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                                            {format!("{} // {}", pillar.index, pillar.tag)}
                                        </div>
                                        <div class="text-xs sm:text-sm font-bold text-noir-bone">
                                            {pillar.title}
                                        </div>
                                        <p class="text-xs text-noir-ash leading-relaxed">
                                            {pillar.summary}
                                        </p>
                                    </div>
                                }
                            })
                            .collect_view()}
                    </div>
                </section>
            </div>
        </DossierShell>
    }
}
