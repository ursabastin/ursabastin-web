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
    <div className="relative min-h-screen w-full bg-agitator-paper text-agitator-black font-mono selection:bg-agitator-yellow selection:text-agitator-black">
      {/* Background Textures */}
      <div className="fixed inset-0 bg-agitator-grid opacity-60 pointer-events-none z-0" />
      <div className="fixed inset-0 scanline-overlay pointer-events-none z-0" />

      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-40 w-full border-b-2 border-agitator-black bg-agitator-paper-light shadow-sm">
        <div className="h-1.5 w-full bg-hazard-stripes-sm border-b border-agitator-black" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <Link
              href="/"
              className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-agitator-paper border border-agitator-black text-xs font-bold hover:bg-agitator-yellow transition-colors"
            >
              <ArrowLeft size={13} />
              <span>RETURN TO APEX</span>
            </Link>
            <span className="text-xs font-bold tracking-wider text-agitator-charcoal hidden sm:inline">
              {"//"} STATUTORY DEFENSE DIRECTORY
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyLink}
              className="px-2.5 py-1 bg-agitator-paper-card border border-agitator-black text-xs font-bold flex items-center space-x-1 hover:bg-agitator-black hover:text-white transition-all"
            >
              {copiedLink ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
              <span>{copiedLink ? "LINK COPIED" : "COPY URL"}</span>
            </button>
            <span className="px-2 py-0.5 bg-agitator-black text-agitator-yellow text-[10px] font-extrabold uppercase tracking-widest shadow-brutal-sm">
              LEGAL v2026.04
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        {/* Header Block */}
        <div className="mb-10 text-left space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-agitator-yellow border-2 border-agitator-black shadow-brutal-sm text-xs font-bold uppercase tracking-wider">
            <ShieldCheck size={14} className="text-agitator-black" />
            <span>Sovereign Creator Legal Shield</span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl text-agitator-black uppercase tracking-tight leading-none drop-shadow-[3px_3px_0px_#FFE600]">
            STATUTORY POLICIES & DEFENSE CHARTER
          </h1>

          <p className="text-xs sm:text-sm text-agitator-charcoal leading-relaxed max-w-3xl">
            This digital platform (<span className="font-bold text-agitator-black">ursabastin.me</span>) operates as the personal brand, independent research repository, and creative showcase of URSABASTIN under the House of Sabastin operational architecture. The policies below establish comprehensive legal protections regarding personal non-commercial content, voluntary coffee tips/gratuities, &quot;as-is&quot; code distribution, and zero-liability disclaimers.
          </p>

          {/* Tab Selector */}
          <div className="flex flex-wrap gap-2 pt-2 border-b-2 border-agitator-black pb-4">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-2 border-agitator-black transition-all ${
                activeTab === "all"
                  ? "bg-agitator-black text-agitator-yellow shadow-brutal-sm"
                  : "bg-agitator-paper hover:bg-agitator-paper-card text-agitator-charcoal"
              }`}
            >
              [1] ALL POLICIES
            </button>
            <button
              onClick={() => setActiveTab("terms")}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-2 border-agitator-black transition-all ${
                activeTab === "terms"
                  ? "bg-agitator-black text-agitator-yellow shadow-brutal-sm"
                  : "bg-agitator-paper hover:bg-agitator-paper-card text-agitator-charcoal"
              }`}
            >
              [2] TERMS OF SERVICE &amp; TIPPING
            </button>
            <button
              onClick={() => setActiveTab("privacy")}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-2 border-agitator-black transition-all ${
                activeTab === "privacy"
                  ? "bg-agitator-black text-agitator-yellow shadow-brutal-sm"
                  : "bg-agitator-paper hover:bg-agitator-paper-card text-agitator-charcoal"
              }`}
            >
              [3] PRIVACY &amp; DATA CHARTER
            </button>
          </div>
        </div>

        {/* POLICY 1: MASTER TERMS OF SERVICE & CREATOR DEFENSE CHARTER */}
        {(activeTab === "all" || activeTab === "terms") && (
          <section id="terms" className="mb-14 bg-agitator-paper-light border-3 border-agitator-black p-6 sm:p-10 shadow-brutal-lg">
            {/* Header Accent */}
            <div className="flex items-center justify-between border-b-2 border-agitator-black pb-4 mb-6">
              <div className="flex items-center space-x-2">
                <FileText size={18} className="text-agitator-red" />
                <span className="font-display font-extrabold text-lg sm:text-xl uppercase tracking-wider text-agitator-black">
                  Master Terms of Service &amp; Creator Defense Charter
                </span>
              </div>
              <span className="bg-agitator-yellow px-2 py-0.5 border border-agitator-black text-[10px] font-extrabold">
                POLICY CODE: URS-TOS-01
              </span>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-agitator-charcoal leading-relaxed">
              {/* Article 1 */}
              <div>
                <h3 className="font-bold text-agitator-black uppercase tracking-wider text-sm mb-1 flex items-center space-x-1.5">
                  <span className="text-agitator-red">§ 1.</span>
                  <span>Platform Scope &amp; Independent Creator Nature</span>
                </h3>
                <p>
                  This website is the personal, independent brand portfolio, research notebook, and technical laboratory of URSABASTIN. It is not an agency, open public marketplace, employment brokerage, or formal advisory service. By accessing this platform or its associated repositories, you irrevocably agree to be bound by these terms. If you do not agree, your sole remedy is to cease navigation immediately.
                </p>
              </div>

              {/* Article 2: Tipping / Coffee / Voluntary Payments */}
              <div className="bg-agitator-paper-card p-4 border-2 border-agitator-black/40 space-y-2">
                <h3 className="font-extrabold text-agitator-black uppercase tracking-wider text-sm flex items-center space-x-2">
                  <Coffee size={16} className="text-agitator-red" />
                  <span>§ 2. Voluntary Gratuities, Coffee Tips &amp; Non-Commercial Payments</span>
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li>
                    <strong className="text-agitator-black">Pure Voluntary Gratuity:</strong> Any payment, micro-donation, Buy Me a Coffee contribution, tipping link, or donation remitted to URSABASTIN is legally classified as an unconditional, voluntary personal gift made solely to support independent creative labor and open-source contributions.
                  </li>
                  <li>
                    <strong className="text-agitator-black">Zero Quid Pro Quo:</strong> Voluntary contributions convey zero rights, zero equity, zero commercial licenses, zero partnership standing, and zero employment relationship. Tipping does not constitute a retainer and does not obligate URSABASTIN to provide custom consulting, ongoing software support, personal time, or bespoke deliverables.
                  </li>
                  <li>
                    <strong className="text-agitator-black">Absolute Non-Refundability:</strong> Because contributions are voluntary gratuities, all tips and donations are final, irrevocable, and non-refundable upon payment gateway confirmation. Chargeback attempts against voluntary tips are strictly prohibited and will be contested with audit logs.
                  </li>
                </ul>
              </div>

              {/* Article 3: As-Is Code & Digital Goods */}
              <div>
                <h3 className="font-bold text-agitator-black uppercase tracking-wider text-sm mb-1 flex items-center space-x-1.5">
                  <Code2 size={16} className="text-agitator-red" />
                  <span>§ 3. &quot;AS-IS&quot; Digital Artifacts, Code &amp; Software Disclaimer</span>
                </h3>
                <p>
                  Any software code snippets, GitHub repositories, configuration templates, or architectural diagrams showcased or downloadable from this platform are provided strictly on an <strong className="text-agitator-black">&quot;AS IS&quot;</strong> and <strong className="text-agitator-black">&quot;AS AVAILABLE&quot;</strong> basis, without express or implied warranties of any kind (including warranties of merchantability, fitness for a particular purpose, or non-infringement). You assume 100% of all risks regarding the installation, compilation, execution, security, or deployment of any technical assets.
                </p>
              </div>

              {/* Article 4: Absolute Limitation of Liability */}
              <div className="bg-agitator-yellow/20 p-4 border-2 border-agitator-black space-y-2">
                <h3 className="font-extrabold text-agitator-black uppercase tracking-wider text-sm flex items-center space-x-2">
                  <AlertTriangle size={16} className="text-agitator-red" />
                  <span>§ 4. Absolute Limitation of Liability &amp; Liquidated Damages Ceiling</span>
                </h3>
                <p>
                  To the maximum extent permissible by law, in no event shall URSABASTIN, the House of Sabastin, or associates be liable for any direct, indirect, incidental, consequential, special, punitive, or exemplary damages—including but not limited to loss of profits, business disruption, hardware malfunction, data corruption, or third-party platform actions—arising from the use of this website or reliance on its contents.
                </p>
                <p className="font-bold text-agitator-black text-xs">
                  LIABILITY CEILING: The total cumulative liability of URSABASTIN for any claim shall under all circumstances be strictly capped at the exact monetary amount remitted by the claimant to URSABASTIN, or ₹0.00 / $0.00 USD for non-commercial visitors.
                </p>
              </div>

              {/* Article 5: Disclaimer of Professional Advice */}
              <div>
                <h3 className="font-bold text-agitator-black uppercase tracking-wider text-sm mb-1 flex items-center space-x-1.5">
                  <Scale size={16} className="text-agitator-red" />
                  <span>§ 5. Non-Advisory &amp; Personal Speculation Disclaimer</span>
                </h3>
                <p>
                  All writings, architectural diagrams, systems blueprints, and commentary published on this platform reflect personal philosophical opinions, technical experiments, and creative speculation. Nothing on this website constitutes legal, financial, architectural, medical, or investment counsel.
                </p>
              </div>

              {/* Article 6: Dispute Resolution Safe Harbor */}
              <div>
                <h3 className="font-bold text-agitator-black uppercase tracking-wider text-sm mb-1 flex items-center space-x-1.5">
                  <Mail size={16} className="text-agitator-red" />
                  <span>§ 6. Mandatory 14-Day Electronic Negotiation Safe Harbor</span>
                </h3>
                <p>
                  Prior to the filing of any formal legal claim, administrative grievance, or dispute against URSABASTIN, you agree to deliver a formal written notice detailing the issue to <span className="font-bold text-agitator-black">contact@ursabastin.me</span> and engage in good-faith electronic negotiation for at least fourteen (14) business days.
                </p>
              </div>

              {/* Article 7: Governing Law */}
              <div className="pt-2 border-t border-agitator-black/20 text-xs text-agitator-charcoal">
                <p>
                  <strong>Governing Jurisdiction:</strong> This Charter and all interactions are governed strictly by the laws of the Republic of India (Indian Contract Act, 1872; Information Technology Act, 2000). Any legal disputes shall fall under the exclusive territorial jurisdiction of the competent civil courts situated within Pune, Maharashtra, India.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* POLICY 2: STATUTORY PRIVACY POLICY & DATA PROTECTION CHARTER */}
        {(activeTab === "all" || activeTab === "privacy") && (
          <section id="privacy" className="mb-14 bg-agitator-paper-light border-3 border-agitator-black p-6 sm:p-10 shadow-brutal-lg">
            {/* Header Accent */}
            <div className="flex items-center justify-between border-b-2 border-agitator-black pb-4 mb-6">
              <div className="flex items-center space-x-2">
                <Lock size={18} className="text-agitator-red" />
                <span className="font-display font-extrabold text-lg sm:text-xl uppercase tracking-wider text-agitator-black">
                  Statutory Privacy Policy &amp; Data Protection Charter
                </span>
              </div>
              <span className="bg-agitator-yellow px-2 py-0.5 border border-agitator-black text-[10px] font-extrabold">
                POLICY CODE: URS-PRV-02
              </span>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-agitator-charcoal leading-relaxed">
              {/* Introduction */}
              <div>
                <h3 className="font-bold text-agitator-black uppercase tracking-wider text-sm mb-1">
                  § 1. Data Fiduciary Commitment &amp; Governing Framework
                </h3>
                <p>
                  URSABASTIN serves as the Data Fiduciary under the <strong className="text-agitator-black">Digital Personal Data Protection Act, 2023 (DPDPA, India)</strong> and complies with global data minimization principles (including GDPR Article 5). We believe in radical data sovereignty: we collect only what is strictly necessary to transmit signals and maintain platform security.
                </p>
              </div>

              {/* Categories of Data */}
              <div>
                <h3 className="font-bold text-agitator-black uppercase tracking-wider text-sm mb-1">
                  § 2. Categories of Data Collected
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                  <li>
                    <strong className="text-agitator-black">Voluntary Signal Registrations:</strong> If you voluntarily submit your email address to be notified when the monolith launches, it is stored in encrypted buffers solely to dispatch that broadcast.
                  </li>
                  <li>
                    <strong className="text-agitator-black">Technical &amp; Network Telemetry:</strong> Standard, non-personally identifiable server logs (IP address, browser user-agent, timestamps, request protocols) collected automatically by edge hosting infrastructure (Vercel) to protect against DDoS attacks.
                  </li>
                  <li>
                    <strong className="text-agitator-black">Zero Sensitive Personal Data:</strong> We never collect, store, or solicit banking credentials, passwords, biometrics, or government IDs.
                  </li>
                </ul>
              </div>

              {/* Zero Monetization */}
              <div className="bg-agitator-paper-card p-4 border-2 border-agitator-black/40">
                <h3 className="font-extrabold text-agitator-black uppercase tracking-wider text-sm mb-1">
                  § 3. Strict Non-Monetization Pledge
                </h3>
                <p>
                  URSABASTIN does not sell, rent, monetize, broker, or trade visitor data to commercial advertising brokers, data aggregators, or marketing firms under any circumstance. Your information is never leveraged for commercial surveillance.
                </p>
              </div>

              {/* Third-Party Sub-Processors */}
              <div>
                <h3 className="font-bold text-agitator-black uppercase tracking-wider text-sm mb-1">
                  § 4. Third-Party Infrastructure Processors
                </h3>
                <p>
                  To host and deliver this platform, we utilize trusted enterprise cloud providers:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm mt-1">
                  <li><strong>Vercel Inc.:</strong> Edge hosting, serverless functions, and TLS 1.3 encryption.</li>
                  <li><strong>GitHub Inc.:</strong> Version control, source code repositories, and audit trail management.</li>
                  <li><strong>Payment Rails (if applicable):</strong> Any tipping done via third-party platforms (Razorpay, Stripe, Buy Me a Coffee) is processed under their Level-1 PCI-DSS compliant infrastructure.</li>
                </ul>
              </div>

              {/* Cookies & Storage */}
              <div>
                <h3 className="font-bold text-agitator-black uppercase tracking-wider text-sm mb-1">
                  § 5. Cookies &amp; Client-Side Storage
                </h3>
                <p>
                  This site does not deploy behavioral ad tracking cookies. We utilize browser <code className="bg-agitator-paper px-1 border border-agitator-black/30">localStorage</code> exclusively to retain user interface preferences—such as your chosen audio synthesizer toggle (<code className="bg-agitator-paper px-1 border border-agitator-black/30">SFX ON/MUTED</code>) and local form state.
                </p>
              </div>

              {/* Rights & Grievance */}
              <div>
                <h3 className="font-bold text-agitator-black uppercase tracking-wider text-sm mb-1">
                  § 6. Rights of Data Principals &amp; Grievance Redressal
                </h3>
                <p>
                  Under the DPDPA 2023, you retain the statutory right to request access to any personal data you have submitted, demand immediate correction of inaccuracies, or mandate the complete erasure of your email from our notification databases.
                </p>
                <div className="mt-3 p-3 bg-agitator-paper border border-agitator-black flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-agitator-charcoal uppercase block">Compliance Directorate</span>
                    <span className="text-xs font-bold text-agitator-black">contact@ursabastin.me</span>
                  </div>
                  <a
                    href="mailto:contact@ursabastin.me?subject=Data%20Privacy%20Request"
                    className="px-3 py-1 bg-agitator-black text-white text-xs font-bold uppercase flex items-center space-x-1 hover:bg-agitator-red transition-colors"
                  >
                    <span>SUBMIT INQUIRY</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Bottom Sub-Footer within Policy Page */}
        <div className="pt-6 border-t-2 border-agitator-black flex flex-col sm:flex-row items-center justify-between text-xs text-agitator-charcoal gap-3">
          <div className="flex items-center space-x-2 font-bold">
            <span className="text-agitator-black">URSABASTIN</span>
            <span>{"//"}</span>
            <span>ALL RIGHTS RESERVED © 2026</span>
          </div>

          <Link
            href="/"
            className="hover:text-agitator-black underline font-bold transition-colors"
          >
            ← Back to Homepage
          </Link>
        </div>
      </main>
    </div>
  );
}
