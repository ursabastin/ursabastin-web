use leptos::prelude::*;
use web_sys::KeyboardEvent;

use crate::components::icons::{
    IconAlertCircle, IconCheckCircle2, IconChevronLeft, IconChevronRight, IconMaximize2,
    IconShieldCheck, IconTrendingUp, IconX,
};
use crate::data::proof::{
    ProofImageItem, EXECUTION_PILLARS, KEY_NUMBERS, PROOF_IMAGES, STORY_PARAGRAPHS, SUMMARY_CODE,
    SUMMARY_HEADLINE, SUMMARY_STATUS, SUMMARY_TITLE,
};

#[component]
pub fn CommercialProofSection() -> impl IntoView {
    let (selected_index, set_selected_index) = signal::<Option<usize>>(None);
    let (show_all_pillars, set_show_all_pillars) = signal(true);

    // Keyboard navigation (Esc / Left / Right) when lightbox is open
    let _key_handle = window_event_listener(leptos::ev::keydown, move |e: KeyboardEvent| {
        let Some(idx) = selected_index.try_get_untracked().flatten() else {
            return;
        };
        match e.key().as_str() {
            "Escape" => {
                let _ = set_selected_index.try_set(None);
            }
            "ArrowLeft" => {
                let _ = set_selected_index
                    .try_set(Some((idx + PROOF_IMAGES.len() - 1) % PROOF_IMAGES.len()));
            }
            "ArrowRight" => {
                let _ = set_selected_index.try_set(Some((idx + 1) % PROOF_IMAGES.len()));
            }
            _ => {}
        }
    });

    view! {
        <section id="past-execution-proof" class="space-y-3 sm:space-y-4 scroll-mt-16 animate-fade-up animate-delay-3">
            // Section Header Bar
            <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                    "// PAST EXECUTION & PROOF ARCHIVE (6 VERIFIED SCREENSHOTS)"
                </span>
                <span class="w-fit inline-flex items-center space-x-1.5 text-[9px] sm:text-[10px] px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-bold tracking-wider sm:tracking-widest uppercase">
                    <IconShieldCheck size=11 class="shrink-0" />
                    <span>{SUMMARY_STATUS}</span>
                </span>
            </div>

            // Main Dossier Container
            <div class="border-2 border-noir-bone bg-noir-surface p-4 sm:p-7 space-y-5 sm:space-y-6">
                // Top Title & Core Headline
                <div class="space-y-2.5 border-b border-noir-border pb-4">
                    <div class="text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                        {SUMMARY_CODE}
                    </div>
                    <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
                        <h2 class="font-display text-lg sm:text-2xl font-bold text-noir-bone tracking-tight leading-snug">
                            {SUMMARY_TITLE}
                        </h2>
                        <span class="w-fit shrink-0 inline-flex items-center space-x-1 text-[9px] sm:text-[10px] px-2.5 py-1 bg-noir-bone text-noir-bg font-bold tracking-wider sm:tracking-widest uppercase">
                            <IconTrendingUp size=11 class="shrink-0" />
                            <span>"₹5L REAL REVENUE • ₹2L ACTUAL PROFIT"</span>
                        </span>
                    </div>
                    <p class="text-xs sm:text-sm font-semibold text-noir-bone/90 leading-relaxed pt-0.5">
                        {SUMMARY_HEADLINE}
                    </p>
                </div>

                // 6-Card Key Numbers Ledger
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                    {KEY_NUMBERS
                        .iter()
                        .enumerate()
                        .map(|(idx, item)| {
                            let card_class = if idx < 2 {
                                "p-2.5 sm:p-3 border flex flex-col justify-between bg-noir-ochre-muted/60 border-noir-ochre transition-transform duration-200 hover:-translate-y-0.5"
                            } else {
                                "p-2.5 sm:p-3 border flex flex-col justify-between bg-noir-bg border-noir-border transition-transform duration-200 hover:-translate-y-0.5"
                            };
                            view! {
                                <div class=card_class>
                                    <div class="text-[8px] sm:text-[9px] font-bold text-noir-dim tracking-wider sm:tracking-widest uppercase leading-tight">
                                        {item.label}
                                    </div>
                                    <div class="text-sm sm:text-base font-bold text-noir-bone mt-1">
                                        {item.value}
                                    </div>
                                    <div class="text-[10px] text-noir-ash mt-0.5 leading-snug">
                                        {item.sub}
                                    </div>
                                </div>
                            }
                        })
                        .collect_view()}
                </div>

                // Full Story & Why It Was Closed in 30 Days
                <div class="space-y-3 text-xs text-noir-ash leading-relaxed">
                    {STORY_PARAGRAPHS
                        .iter()
                        .enumerate()
                        .map(|(idx, para)| {
                            let p_class = if idx == 2 {
                                "p-3 sm:p-3.5 bg-noir-bg border-l-2 border-noir-ochre text-noir-bone font-medium"
                            } else {
                                ""
                            };
                            view! { <p class=p_class>{*para}</p> }
                        })
                        .collect_view()}
                </div>

                // 4-Part How I Did It Breakdown
                <div class="space-y-2.5">
                    <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-1.5">
                        <span class="text-[9px] sm:text-[10px] font-bold text-noir-dim tracking-wider sm:tracking-widest uppercase leading-snug">
                            "EXECUTION BREAKDOWN (@JORDANBOWN + SOURCING + ORGANIC REELS)"
                        </span>
                        <button
                            type="button"
                            on:click=move |_| set_show_all_pillars.update(|v| *v = !*v)
                            class="shrink-0 text-[10px] font-bold text-noir-ochre hover:underline tracking-wider uppercase cursor-pointer"
                        >
                            {move || if show_all_pillars.get() { "COLLAPSE STEPS" } else { "EXPAND STEPS" }}
                        </button>
                    </div>

                    <Show when=move || show_all_pillars.get()>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 animate-panel-in">
                            {EXECUTION_PILLARS
                                .iter()
                                .map(|pillar| {
                                    view! {
                                        <div class="p-3 sm:p-3.5 bg-noir-bg border border-noir-border space-y-1 transition-colors hover:border-noir-bone">
                                            <div class="text-[9px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                                                {pillar.step}
                                            </div>
                                            <div class="text-xs font-bold text-noir-bone leading-snug">
                                                {pillar.heading}
                                            </div>
                                            <p class="text-[11px] text-noir-ash leading-relaxed">
                                                {pillar.body}
                                            </p>
                                        </div>
                                    }
                                })
                                .collect_view()}
                        </div>
                    </Show>
                </div>

                // Curated High-Weight Proof Gallery
                <div class="space-y-3 pt-1">
                    <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-1">
                        <div class="text-[9px] sm:text-[10px] font-bold text-noir-bone tracking-wider sm:tracking-widest uppercase">
                            "SCREENSHOT ARCHIVE (TAP ANY IMAGE TO ENLARGE)"
                        </div>
                        <div class="text-[10px] text-noir-dim">
                            "Showing 6 curated high-weight proofs"
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                        {PROOF_IMAGES
                            .iter()
                            .enumerate()
                            .map(|(index, proof)| {
                                view! {
                                    <div
                                        id=proof.id
                                        on:click=move |_| set_selected_index.set(Some(index))
                                        class="group cursor-pointer border border-noir-border bg-noir-bg hover:border-noir-bone transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between overflow-hidden"
                                    >
                                        // Top Card Header
                                        <div class="p-3 border-b border-noir-border flex items-start sm:items-center justify-between gap-2 bg-noir-surface/70">
                                            <div class="min-w-0 flex-1">
                                                <div class="text-[9px] font-bold text-noir-ochre tracking-wider uppercase truncate">
                                                    {proof.code}
                                                </div>
                                                <div class="text-xs font-bold text-noir-bone truncate mt-0.5">
                                                    {proof.title}
                                                </div>
                                            </div>
                                            <span class="shrink-0 inline-flex items-center px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre whitespace-nowrap">
                                                {proof.primary_metric}
                                            </span>
                                        </div>

                                        // Image Preview Container
                                        <div class="relative bg-noir-card/50 p-3 flex items-center justify-center min-h-[220px] sm:min-h-[240px] max-h-[300px] sm:max-h-[320px] overflow-hidden">
                                            <img
                                                src=proof.image_url
                                                alt=proof.title
                                                class="max-h-[270px] sm:max-h-[290px] w-auto object-contain border border-noir-border shadow-sm group-hover:scale-[1.03] transition-transform duration-300"
                                                loading="lazy"
                                            />
                                            <div class="absolute bottom-2 right-2 px-2 py-1 bg-noir-bone/90 text-noir-bg text-[9px] font-bold tracking-widest uppercase inline-flex items-center space-x-1 opacity-90 group-hover:opacity-100 transition-opacity">
                                                <IconMaximize2 size=10 />
                                                <span>"INSPECT"</span>
                                            </div>
                                        </div>

                                        // Card Footer Caption
                                        <div class="p-3 border-t border-noir-border space-y-1.5 bg-noir-bg">
                                            <div class="flex flex-wrap items-center justify-between gap-1 text-[10px] font-semibold text-noir-bone">
                                                <span>{proof.secondary_metric}</span>
                                                <span class="text-noir-dim">{proof.date_label}</span>
                                            </div>
                                            <p class="text-[11px] text-noir-ash leading-relaxed">
                                                {proof.caption}
                                            </p>
                                        </div>
                                    </div>
                                }
                            })
                            .collect_view()}
                    </div>
                </div>

                // Reality & Compliance Footnote
                <div class="p-3 bg-noir-bg border border-noir-border flex items-start space-x-2.5 text-[11px] text-noir-ash">
                    <IconCheckCircle2 size=14 class="text-noir-ochre shrink-0 mt-0.5" />
                    <div class="leading-relaxed">
                        <span class="font-bold text-noir-bone">"Context Note: "</span>
                        "This storefront was built applying standard dropshipping and content workflows from "
                        <strong class="text-noir-bone">"@JordanBown"</strong>
                        " and Indian e-commerce practitioners. Out of the ₹21.9 Lakh in gross orders recorded, fulfilled revenue totaled "
                        <strong class="text-noir-bone">"₹5 Lakh"</strong>
                        " with "
                        <strong class="text-noir-bone">"₹2,15,016 (~₹2 Lakh)"</strong>
                        " in settled net profit before concluding the 30-day run."
                    </div>
                </div>
            </div>

            // Full-Screen Lightbox Modal
            {move || {
                selected_index.get().map(|idx| {
                    let item: ProofImageItem = PROOF_IMAGES[idx];
                    view! {
                        <div
                            class="fixed inset-0 z-50 bg-noir-bone/85 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6"
                            on:click=move |_| set_selected_index.set(None)
                        >
                            <div
                                class="bg-noir-surface border-2 border-noir-bone max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-modal-in"
                                on:click=|e| e.stop_propagation()
                            >
                                // Modal Header
                                <div class="p-3 sm:p-4 border-b border-noir-border flex items-start sm:items-center justify-between gap-2 sm:gap-3 bg-noir-bg">
                                    <div class="min-w-0 flex-1">
                                        <div class="text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider uppercase truncate">
                                            {format!("{} • {}", item.code, item.date_label)}
                                        </div>
                                        <h3 class="font-display text-xs sm:text-base font-bold text-noir-bone mt-0.5 leading-snug">
                                            {item.title}
                                        </h3>
                                    </div>

                                    <div class="flex items-center space-x-1 sm:space-x-1.5 shrink-0">
                                        <button
                                            type="button"
                                            on:click=move |_| {
                                                let prev = (idx + PROOF_IMAGES.len() - 1) % PROOF_IMAGES.len();
                                                set_selected_index.set(Some(prev));
                                            }
                                            class="p-1.5 bg-noir-surface border border-noir-border text-noir-bone hover:border-noir-bone transition-colors cursor-pointer"
                                            title="Previous Proof"
                                        >
                                            <IconChevronLeft size=15 />
                                        </button>
                                        <button
                                            type="button"
                                            on:click=move |_| {
                                                let next = (idx + 1) % PROOF_IMAGES.len();
                                                set_selected_index.set(Some(next));
                                            }
                                            class="p-1.5 bg-noir-surface border border-noir-border text-noir-bone hover:border-noir-bone transition-colors cursor-pointer"
                                            title="Next Proof"
                                        >
                                            <IconChevronRight size=15 />
                                        </button>
                                        <button
                                            type="button"
                                            on:click=move |_| set_selected_index.set(None)
                                            class="p-1.5 bg-noir-bone text-noir-bg hover:bg-noir-ochre transition-colors cursor-pointer"
                                            title="Close"
                                        >
                                            <IconX size=15 />
                                        </button>
                                    </div>
                                </div>

                                // Modal Image Body
                                <div class="flex-1 overflow-y-auto p-3 sm:p-4 bg-noir-card/40 flex items-center justify-center">
                                    <img
                                        src=item.image_url
                                        alt=item.title
                                        class="max-h-[58vh] sm:max-h-[62vh] w-auto object-contain border border-noir-border shadow-md"
                                    />
                                </div>

                                // Modal Footer Details
                                <div class="p-3 sm:p-4 border-t border-noir-border bg-noir-bg space-y-2">
                                    <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-1.5 text-xs">
                                        <span class="font-bold text-noir-bone">
                                            {item.subtitle}
                                        </span>
                                        <span class="w-fit px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-bold text-[10px] tracking-wider">
                                            {format!("{} • {}", item.primary_metric, item.secondary_metric)}
                                        </span>
                                    </div>
                                    <p class="text-xs text-noir-ash leading-relaxed">
                                        {item.caption}
                                    </p>
                                    <div class="flex items-start space-x-1.5 text-[11px] text-noir-dim pt-0.5">
                                        <IconAlertCircle size=12 class="text-noir-ochre shrink-0 mt-0.5" />
                                        <span>{item.technical_note}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    }
                })
            }}
        </section>
    }
}
