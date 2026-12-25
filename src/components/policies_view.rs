use std::time::Duration;

use leptos::prelude::*;
use leptos_router::components::A;

use crate::components::dossier_shell::DossierShell;
use crate::components::icons::{
    IconAlertTriangle, IconArrowLeft, IconCheck, IconCode2, IconCoffee, IconCopy, IconExternalLink,
    IconFileText, IconLock, IconMail, IconScale, IconShieldCheck,
};

#[derive(Clone, Copy, PartialEq, Eq)]
pub enum PolicyTab {
    All,
    Terms,
    Privacy,
}

#[component]
pub fn PoliciesView(#[prop(default = PolicyTab::All)] initial_tab: PolicyTab) -> impl IntoView {
    let (active_tab, set_active_tab) = signal(initial_tab);
    let (copied_link, set_copied_link) = signal(false);

    let handle_copy_link = move |_| {
        if let Some(win) = web_sys::window() {
            if let Ok(href) = win.location().href() {
                let _ = win.navigator().clipboard().write_text(&href);
                let _ = set_copied_link.try_set(true);
                set_timeout(
                    move || {
                        let _ = set_copied_link.try_set(false);
                    },
                    Duration::from_secs(2),
                );
            }
        }
    };

    view! {
        <DossierShell>
            <div class="space-y-10 animate-fade-up">
                // Header Block
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <span class="text-[11px] text-noir-ochre tracking-widest uppercase">
                            "// 05 — STATUTORY DEFENSE DIRECTORY"
                        </span>
                        <div class="flex items-center space-x-3">
                            <button
                                type="button"
                                on:click=handle_copy_link
                                class="px-2 py-0.5 bg-noir-surface border border-noir-border text-[10px] text-noir-ash hover:text-noir-bone hover:border-noir-ochre flex items-center space-x-1 transition-colors cursor-pointer"
                            >
                                <Show
                                    when=move || copied_link.get()
                                    fallback=|| view! { <IconCopy size=11 /> }
                                >
                                    <IconCheck size=11 class="text-noir-ochre" />
                                </Show>
                                <span>{move || if copied_link.get() { "COPIED" } else { "COPY URL" }}</span>
                            </button>
                            <A
                                href="/"
                                attr:class="inline-flex items-center space-x-1 text-[11px] text-noir-ash hover:text-noir-bone transition-colors"
                            >
                                <IconArrowLeft size=12 />
                                <span>"INDEX"</span>
                            </A>
                        </div>
                    </div>

                    <div class="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-surface border border-noir-border text-[10px] text-noir-ochre uppercase tracking-widest">
                        <IconShieldCheck size=12 />
                        <span>"Sovereign Creator Legal Shield • v2026.04"</span>
                    </div>

                    <h1 class="font-display font-bold text-2xl sm:text-3xl text-noir-bone tracking-tight">
                        "Statutory Policies & Defense Charter"
                    </h1>

                    <p class="text-xs sm:text-sm text-noir-ash leading-relaxed">
                        "This digital platform ("
                        <span class="text-noir-bone">"ursabastin.me"</span>
                        ") operates as the personal archive, independent research notebook, and non-commercial dossier of URSABASTIN. The policies below establish comprehensive legal protections regarding personal non-commercial content, voluntary coffee tips/gratuities, \"as-is\" code distribution, and zero-liability disclaimers."
                    </p>

                    // Tab Selector
                    <div class="flex flex-wrap gap-2 pt-2 border-b border-noir-border pb-4">
                        <button
                            type="button"
                            on:click=move |_| set_active_tab.set(PolicyTab::All)
                            class=move || {
                                if active_tab.get() == PolicyTab::All {
                                    "px-3 py-1.5 text-[11px] uppercase tracking-wider border transition-colors bg-noir-ochre text-noir-bg font-bold border-noir-ochre cursor-pointer"
                                } else {
                                    "px-3 py-1.5 text-[11px] uppercase tracking-wider border transition-colors bg-noir-surface border-noir-border text-noir-ash hover:text-noir-bone cursor-pointer"
                                }
                            }
                        >
                            "[1] ALL POLICIES"
                        </button>
                        <button
                            type="button"
                            on:click=move |_| set_active_tab.set(PolicyTab::Terms)
                            class=move || {
                                if active_tab.get() == PolicyTab::Terms {
                                    "px-3 py-1.5 text-[11px] uppercase tracking-wider border transition-colors bg-noir-ochre text-noir-bg font-bold border-noir-ochre cursor-pointer"
                                } else {
                                    "px-3 py-1.5 text-[11px] uppercase tracking-wider border transition-colors bg-noir-surface border-noir-border text-noir-ash hover:text-noir-bone cursor-pointer"
                                }
                            }
                        >
                            "[2] TERMS & TIPPING"
                        </button>
                        <button
                            type="button"
                            on:click=move |_| set_active_tab.set(PolicyTab::Privacy)
                            class=move || {
                                if active_tab.get() == PolicyTab::Privacy {
                                    "px-3 py-1.5 text-[11px] uppercase tracking-wider border transition-colors bg-noir-ochre text-noir-bg font-bold border-noir-ochre cursor-pointer"
                                } else {
                                    "px-3 py-1.5 text-[11px] uppercase tracking-wider border transition-colors bg-noir-surface border-noir-border text-noir-ash hover:text-noir-bone cursor-pointer"
                                }
                            }
                        >
                            "[3] PRIVACY CHARTER"
                        </button>
                    </div>
                </div>

                // POLICY 1: MASTER TERMS OF SERVICE
                <Show when=move || matches!(active_tab.get(), PolicyTab::All | PolicyTab::Terms)>
                    <section
                        id="terms"
                        class="bg-noir-surface border border-noir-border p-5 sm:p-7 space-y-6 animate-panel-in"
                    >
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-noir-border pb-4">
                            <div class="flex items-center space-x-2">
                                <IconFileText size=16 class="text-noir-ochre" />
                                <h2 class="font-display font-bold text-base sm:text-lg uppercase tracking-wider text-noir-bone">
                                    "Master Terms of Service & Creator Defense Charter"
                                </h2>
                            </div>
                            <span class="bg-noir-bg px-2 py-0.5 border border-noir-border text-[10px] text-noir-ochre tracking-widest">
                                "URS-TOS-01"
                            </span>
                        </div>

                        <div class="space-y-5 text-xs text-noir-ash leading-relaxed">
                            <div>
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                                    <span class="text-noir-ochre">"§ 1."</span>
                                    " Platform Scope & Independent Creator Nature"
                                </h3>
                                <p>
                                    "This website is the personal, independent brand portfolio, research notebook, and technical laboratory of URSABASTIN. It is not an agency, open public marketplace, employment brokerage, or formal advisory service. By accessing this platform or its associated repositories, you irrevocably agree to be bound by these terms. If you do not agree, your sole remedy is to cease navigation immediately."
                                </p>
                            </div>

                            <div class="bg-noir-bg p-4 border border-noir-border space-y-2">
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs flex items-center space-x-2">
                                    <IconCoffee size=14 class="text-noir-ochre" />
                                    <span>"§ 2. Voluntary Gratuities, Coffee Tips & Non-Commercial Payments"</span>
                                </h3>
                                <ul class="list-disc pl-5 space-y-1.5">
                                    <li>
                                        <strong class="text-noir-bone">"Pure Voluntary Gratuity: "</strong>
                                        "Any payment, micro-donation, Buy Me a Coffee contribution, tipping link, or donation remitted to URSABASTIN is legally classified as an unconditional, voluntary personal gift made solely to support independent creative labor and open-source contributions."
                                    </li>
                                    <li>
                                        <strong class="text-noir-bone">"Zero Quid Pro Quo: "</strong>
                                        "Voluntary contributions convey zero rights, zero equity, zero commercial licenses, zero partnership standing, and zero employment relationship. Tipping does not constitute a retainer and does not obligate URSABASTIN to provide custom consulting, ongoing software support, personal time, or bespoke deliverables."
                                    </li>
                                    <li>
                                        <strong class="text-noir-bone">"Absolute Non-Refundability: "</strong>
                                        "Because contributions are voluntary gratuities, all tips and donations are final, irrevocable, and non-refundable upon payment gateway confirmation. Chargeback attempts against voluntary tips are strictly prohibited and will be contested with audit logs."
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1 flex items-center space-x-1.5">
                                    <IconCode2 size=14 class="text-noir-ochre" />
                                    <span>"§ 3. \"AS-IS\" Digital Artifacts, Code & Software Disclaimer"</span>
                                </h3>
                                <p>
                                    "Any software code snippets, GitHub repositories, configuration templates, or architectural diagrams showcased or downloadable from this platform are provided strictly on an "
                                    <strong class="text-noir-bone">"\"AS IS\""</strong>
                                    " and "
                                    <strong class="text-noir-bone">"\"AS AVAILABLE\""</strong>
                                    " basis, without express or implied warranties of any kind (including warranties of merchantability, fitness for a particular purpose, or non-infringement). You assume 100% of all risks regarding the installation, compilation, execution, security, or deployment of any technical assets."
                                </p>
                            </div>

                            <div class="bg-noir-bg p-4 border border-noir-ochre/40 space-y-2">
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs flex items-center space-x-2">
                                    <IconAlertTriangle size=14 class="text-noir-ochre" />
                                    <span>"§ 4. Absolute Limitation of Liability & Liquidated Damages Ceiling"</span>
                                </h3>
                                <p>
                                    "To the maximum extent permissible by law, in no event shall URSABASTIN, the House of Sabastin, or associates be liable for any direct, indirect, incidental, consequential, special, punitive, or exemplary damages—including but not limited to loss of profits, business disruption, hardware malfunction, data corruption, or third-party platform actions—arising from the use of this website or reliance on its contents."
                                </p>
                                <p class="text-noir-ochre font-semibold">
                                    "LIABILITY CEILING: The total cumulative liability of URSABASTIN for any claim shall under all circumstances be strictly capped at the exact monetary amount remitted by the claimant to URSABASTIN, or ₹0.00 / $0.00 USD for non-commercial visitors."
                                </p>
                            </div>

                            <div>
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1 flex items-center space-x-1.5">
                                    <IconScale size=14 class="text-noir-ochre" />
                                    <span>"§ 5. Non-Advisory & Personal Speculation Disclaimer"</span>
                                </h3>
                                <p>
                                    "All writings, architectural diagrams, systems blueprints, and commentary published on this platform reflect personal philosophical opinions, technical experiments, and creative speculation. Nothing on this website constitutes legal, financial, architectural, medical, or investment counsel."
                                </p>
                            </div>

                            <div>
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1 flex items-center space-x-1.5">
                                    <IconMail size=14 class="text-noir-ochre" />
                                    <span>"§ 6. Mandatory 14-Day Electronic Negotiation Safe Harbor"</span>
                                </h3>
                                <p>
                                    "Prior to the filing of any formal legal claim, administrative grievance, or dispute against URSABASTIN, you agree to deliver a formal written notice detailing the issue to "
                                    <span class="text-noir-bone">"contact@ursabastin.me"</span>
                                    " and engage in good-faith electronic negotiation for at least fourteen (14) business days."
                                </p>
                            </div>

                            <div class="pt-3 border-t border-noir-border text-[11px] text-noir-dim">
                                <p>
                                    <strong class="text-noir-ash">"Governing Jurisdiction: "</strong>
                                    "This Charter and all interactions are governed strictly by the laws of the Republic of India (Indian Contract Act, 1872; Information Technology Act, 2000). Any legal disputes shall fall under the exclusive territorial jurisdiction of the competent civil courts situated within Pune, Maharashtra, India."
                                </p>
                            </div>
                        </div>
                    </section>
                </Show>

                // POLICY 2: STATUTORY PRIVACY POLICY
                <Show when=move || matches!(active_tab.get(), PolicyTab::All | PolicyTab::Privacy)>
                    <section
                        id="privacy"
                        class="bg-noir-surface border border-noir-border p-5 sm:p-7 space-y-6 animate-panel-in"
                    >
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-noir-border pb-4">
                            <div class="flex items-center space-x-2">
                                <IconLock size=16 class="text-noir-ochre" />
                                <h2 class="font-display font-bold text-base sm:text-lg uppercase tracking-wider text-noir-bone">
                                    "Statutory Privacy Policy & Data Protection Charter"
                                </h2>
                            </div>
                            <span class="bg-noir-bg px-2 py-0.5 border border-noir-border text-[10px] text-noir-ochre tracking-widest">
                                "URS-PRV-02"
                            </span>
                        </div>

                        <div class="space-y-5 text-xs text-noir-ash leading-relaxed">
                            <div>
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                                    <span class="text-noir-ochre">"§ 1."</span>
                                    " Data Fiduciary Commitment & Governing Framework"
                                </h3>
                                <p>
                                    "URSABASTIN serves as the Data Fiduciary under the "
                                    <strong class="text-noir-bone">"Digital Personal Data Protection Act, 2023 (DPDPA, India)"</strong>
                                    " and complies with global data minimization principles (including GDPR Article 5). We believe in radical data sovereignty: we collect only what is strictly necessary to transmit signals and maintain platform security."
                                </p>
                            </div>

                            <div>
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                                    <span class="text-noir-ochre">"§ 2."</span>
                                    " Categories of Data Collected"
                                </h3>
                                <ul class="list-disc pl-5 space-y-1">
                                    <li>
                                        <strong class="text-noir-bone">"Voluntary Signal Registrations: "</strong>
                                        "If you voluntarily submit your email address or contact us directly, it is used solely to respond to your inquiry."
                                    </li>
                                    <li>
                                        <strong class="text-noir-bone">"Technical & Network Telemetry: "</strong>
                                        "Standard, non-personally identifiable server logs (IP address, browser user-agent, timestamps, request protocols) collected automatically by edge hosting infrastructure (Vercel) to protect against DDoS attacks."
                                    </li>
                                    <li>
                                        <strong class="text-noir-bone">"Zero Sensitive Personal Data: "</strong>
                                        "We never collect, store, or solicit banking credentials, passwords, biometrics, or government IDs."
                                    </li>
                                </ul>
                            </div>

                            <div class="bg-noir-bg p-4 border border-noir-border">
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                                    <span class="text-noir-ochre">"§ 3."</span>
                                    " Strict Non-Monetization Pledge"
                                </h3>
                                <p>
                                    "URSABASTIN does not sell, rent, monetize, broker, or trade visitor data to commercial advertising brokers, data aggregators, or marketing firms under any circumstance. Your information is never leveraged for commercial surveillance."
                                </p>
                            </div>

                            <div>
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                                    <span class="text-noir-ochre">"§ 4."</span>
                                    " Third-Party Infrastructure Processors"
                                </h3>
                                <p>"To host and deliver this platform, we utilize trusted cloud providers:"</p>
                                <ul class="list-disc pl-5 space-y-1 mt-1">
                                    <li>
                                        <strong class="text-noir-bone">"Vercel Inc.: "</strong>
                                        "Edge hosting, serverless delivery, and TLS 1.3 encryption."
                                    </li>
                                    <li>
                                        <strong class="text-noir-bone">"GitHub Inc.: "</strong>
                                        "Version control and source code repositories."
                                    </li>
                                    <li>
                                        <strong class="text-noir-bone">"Payment Rails (if applicable): "</strong>
                                        "Any voluntary tipping done via third-party platforms (Razorpay, Stripe, Buy Me a Coffee) is processed under their Level-1 PCI-DSS compliant infrastructure."
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                                    <span class="text-noir-ochre">"§ 5."</span>
                                    " Cookies & Client-Side Storage"
                                </h3>
                                <p>
                                    "This site does not deploy behavioral ad tracking cookies. We utilize browser "
                                    <code class="bg-noir-bg px-1 border border-noir-border text-noir-bone">"localStorage"</code>
                                    " exclusively to retain user interface preferences—such as your chosen tactile audio toggle ("
                                    <code class="bg-noir-bg px-1 border border-noir-border text-noir-bone">"ursabastin-sfx"</code>
                                    ")."
                                </p>
                            </div>

                            <div>
                                <h3 class="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                                    <span class="text-noir-ochre">"§ 6."</span>
                                    " Rights of Data Principals & Grievance Redressal"
                                </h3>
                                <p>
                                    "Under the DPDPA 2023, you retain the statutory right to request access to any personal data you have submitted, demand immediate correction of inaccuracies, or mandate complete erasure."
                                </p>
                                <div class="mt-3 p-3.5 bg-noir-bg border border-noir-border flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <span class="text-[10px] text-noir-dim uppercase block tracking-wider">
                                            "Compliance Directorate"
                                        </span>
                                        <span class="text-xs font-semibold text-noir-bone">
                                            "contact@ursabastin.me"
                                        </span>
                                    </div>
                                    <a
                                        href="mailto:contact@ursabastin.me?subject=Data%20Privacy%20Request"
                                        class="px-3 py-1.5 bg-noir-ochre text-noir-bg text-[11px] font-bold uppercase tracking-wider inline-flex items-center space-x-1.5 hover:bg-noir-bone transition-colors"
                                    >
                                        <span>"SUBMIT INQUIRY"</span>
                                        <IconExternalLink size=11 />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>
                </Show>
            </div>
        </DossierShell>
    }
}
