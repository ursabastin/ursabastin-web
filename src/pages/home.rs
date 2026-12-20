use leptos::prelude::*;
use leptos_router::components::A;

use crate::components::cipher_title::CipherTitle;
use crate::components::commercial_proof::CommercialProofSection;
use crate::components::dossier_shell::DossierShell;
use crate::components::icons::{
    IconArrowRight, IconArrowUpRight, IconChevronDown, IconChevronUp, IconGamepad2, IconSparkles,
};
use crate::components::viewport_loop_video::ViewportLoopVideo;
use crate::data::projects::{FUTURE_PROJECT, SHIPPED_SYSTEMS};

#[component]
pub fn HomePage() -> impl IntoView {
    let (expanded_id, set_expanded_id) = signal::<Option<&'static str>>(Some("brain-os"));

    view! {
        <DossierShell>
            <div class="space-y-10 sm:space-y-12">
                // Core Disclosure & Positioning
                <section class="space-y-3.5 sm:space-y-4 animate-fade-up">
                    <div class="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase leading-snug">
                        <IconSparkles size=11 class="shrink-0" />
                        <span>"HUMAN PRODUCT DIRECTION • AI EXECUTION • OFFLINE STUDY"</span>
                    </div>

                    <h1 class="font-display text-xl sm:text-3xl font-bold text-noir-bone tracking-tight leading-snug">
                        "Designing systems and directing AI across platforms to build them—while studying foundational engineering offline."
                    </h1>

                    <p class="text-xs sm:text-sm text-noir-ash leading-relaxed">
                        "Every project showcased here is built by defining product scope, architecture, and constraints, then orchestrating AI systems across platforms to generate the implementation."
                    </p>

                    <p class="text-xs text-noir-bone/90 leading-relaxed border-l-2 border-noir-ochre pl-3.5 py-1.5 bg-noir-surface/60">
                        "In parallel, I dedicate time to offline study of computer science and systems foundations without AI assistance. Both tracks run alongside each other."
                    </p>
                </section>

                // The Three-Part Framework
                <section class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 animate-fade-up animate-delay-1">
                    <div class="p-3.5 sm:p-4 bg-noir-surface border border-noir-border space-y-1 transition-all duration-200 hover:border-noir-bone hover:-translate-y-0.5">
                        <div class="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                            "01 // PRODUCT DIRECTION"
                        </div>
                        <div class="text-xs sm:text-sm font-bold text-noir-bone">
                            "Scope & Architecture"
                        </div>
                        <p class="text-xs text-noir-ash leading-relaxed">
                            "Defining what to build, functional workflows, and system constraints."
                        </p>
                    </div>

                    <div class="p-3.5 sm:p-4 bg-noir-surface border border-noir-border space-y-1 transition-all duration-200 hover:border-noir-bone hover:-translate-y-0.5">
                        <div class="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                            "02 // AI ORCHESTRATION"
                        </div>
                        <div class="text-xs sm:text-sm font-bold text-noir-bone">
                            "Multi-Platform Execution"
                        </div>
                        <p class="text-xs text-noir-ash leading-relaxed">
                            "Directing multiple AI models across platforms to implement the full codebase and assets."
                        </p>
                    </div>

                    <div class="p-3.5 sm:p-4 bg-noir-surface border border-noir-border space-y-1 transition-all duration-200 hover:border-noir-bone hover:-translate-y-0.5">
                        <div class="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                            "03 // OFFLINE STUDY"
                        </div>
                        <div class="text-xs sm:text-sm font-bold text-noir-bone">
                            "First Principles"
                        </div>
                        <p class="text-xs text-noir-ash leading-relaxed">
                            "Studying low-level engineering, runtime internals, and system fundamentals offline."
                        </p>
                    </div>
                </section>

                // Current AI-Built Products Showcase
                <section class="space-y-3 animate-fade-up animate-delay-2">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ash tracking-wider sm:tracking-widest uppercase">
                            {format!("// CURRENT AI-BUILT PRODUCTS ({})", SHIPPED_SYSTEMS.len())}
                        </span>
                        <A
                            href="/systems"
                            attr:class="inline-flex items-center space-x-1 text-[10px] sm:text-[11px] font-semibold text-noir-ochre hover:underline shrink-0"
                        >
                            <span>"VIEW FULL DETAILS"</span>
                            <IconArrowRight size=12 />
                        </A>
                    </div>

                    <div class="border border-noir-border divide-y divide-noir-border bg-noir-surface">
                        {SHIPPED_SYSTEMS
                            .iter()
                            .map(|sys| {
                                let sys_id = sys.id;
                                let is_cipher = sys.name.contains('*');
                                let details_href = format!("/systems#{}", sys.id);
                                view! {
                                    <div class="transition-colors">
                                        <button
                                            type="button"
                                            on:click=move |_| {
                                                set_expanded_id.update(|prev| {
                                                    if *prev == Some(sys_id) {
                                                        *prev = None;
                                                    } else {
                                                        *prev = Some(sys_id);
                                                    }
                                                });
                                            }
                                            class="w-full text-left p-3.5 sm:p-5 hover:bg-noir-card/60 transition-colors flex items-start justify-between gap-3 sm:gap-4 cursor-pointer"
                                        >
                                            <div class="flex items-start space-x-2.5 sm:space-x-3.5 min-w-0 flex-1">
                                                <span class="text-xs text-noir-ochre font-bold pt-0.5 shrink-0">
                                                    {sys.index}
                                                </span>
                                                <div class="space-y-1 min-w-0 flex-1">
                                                    <div class="flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center gap-1.5 sm:gap-2.5">
                                                        <h2 class="font-display text-sm sm:text-lg font-bold text-noir-bone leading-snug">
                                                            {if is_cipher {
                                                                view! { <CipherTitle pattern=sys.name /> }.into_any()
                                                            } else {
                                                                view! { {sys.name} }.into_any()
                                                            }}
                                                        </h2>
                                                        <span class="w-fit text-[9px] sm:text-[10px] px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-semibold tracking-wider sm:tracking-widest whitespace-nowrap">
                                                            {sys.status}
                                                        </span>
                                                    </div>
                                                    <p class="text-xs text-noir-ash leading-snug">
                                                        {sys.subtitle}
                                                    </p>
                                                </div>
                                            </div>

                                            <div class="flex items-center space-x-1.5 shrink-0 pt-0.5 text-noir-dim">
                                                <span class="hidden sm:inline text-[10px] tracking-widest">
                                                    {move || if expanded_id.get() == Some(sys_id) { "HIDE" } else { "OPEN" }}
                                                </span>
                                                <Show
                                                    when=move || expanded_id.get() == Some(sys_id)
                                                    fallback=|| view! { <IconChevronDown size=15 /> }
                                                >
                                                    <IconChevronUp size=15 class="text-noir-bone" />
                                                </Show>
                                            </div>
                                        </button>

                                        <Show when=move || expanded_id.get() == Some(sys_id)>
                                            <div class="px-3.5 sm:px-5 pb-4 sm:pb-5 pt-3 bg-noir-bg/50 border-t border-noir-border space-y-3.5 sm:space-y-4 animate-panel-in">
                                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                                                    <div class="p-3 bg-noir-surface border border-noir-border space-y-1">
                                                        <div class="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
                                                            "HUMAN DIRECTION"
                                                        </div>
                                                        <p class="text-xs text-noir-bone leading-relaxed">
                                                            {sys.human_direction}
                                                        </p>
                                                    </div>

                                                    <div class="p-3 bg-noir-surface border border-noir-border space-y-1">
                                                        <div class="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                                                            "AI IMPLEMENTATION"
                                                        </div>
                                                        <p class="text-xs text-noir-bone leading-relaxed">
                                                            {sys.ai_execution}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                                    {sys.metrics
                                                        .iter()
                                                        .map(|m| {
                                                            view! {
                                                                <div class="px-3 py-2 sm:p-2.5 bg-noir-surface border border-noir-border flex items-center justify-between sm:block gap-2">
                                                                    <div class="text-[9px] text-noir-dim tracking-wider sm:tracking-widest uppercase">
                                                                        {m.label}
                                                                    </div>
                                                                    <div class="text-xs font-bold text-noir-bone sm:mt-0.5">
                                                                        {m.value}
                                                                    </div>
                                                                </div>
                                                            }
                                                        })
                                                        .collect_view()}
                                                </div>

                                                <div class="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-3 text-[11px]">
                                                    {sys.live_url.map(|url| {
                                                        view! {
                                                            <a
                                                                href=url
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                class="inline-flex items-center justify-center space-x-1.5 px-3 py-2 sm:py-1.5 bg-noir-bone text-noir-bg font-bold tracking-wider hover:bg-noir-ochre transition-colors"
                                                            >
                                                                <span>"VISIT LIVE PRODUCT"</span>
                                                                <IconArrowUpRight size=12 />
                                                            </a>
                                                        }
                                                    })}
                                                    <A
                                                        href=details_href.clone()
                                                        attr:class="inline-flex items-center justify-center space-x-1.5 px-3 py-2 sm:py-1.5 bg-noir-surface border border-noir-border text-noir-bone font-semibold hover:border-noir-bone transition-colors"
                                                    >
                                                        <span>"FULL BREAKDOWN"</span>
                                                        <IconArrowRight size=12 />
                                                    </A>
                                                </div>
                                            </div>
                                        </Show>
                                    </div>
                                }
                            })
                            .collect_view()}
                    </div>
                </section>

                // Verified Past Execution & Proof of Deeds
                <CommercialProofSection />

                // Active Showcase: logs
                <section class="space-y-3 animate-fade-up animate-delay-4">
                    <div class="flex items-center justify-between gap-1.5">
                        <span class="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                            "// ACTIVE SHOWCASE"
                        </span>
                        <span class="inline-flex items-center space-x-1 text-[9px] sm:text-[10px] text-noir-dim tracking-wider sm:tracking-widest uppercase">
                            <IconSparkles size=11 class="text-noir-ochre shrink-0" />
                            <span>{FUTURE_PROJECT.status}</span>
                        </span>
                    </div>

                    <div class="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-3 transition-colors hover:border-noir-bone">
                        <div class="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                            <div class="space-y-1 min-w-0">
                                <div class="text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                                    {FUTURE_PROJECT.code}
                                </div>
                                <div class="flex flex-wrap items-baseline gap-2">
                                    <h2 class="font-display text-lg sm:text-2xl font-bold text-noir-bone">
                                        {FUTURE_PROJECT.name}
                                    </h2>
                                    <span class="font-mono text-xs sm:text-sm text-noir-dim">
                                        "- active project"
                                    </span>
                                </div>
                                <p class="text-xs text-noir-ash leading-snug">
                                    {FUTURE_PROJECT.subtitle}
                                </p>
                            </div>

                            <span class="w-fit shrink-0 inline-flex items-center space-x-1.5 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-noir-ochre text-[9px] sm:text-[10px] font-bold tracking-wider sm:tracking-widest uppercase">
                                <span>{FUTURE_PROJECT.status}</span>
                            </span>
                        </div>
                    </div>
                </section>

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
