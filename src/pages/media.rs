use leptos::prelude::*;
use leptos_router::components::A;

use crate::components::dossier_shell::DossierShell;
use crate::components::icons::{
    IconArrowLeft, IconArrowUpRight, IconLineItemMark, IconPlay, IconRadio, IconShieldCheck,
};
use crate::data::media::{
    CHANNEL_NETWORK, EDITORIAL_CHARTER, LINE_ITEM_EPISODES, LINE_ITEM_HANDLE, LINE_ITEM_URL,
};

#[component]
pub fn MediaPage() -> impl IntoView {
    view! {
        <DossierShell>
            <div class="space-y-10 sm:space-y-12">
                // Page Header
                <div class="space-y-3 animate-fade-up">
                    <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                            "// 01 — EDITORIAL MEDIA & CHANNEL NETWORK"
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
                        "Line Item — Real-Math Financial Documentaries."
                    </h1>
                    <p class="text-xs sm:text-sm text-noir-ash leading-relaxed">
                        "Built to cut through finance-guru noise with calm, institutional visual essays. Every episode breaks down hidden household and commercial cash-flow mechanics line by line."
                    </p>
                </div>

                // Flagship Channel Card
                <section class="bg-noir-bone text-noir-surface border-2 border-noir-bone p-5 sm:p-7 space-y-5 animate-fade-up animate-delay-1">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-noir-ash/50 pb-5">
                        <div class="flex items-center space-x-4 min-w-0">
                            <div class="w-12 h-12 sm:w-14 sm:h-14 shrink-0 border border-noir-ash/60 overflow-hidden">
                                <IconLineItemMark size=56 class="w-full h-full" />
                            </div>
                            <div class="space-y-1 min-w-0">
                                <div class="flex flex-wrap items-center gap-2">
                                    <h2 class="font-display text-xl sm:text-2xl font-bold tracking-wide text-noir-surface">
                                        "LINE ITEM"
                                    </h2>
                                    <span class="text-[10px] px-2 py-0.5 bg-noir-ochre text-noir-bone font-bold tracking-widest uppercase">
                                        {LINE_ITEM_HANDLE}
                                    </span>
                                </div>
                                <div class="text-[11px] text-noir-border">
                                    "WE CHECK THE MATH — LINE BY LINE • SAT & TUE @ 9:00 AM EST"
                                </div>
                            </div>
                        </div>

                        <a
                            href=LINE_ITEM_URL
                            target="_blank"
                            rel="noopener noreferrer"
                            class="w-fit shrink-0 inline-flex items-center space-x-2 px-3.5 py-2 bg-noir-surface text-noir-bone text-[11px] font-bold tracking-wider uppercase hover:bg-noir-ochre transition-colors"
                        >
                            <IconPlay size=11 />
                            <span>"YOUTUBE CHANNEL"</span>
                            <IconArrowUpRight size=12 />
                        </a>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                        <div class="p-3 border border-noir-ash/50 space-y-0.5">
                            <div class="text-[9px] text-noir-border-light tracking-widest uppercase">
                                "FORMAT"
                            </div>
                            <div class="font-bold text-noir-surface">
                                "8:12 Visual Documentaries"
                            </div>
                        </div>
                        <div class="p-3 border border-noir-ash/50 space-y-0.5">
                            <div class="text-[9px] text-noir-border-light tracking-widest uppercase">
                                "PRODUCTION SPEC"
                            </div>
                            <div class="font-bold text-noir-surface">
                                "1080p • Motion Graphics • -14 LUFS"
                            </div>
                        </div>
                        <div class="p-3 border border-noir-ash/50 space-y-0.5">
                            <div class="text-[9px] text-noir-border-light tracking-widest uppercase">
                                "MONETIZATION STANCE"
                            </div>
                            <div class="font-bold text-noir-ochre-muted">
                                "Zero Courses • Zero Guru Hype"
                            </div>
                        </div>
                    </div>
                </section>

                // Episode Ledger
                <section class="space-y-3 animate-fade-up animate-delay-2">
                    <div class="flex items-center justify-between gap-2">
                        <span class="inline-flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                            <IconRadio size=12 />
                            <span>{format!("// EPISODE LEDGER ({})", LINE_ITEM_EPISODES.len())}</span>
                        </span>
                        <span class="text-[10px] text-noir-dim tracking-wider uppercase">
                            "SEASON 01 • 2026–2027"
                        </span>
                    </div>

                    <div class="border border-noir-border bg-noir-surface divide-y divide-noir-border">
                        {LINE_ITEM_EPISODES
                            .iter()
                            .map(|ep| {
                                view! {
                                    <article class="p-4 sm:p-6 space-y-3">
                                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                            <div class="flex flex-wrap items-center gap-2">
                                                <span class="px-2 py-0.5 bg-noir-bone text-noir-bg text-[10px] font-bold tracking-widest uppercase">
                                                    {ep.number}
                                                </span>
                                                <span class="text-[10px] font-bold text-noir-dim tracking-wider uppercase">
                                                    {ep.runtime}
                                                </span>
                                                <span class="text-[10px] px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-bold tracking-wider uppercase">
                                                    {ep.status}
                                                </span>
                                            </div>

                                            <span class="text-[10px] text-noir-dim tracking-wider">
                                                {ep.publish_label}
                                            </span>
                                        </div>

                                        <h3 class="font-display text-base sm:text-xl font-bold text-noir-bone leading-snug">
                                            {ep.title}
                                        </h3>

                                        <p class="text-xs text-noir-ash leading-relaxed">
                                            {ep.thesis}
                                        </p>

                                        <div class="pt-2 border-t border-noir-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-[11px]">
                                            <span class="text-noir-dim">
                                                {ep.production_note}
                                            </span>

                                            {ep.youtube_url.map(|url| {
                                                view! {
                                                    <a
                                                        href=url
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        class="w-fit shrink-0 inline-flex items-center space-x-1.5 px-3 py-1.5 bg-noir-bone text-noir-bg font-bold tracking-wider text-[10px] uppercase hover:bg-noir-ochre transition-colors"
                                                    >
                                                        <IconPlay size=10 />
                                                        <span>"WATCH ON YOUTUBE"</span>
                                                        <IconArrowUpRight size=11 />
                                                    </a>
                                                }
                                            })}
                                        </div>
                                    </article>
                                }
                            })
                            .collect_view()}
                    </div>
                </section>

                // Anti-Guru Editorial Charter
                <section class="space-y-3 animate-fade-up animate-delay-3">
                    <div class="flex items-center justify-between gap-2">
                        <span class="inline-flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-semibold text-noir-ash tracking-wider sm:tracking-widest uppercase">
                            <IconShieldCheck size=12 class="text-noir-ochre" />
                            <span>"// EDITORIAL CHARTER"</span>
                        </span>
                        <span class="text-[10px] text-noir-dim tracking-wider uppercase">
                            "NON-NEGOTIABLE STANDARDS"
                        </span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {EDITORIAL_CHARTER
                            .iter()
                            .map(|rule| {
                                view! {
                                    <div class="p-4 bg-noir-surface border border-noir-border space-y-1.5">
                                        <div class="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                                            {rule.code}
                                        </div>
                                        <div class="font-display text-sm font-bold text-noir-bone">
                                            {rule.title}
                                        </div>
                                        <p class="text-xs text-noir-ash leading-relaxed">
                                            {rule.body}
                                        </p>
                                    </div>
                                }
                            })
                            .collect_view()}
                    </div>
                </section>

                // Connected Channel Directory
                <section class="space-y-3 animate-fade-up animate-delay-4">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ash tracking-wider sm:tracking-widest uppercase">
                            "// CONNECTED PLATFORMS"
                        </span>
                        <span class="text-[10px] text-noir-dim tracking-wider uppercase">
                            "OFFICIAL PROPERTIES ONLY"
                        </span>
                    </div>

                    <div class="border border-noir-border bg-noir-surface divide-y divide-noir-border">
                        {CHANNEL_NETWORK
                            .iter()
                            .map(|ch| {
                                view! {
                                    <a
                                        href=ch.url
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="group p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-noir-card/60 transition-colors"
                                    >
                                        <div class="space-y-1 min-w-0 flex-1">
                                            <div class="flex flex-wrap items-center gap-2 text-[9px] tracking-widest uppercase">
                                                <span class="font-bold text-noir-ochre">{ch.code}</span>
                                                <span class="text-noir-dim">{ch.platform}</span>
                                                <span class="px-1.5 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-bold">
                                                    {ch.status}
                                                </span>
                                            </div>
                                            <div class="flex flex-wrap items-baseline gap-2">
                                                <span class="font-display text-sm sm:text-base font-bold text-noir-bone group-hover:text-noir-ochre transition-colors">
                                                    {ch.name}
                                                </span>
                                                <span class="text-xs text-noir-dim">{ch.handle}</span>
                                            </div>
                                            <p class="text-xs text-noir-ash leading-relaxed">
                                                {ch.focus}
                                            </p>
                                        </div>

                                        <div class="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
                                            <span class="text-[10px] font-semibold text-noir-bone">
                                                {ch.metric}
                                            </span>
                                            <span class="inline-flex items-center space-x-1 text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
                                                <span>"VISIT"</span>
                                                <IconArrowUpRight size=11 />
                                            </span>
                                        </div>
                                    </a>
                                }
                            })
                            .collect_view()}
                    </div>
                </section>
            </div>
        </DossierShell>
    }
}
