use leptos::prelude::*;
use leptos_router::components::A;

use crate::components::cipher_title::CipherTitle;
use crate::components::dossier_shell::DossierShell;
use crate::components::icons::{IconArrowLeft, IconArrowRight, IconArrowUpRight, IconSparkles};
use crate::data::projects::{SystemStatusKind, SHIPPED_SYSTEMS};

#[derive(Clone, Copy, PartialEq, Eq)]
enum SystemsFilter {
    All,
    Active,
    Shipped,
    Archived,
}

#[component]
pub fn SystemsPage() -> impl IntoView {
    let (filter, set_filter) = signal(SystemsFilter::All);

    let active_count = SHIPPED_SYSTEMS
        .iter()
        .filter(|s| s.status_kind == SystemStatusKind::Active)
        .count();
    let shipped_count = SHIPPED_SYSTEMS
        .iter()
        .filter(|s| s.status_kind == SystemStatusKind::Shipped)
        .count();
    let archived_count = SHIPPED_SYSTEMS
        .iter()
        .filter(|s| s.status_kind == SystemStatusKind::Archived)
        .count();

    view! {
        <DossierShell>
            <div class="space-y-8 sm:space-y-10">
                // Header
                <div class="space-y-3 animate-fade-up">
                    <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                            "// 02 — SOFTWARE SYSTEMS & ENGINEERING LAB"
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
                        "Systems Architecture, Pure Rust Tooling & Shipped Archive."
                    </h1>
                    <p class="text-xs sm:text-sm text-noir-ash leading-relaxed">
                        "Each system below separates active infrastructure from completed releases and sunset experiments—built via strict human scoping and multi-platform AI execution."
                    </p>

                    // Interactive Lifecycle Filter Tabs
                    <div class="flex flex-wrap gap-2 pt-2 border-b border-noir-border pb-4">
                        <button
                            type="button"
                            on:click=move |_| set_filter.set(SystemsFilter::All)
                            class=move || {
                                if filter.get() == SystemsFilter::All {
                                    "px-3 py-1.5 text-[10px] uppercase tracking-wider border transition-colors bg-noir-bone text-noir-bg font-bold border-noir-bone cursor-pointer"
                                } else {
                                    "px-3 py-1.5 text-[10px] uppercase tracking-wider border transition-colors bg-noir-surface border-noir-border text-noir-ash hover:text-noir-bone hover:border-noir-bone cursor-pointer"
                                }
                            }
                        >
                            {format!("ALL [{}]", SHIPPED_SYSTEMS.len())}
                        </button>

                        <button
                            type="button"
                            on:click=move |_| set_filter.set(SystemsFilter::Active)
                            class=move || {
                                if filter.get() == SystemsFilter::Active {
                                    "px-3 py-1.5 text-[10px] uppercase tracking-wider border transition-colors bg-noir-bone text-noir-bg font-bold border-noir-bone cursor-pointer"
                                } else {
                                    "px-3 py-1.5 text-[10px] uppercase tracking-wider border transition-colors bg-noir-surface border-noir-border text-noir-ash hover:text-noir-bone hover:border-noir-bone cursor-pointer"
                                }
                            }
                        >
                            {format!("ACTIVE [{}]", active_count)}
                        </button>

                        <button
                            type="button"
                            on:click=move |_| set_filter.set(SystemsFilter::Shipped)
                            class=move || {
                                if filter.get() == SystemsFilter::Shipped {
                                    "px-3 py-1.5 text-[10px] uppercase tracking-wider border transition-colors bg-noir-bone text-noir-bg font-bold border-noir-bone cursor-pointer"
                                } else {
                                    "px-3 py-1.5 text-[10px] uppercase tracking-wider border transition-colors bg-noir-surface border-noir-border text-noir-ash hover:text-noir-bone hover:border-noir-bone cursor-pointer"
                                }
                            }
                        >
                            {format!("SHIPPED [{}]", shipped_count)}
                        </button>

                        <button
                            type="button"
                            on:click=move |_| set_filter.set(SystemsFilter::Archived)
                            class=move || {
                                if filter.get() == SystemsFilter::Archived {
                                    "px-3 py-1.5 text-[10px] uppercase tracking-wider border transition-colors bg-noir-bone text-noir-bg font-bold border-noir-bone cursor-pointer"
                                } else {
                                    "px-3 py-1.5 text-[10px] uppercase tracking-wider border transition-colors bg-noir-surface border-noir-border text-noir-ash hover:text-noir-bone hover:border-noir-bone cursor-pointer"
                                }
                            }
                        >
                            {format!("ARCHIVED [{}]", archived_count)}
                        </button>
                    </div>
                </div>

                // Filtered Systems List
                <div class="space-y-6 sm:space-y-7 animate-fade-up animate-delay-1">
                    {move || {
                        let current = filter.get();
                        SHIPPED_SYSTEMS
                            .iter()
                            .filter(|sys| match current {
                                SystemsFilter::All => true,
                                SystemsFilter::Active => sys.status_kind == SystemStatusKind::Active,
                                SystemsFilter::Shipped => sys.status_kind == SystemStatusKind::Shipped,
                                SystemsFilter::Archived => sys.status_kind == SystemStatusKind::Archived,
                            })
                            .map(|sys| {
                                let is_cipher = sys.name.contains('*');
                                let badge_class = match sys.status_kind {
                                    SystemStatusKind::Active => "inline-flex items-center space-x-1 text-[9px] sm:text-[10px] px-2 sm:px-2.5 py-0.5 bg-noir-ochre-muted border border-noir-ochre text-noir-ochre font-bold tracking-wider sm:tracking-widest whitespace-nowrap",
                                    SystemStatusKind::Shipped => "inline-flex items-center space-x-1 text-[9px] sm:text-[10px] px-2 sm:px-2.5 py-0.5 bg-noir-bg border border-noir-border text-noir-bone font-semibold tracking-wider sm:tracking-widest whitespace-nowrap",
                                    SystemStatusKind::Archived => "inline-flex items-center space-x-1 text-[9px] sm:text-[10px] px-2 sm:px-2.5 py-0.5 bg-noir-card border border-noir-border text-noir-dim font-semibold tracking-wider sm:tracking-widest whitespace-nowrap",
                                };

                                view! {
                                    <article
                                        id=sys.id
                                        class="border border-noir-border bg-noir-surface p-4 sm:p-7 space-y-5 sm:space-y-6 scroll-mt-16 transition-colors hover:border-noir-bone animate-panel-in"
                                    >
                                        <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-4">
                                            <div class="space-y-1 min-w-0">
                                                <div class="text-[9px] font-bold text-noir-dim tracking-widest uppercase">
                                                    {format!("{} // {}", sys.index, sys.category)}
                                                </div>
                                                <h2 class="font-display text-base sm:text-xl font-bold text-noir-bone leading-snug">
                                                    {if is_cipher {
                                                        view! { <CipherTitle pattern=sys.name /> }.into_any()
                                                    } else {
                                                        view! { {sys.name} }.into_any()
                                                    }}
                                                </h2>
                                            </div>

                                            <div class="flex flex-wrap items-center gap-2 shrink-0">
                                                <span class=badge_class>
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
                                                            <span>{sys.live_cta}</span>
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
                                                    "TECHNICAL IMPLEMENTATION"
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
                                                "ARCHITECTURE & CAPABILITIES"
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
                            .collect_view()
                    }}
                </div>

                // Cross-Navigation Footer Prompt
                <div class="p-4 sm:p-5 bg-noir-surface border border-noir-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="space-y-0.5">
                        <div class="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                            "NEXT ARCHIVE // 03 PROOF"
                        </div>
                        <div class="text-xs text-noir-ash">
                            "Inspect the verified 30-day D2C revenue, payout, and organic reach screenshots."
                        </div>
                    </div>
                    <A
                        href="/proof"
                        attr:class="w-fit shrink-0 inline-flex items-center space-x-1.5 px-3 py-1.5 bg-noir-bone text-noir-bg text-[10px] font-bold tracking-wider uppercase hover:bg-noir-ochre transition-colors"
                    >
                        <span>"VIEW COMMERCIAL PROOF"</span>
                        <IconArrowRight size=12 />
                    </A>
                </div>
            </div>
        </DossierShell>
    }
}
