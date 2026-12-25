use leptos::prelude::*;
use leptos_router::components::A;

use crate::components::commercial_proof::CommercialProofSection;
use crate::components::dossier_shell::DossierShell;
use crate::components::icons::{IconArrowLeft, IconArrowRight};

#[component]
pub fn ProofPage() -> impl IntoView {
    view! {
        <DossierShell>
            <div class="space-y-8 sm:space-y-10">
                // Page Header
                <div class="space-y-3 animate-fade-up">
                    <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                            "// 03 — COMMERCIAL TRACK RECORD & RECEIPTS"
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
                        "Verified Execution: Gross Volume vs. Settled Bank Profit."
                    </h1>
                    <p class="text-xs sm:text-sm text-noir-ash leading-relaxed">
                        "Online dashboards routinely inflate gross order screenshots while hiding delivery rates, returns, and real profit. Every receipt below separates placed volume from fulfilled sales and actual bank payouts."
                    </p>
                </div>

                // Dedicated Full Proof Dossier + 6-Image Keyboard Lightbox
                <CommercialProofSection />

                // Cross-Navigation Footer Prompt
                <div class="p-4 sm:p-5 bg-noir-surface border border-noir-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="space-y-0.5">
                        <div class="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                            "NEXT ARCHIVE // 04 JOURNAL"
                        </div>
                        <div class="text-xs text-noir-ash">
                            "Read the operating methodology behind AI orchestration, offline CS study, and daily craft."
                        </div>
                    </div>
                    <A
                        href="/journal"
                        attr:class="w-fit shrink-0 inline-flex items-center space-x-1.5 px-3 py-1.5 bg-noir-bone text-noir-bg text-[10px] font-bold tracking-wider uppercase hover:bg-noir-ochre transition-colors"
                    >
                        <span>"OPEN JOURNAL"</span>
                        <IconArrowRight size=12 />
                    </A>
                </div>
            </div>
        </DossierShell>
    }
}
