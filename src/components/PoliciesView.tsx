"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  Lock,
  Coffee,
  Code2,
  AlertTriangle,
  Scale,
  Mail,
  ArrowLeft,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import DossierShell from "@/components/DossierShell";

interface PoliciesViewProps {
  initialTab?: "all" | "terms" | "privacy";
}

export default function PoliciesView({ initialTab = "all" }: PoliciesViewProps) {
  const [activeTab, setActiveTab] = useState<"all" | "terms" | "privacy">(initialTab);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <DossierShell>
      <div className="space-y-10">
        {/* Header Block */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-noir-ochre tracking-widest uppercase">
              {"//"} 03 — STATUTORY DEFENSE DIRECTORY
            </span>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleCopyLink}
                className="px-2 py-0.5 bg-noir-surface border border-noir-border text-[10px] text-noir-ash hover:text-noir-bone hover:border-noir-ochre flex items-center space-x-1 transition-colors"
              >
                {copiedLink ? (
                  <Check size={11} className="text-noir-ochre" />
                ) : (
                  <Copy size={11} />
                )}
                <span>{copiedLink ? "COPIED" : "COPY URL"}</span>
              </button>
              <Link
                href="/"
                className="inline-flex items-center space-x-1 text-[11px] text-noir-ash hover:text-noir-bone transition-colors"
              >
                <ArrowLeft size={12} />
                <span>INDEX</span>
              </Link>
            </div>
          </div>

          <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-surface border border-noir-border text-[10px] text-noir-ochre uppercase tracking-widest">
            <ShieldCheck size={12} />
            <span>Sovereign Creator Legal Shield • v2026.04</span>
          </div>

          <h1 className="font-display font-bold text-2xl sm:text-3xl text-noir-bone tracking-tight">
            Statutory Policies &amp; Defense Charter
          </h1>

          <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
            This digital platform (<span className="text-noir-bone">ursabastin.me</span>) operates as the personal archive, independent research notebook, and non-commercial dossier of URSABASTIN. The policies below establish comprehensive legal protections regarding personal non-commercial content, voluntary coffee tips/gratuities, &quot;as-is&quot; code distribution, and zero-liability disclaimers.
          </p>

          {/* Tab Selector */}
          <div className="flex flex-wrap gap-2 pt-2 border-b border-noir-border pb-4">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 text-[11px] uppercase tracking-wider border transition-colors ${
                activeTab === "all"
                  ? "bg-noir-ochre text-noir-bg font-bold border-noir-ochre"
                  : "bg-noir-surface border-noir-border text-noir-ash hover:text-noir-bone"
              }`}
            >
              [1] ALL POLICIES
            </button>
            <button
              onClick={() => setActiveTab("terms")}
              className={`px-3 py-1.5 text-[11px] uppercase tracking-wider border transition-colors ${
                activeTab === "terms"
                  ? "bg-noir-ochre text-noir-bg font-bold border-noir-ochre"
                  : "bg-noir-surface border-noir-border text-noir-ash hover:text-noir-bone"
              }`}
            >
              [2] TERMS &amp; TIPPING
            </button>
            <button
              onClick={() => setActiveTab("privacy")}
              className={`px-3 py-1.5 text-[11px] uppercase tracking-wider border transition-colors ${
                activeTab === "privacy"
                  ? "bg-noir-ochre text-noir-bg font-bold border-noir-ochre"
                  : "bg-noir-surface border-noir-border text-noir-ash hover:text-noir-bone"
              }`}
            >
              [3] PRIVACY CHARTER
            </button>
          </div>
        </div>

        {/* POLICY 1: MASTER TERMS OF SERVICE & CREATOR DEFENSE CHARTER */}
        {(activeTab === "all" || activeTab === "terms") && (
          <section
            id="terms"
            className="bg-noir-surface border border-noir-border p-5 sm:p-7 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-noir-border pb-4">
              <div className="flex items-center space-x-2">
                <FileText size={16} className="text-noir-ochre" />
                <h2 className="font-display font-bold text-base sm:text-lg uppercase tracking-wider text-noir-bone">
                  Master Terms of Service &amp; Creator Defense Charter
                </h2>
              </div>
              <span className="bg-noir-bg px-2 py-0.5 border border-noir-border text-[10px] text-noir-ochre tracking-widest">
                URS-TOS-01
              </span>
            </div>

            <div className="space-y-5 text-xs text-noir-ash leading-relaxed">
              {/* Article 1 */}
              <div>
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                  <span className="text-noir-ochre">§ 1.</span> Platform Scope &amp; Independent Creator Nature
                </h3>
                <p>
                  This website is the personal, independent brand portfolio, research notebook, and technical laboratory of URSABASTIN. It is not an agency, open public marketplace, employment brokerage, or formal advisory service. By accessing this platform or its associated repositories, you irrevocably agree to be bound by these terms. If you do not agree, your sole remedy is to cease navigation immediately.
                </p>
              </div>

              {/* Article 2 */}
              <div className="bg-noir-bg p-4 border border-noir-border space-y-2">
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs flex items-center space-x-2">
                  <Coffee size={14} className="text-noir-ochre" />
                  <span>§ 2. Voluntary Gratuities, Coffee Tips &amp; Non-Commercial Payments</span>
                </h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong className="text-noir-bone">Pure Voluntary Gratuity:</strong> Any payment, micro-donation, Buy Me a Coffee contribution, tipping link, or donation remitted to URSABASTIN is legally classified as an unconditional, voluntary personal gift made solely to support independent creative labor and open-source contributions.
                  </li>
                  <li>
                    <strong className="text-noir-bone">Zero Quid Pro Quo:</strong> Voluntary contributions convey zero rights, zero equity, zero commercial licenses, zero partnership standing, and zero employment relationship. Tipping does not constitute a retainer and does not obligate URSABASTIN to provide custom consulting, ongoing software support, personal time, or bespoke deliverables.
                  </li>
                  <li>
                    <strong className="text-noir-bone">Absolute Non-Refundability:</strong> Because contributions are voluntary gratuities, all tips and donations are final, irrevocable, and non-refundable upon payment gateway confirmation. Chargeback attempts against voluntary tips are strictly prohibited and will be contested with audit logs.
                  </li>
                </ul>
              </div>

              {/* Article 3 */}
              <div>
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1 flex items-center space-x-1.5">
                  <Code2 size={14} className="text-noir-ochre" />
                  <span>§ 3. &quot;AS-IS&quot; Digital Artifacts, Code &amp; Software Disclaimer</span>
                </h3>
                <p>
                  Any software code snippets, GitHub repositories, configuration templates, or architectural diagrams showcased or downloadable from this platform are provided strictly on an <strong className="text-noir-bone">&quot;AS IS&quot;</strong> and <strong className="text-noir-bone">&quot;AS AVAILABLE&quot;</strong> basis, without express or implied warranties of any kind (including warranties of merchantability, fitness for a particular purpose, or non-infringement). You assume 100% of all risks regarding the installation, compilation, execution, security, or deployment of any technical assets.
                </p>
              </div>

              {/* Article 4 */}
              <div className="bg-noir-bg p-4 border border-noir-ochre/40 space-y-2">
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs flex items-center space-x-2">
                  <AlertTriangle size={14} className="text-noir-ochre" />
                  <span>§ 4. Absolute Limitation of Liability &amp; Liquidated Damages Ceiling</span>
                </h3>
                <p>
                  To the maximum extent permissible by law, in no event shall URSABASTIN, the House of Sabastin, or associates be liable for any direct, indirect, incidental, consequential, special, punitive, or exemplary damages—including but not limited to loss of profits, business disruption, hardware malfunction, data corruption, or third-party platform actions—arising from the use of this website or reliance on its contents.
                </p>
                <p className="text-noir-ochre font-semibold">
                  LIABILITY CEILING: The total cumulative liability of URSABASTIN for any claim shall under all circumstances be strictly capped at the exact monetary amount remitted by the claimant to URSABASTIN, or ₹0.00 / $0.00 USD for non-commercial visitors.
                </p>
              </div>

              {/* Article 5 */}
              <div>
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1 flex items-center space-x-1.5">
                  <Scale size={14} className="text-noir-ochre" />
                  <span>§ 5. Non-Advisory &amp; Personal Speculation Disclaimer</span>
                </h3>
                <p>
                  All writings, architectural diagrams, systems blueprints, and commentary published on this platform reflect personal philosophical opinions, technical experiments, and creative speculation. Nothing on this website constitutes legal, financial, architectural, medical, or investment counsel.
                </p>
              </div>

              {/* Article 6 */}
              <div>
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1 flex items-center space-x-1.5">
                  <Mail size={14} className="text-noir-ochre" />
                  <span>§ 6. Mandatory 14-Day Electronic Negotiation Safe Harbor</span>
                </h3>
                <p>
                  Prior to the filing of any formal legal claim, administrative grievance, or dispute against URSABASTIN, you agree to deliver a formal written notice detailing the issue to <span className="text-noir-bone">contact@ursabastin.me</span> and engage in good-faith electronic negotiation for at least fourteen (14) business days.
                </p>
              </div>

              {/* Article 7 */}
              <div className="pt-3 border-t border-noir-border text-[11px] text-noir-dim">
                <p>
                  <strong className="text-noir-ash">Governing Jurisdiction:</strong> This Charter and all interactions are governed strictly by the laws of the Republic of India (Indian Contract Act, 1872; Information Technology Act, 2000). Any legal disputes shall fall under the exclusive territorial jurisdiction of the competent civil courts situated within Pune, Maharashtra, India.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* POLICY 2: STATUTORY PRIVACY POLICY & DATA PROTECTION CHARTER */}
        {(activeTab === "all" || activeTab === "privacy") && (
          <section
            id="privacy"
            className="bg-noir-surface border border-noir-border p-5 sm:p-7 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-noir-border pb-4">
              <div className="flex items-center space-x-2">
                <Lock size={16} className="text-noir-ochre" />
                <h2 className="font-display font-bold text-base sm:text-lg uppercase tracking-wider text-noir-bone">
                  Statutory Privacy Policy &amp; Data Protection Charter
                </h2>
              </div>
              <span className="bg-noir-bg px-2 py-0.5 border border-noir-border text-[10px] text-noir-ochre tracking-widest">
                URS-PRV-02
              </span>
            </div>

            <div className="space-y-5 text-xs text-noir-ash leading-relaxed">
              <div>
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                  <span className="text-noir-ochre">§ 1.</span> Data Fiduciary Commitment &amp; Governing Framework
                </h3>
                <p>
                  URSABASTIN serves as the Data Fiduciary under the <strong className="text-noir-bone">Digital Personal Data Protection Act, 2023 (DPDPA, India)</strong> and complies with global data minimization principles (including GDPR Article 5). We believe in radical data sovereignty: we collect only what is strictly necessary to transmit signals and maintain platform security.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                  <span className="text-noir-ochre">§ 2.</span> Categories of Data Collected
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong className="text-noir-bone">Voluntary Signal Registrations:</strong> If you voluntarily submit your email address or contact us directly, it is used solely to respond to your inquiry.
                  </li>
                  <li>
                    <strong className="text-noir-bone">Technical &amp; Network Telemetry:</strong> Standard, non-personally identifiable server logs (IP address, browser user-agent, timestamps, request protocols) collected automatically by edge hosting infrastructure (Vercel) to protect against DDoS attacks.
                  </li>
                  <li>
                    <strong className="text-noir-bone">Zero Sensitive Personal Data:</strong> We never collect, store, or solicit banking credentials, passwords, biometrics, or government IDs.
                  </li>
                </ul>
              </div>

              <div className="bg-noir-bg p-4 border border-noir-border">
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                  <span className="text-noir-ochre">§ 3.</span> Strict Non-Monetization Pledge
                </h3>
                <p>
                  URSABASTIN does not sell, rent, monetize, broker, or trade visitor data to commercial advertising brokers, data aggregators, or marketing firms under any circumstance. Your information is never leveraged for commercial surveillance.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                  <span className="text-noir-ochre">§ 4.</span> Third-Party Infrastructure Processors
                </h3>
                <p>To host and deliver this platform, we utilize trusted cloud providers:</p>
                <ul className="list-disc pl-5 space-y-1 mt-1">
                  <li><strong className="text-noir-bone">Vercel Inc.:</strong> Edge hosting, serverless delivery, and TLS 1.3 encryption.</li>
                  <li><strong className="text-noir-bone">GitHub Inc.:</strong> Version control and source code repositories.</li>
                  <li><strong className="text-noir-bone">Payment Rails (if applicable):</strong> Any voluntary tipping done via third-party platforms (Razorpay, Stripe, Buy Me a Coffee) is processed under their Level-1 PCI-DSS compliant infrastructure.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                  <span className="text-noir-ochre">§ 5.</span> Cookies &amp; Client-Side Storage
                </h3>
                <p>
                  This site does not deploy behavioral ad tracking cookies. We utilize browser <code className="bg-noir-bg px-1 border border-noir-border text-noir-bone">localStorage</code> exclusively to retain user interface preferences—such as your chosen tactile audio toggle (<code className="bg-noir-bg px-1 border border-noir-border text-noir-bone">ursabastin-sfx</code>).
                </p>
              </div>

              <div>
                <h3 className="font-bold text-noir-bone uppercase tracking-wider text-xs mb-1">
                  <span className="text-noir-ochre">§ 6.</span> Rights of Data Principals &amp; Grievance Redressal
                </h3>
                <p>
                  Under the DPDPA 2023, you retain the statutory right to request access to any personal data you have submitted, demand immediate correction of inaccuracies, or mandate complete erasure.
                </p>
                <div className="mt-3 p-3.5 bg-noir-bg border border-noir-border flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-noir-dim uppercase block tracking-wider">
                      Compliance Directorate
                    </span>
                    <span className="text-xs font-semibold text-noir-bone">
                      contact@ursabastin.me
                    </span>
                  </div>
                  <a
                    href="mailto:contact@ursabastin.me?subject=Data%20Privacy%20Request"
                    className="px-3 py-1.5 bg-noir-ochre text-noir-bg text-[11px] font-bold uppercase tracking-wider inline-flex items-center space-x-1.5 hover:bg-noir-bone transition-colors"
                  >
                    <span>SUBMIT INQUIRY</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </DossierShell>
  );
}
