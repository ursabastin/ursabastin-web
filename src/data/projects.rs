#[derive(Clone, Copy, PartialEq, Eq)]
pub enum SystemStatusKind {
    Active,
    Shipped,
    Archived,
}

#[derive(Clone, Copy)]
pub struct MetricItem {
    pub label: &'static str,
    pub value: &'static str,
}

#[derive(Clone, Copy)]
pub struct SystemProject {
    pub id: &'static str,
    pub index: &'static str,
    pub name: &'static str,
    pub category: &'static str,
    pub subtitle: &'static str,
    pub status: &'static str,
    pub status_kind: SystemStatusKind,
    pub live_url: Option<&'static str>,
    pub live_cta: &'static str,
    pub human_direction: &'static str,
    pub ai_execution: &'static str,
    pub what_it_does: &'static [&'static str],
    pub metrics: &'static [MetricItem],
}

pub const SHIPPED_SYSTEMS: &[SystemProject] = &[
    SystemProject {
        id: "ursabastin-wasm",
        index: "01",
        name: "URSABASTIN.ME",
        category: "WEB ARCHITECTURE • PURE RUST",
        subtitle: "Zero-Node.js Studio Dossier Compiled to WebAssembly (Leptos 0.7 + Trunk)",
        status: "ACTIVE • LIVE v0.3",
        status_kind: SystemStatusKind::Active,
        live_url: Some("https://github.com/ursabastin"),
        live_cta: "VIEW GITHUB",
        human_direction: "Designed a calm, institutional 'Warm Stone / Noir Dossier' information architecture with zero JavaScript frameworks, zero npm dependencies, and instant static edge delivery.",
        ai_execution: "Migrated from Next.js to 100% Pure Rust using Leptos 0.7 CSR WASM, Leptos Router, Tailwind CSS v4 Standalone CLI, Web Audio tactile clicks, and a custom HTML5 Canvas 3D wireframe engine.",
        what_it_does: &[
            "Compiles the entire interactive web application into a size-optimized WebAssembly binary with zero Node.js runtime or node_modules.",
            "Separates Editorial Media (Line Item), Software Systems, Commercial Proof Receipts, and Journal notes into clean, keyboard-accessible routes.",
            "Auto-builds on Vercel via a pure Rust + standalone Tailwind CLI pipeline with full DPDPA 2023 statutory policy routes.",
        ],
        metrics: &[
            MetricItem { label: "RUNTIME", value: "100% Rust WASM" },
            MetricItem { label: "NODE.JS DEPS", value: "Zero (0)" },
            MetricItem { label: "HOSTING", value: "Vercel Edge" },
        ],
    },
    SystemProject {
        id: "field-analytics",
        index: "02",
        name: "FIELD ANALYTICS SUITE",
        category: "TELEMETRY & MEDIA OPS",
        subtitle: "Read-Only Multi-Platform Insights Pipeline & Episode Unit-Economics Ledger",
        status: "ACTIVE • INTERNAL",
        status_kind: SystemStatusKind::Active,
        live_url: None,
        live_cta: "",
        human_direction: "Eliminated fragmented creator guesswork by consolidating YouTube Analytics, Instagram Graph API metrics, GitHub telemetry, and per-episode production spend into one local-first ledger.",
        ai_execution: "Built strictly read-only PowerShell OAuth 2.0 and Meta Graph API collectors paired with automated episode ROI tracking, broadcast audio mastering pipelines, and Obsidian vault synchronization.",
        what_it_does: &[
            "Pulls live read-only YouTube Data & Analytics metrics (views, watch time, retention, Tier-1 geography) directly for Line Item and personal channels.",
            "Audits Instagram Reels performance (reach, shares, completion rate) via isolated Business System User tokens stored exclusively offline.",
            "Tracks exact per-episode Vertex AI voice, art, and thumbnail spend against remaining cloud runway inside a canonical JSON ledger.",
        ],
        metrics: &[
            MetricItem { label: "SECURITY", value: "Read-Only OAuth" },
            MetricItem { label: "PLATFORMS", value: "YT • IG • GitHub" },
            MetricItem { label: "STORAGE", value: "Local-First JSON" },
        ],
    },
    SystemProject {
        id: "omniflow-pro",
        index: "03",
        name: "OMNIFLOW PRO v3.0",
        category: "DESKTOP & CLI UTILITY",
        subtitle: "Universal Media Downloader & All-in-One 7-Category File Converter",
        status: "SHIPPED • v3.0",
        status_kind: SystemStatusKind::Shipped,
        live_url: None,
        live_cta: "",
        human_direction: "Defined the spec for a single Windows desktop app and CLI tool that downloads media from anywhere, strips messy clickbait titles automatically, and converts any file category locally.",
        ai_execution: "Architected and implemented end-to-end via AI orchestration—unifying media extraction, automated filename sanitization, and multi-format conversion in one dual-tab interface.",
        what_it_does: &[
            "Extracts video, audio, and playlists across 1,800+ platforms while automatically cleaning titles to a crisp word limit.",
            "Converts files across 7 categories (video, audio, GIF, images, documents, structured data, and archives) locally without cloud upload limits.",
            "Supports both graphical desktop workflows and repeatable terminal batch execution.",
        ],
        metrics: &[
            MetricItem { label: "COVERAGE", value: "1,800+ Sites" },
            MetricItem { label: "FORMATS", value: "7 File Categories" },
            MetricItem { label: "EXECUTION", value: "Desktop + CLI" },
        ],
    },
    SystemProject {
        id: "brain-os",
        index: "04",
        name: "BRAIN OS",
        category: "ARCHIVED • DIGITAL PRODUCT",
        subtitle: "361-Node Local-First Second Brain Vault & Automated Storefront (Sunset)",
        status: "ARCHIVED • SUNSET",
        status_kind: SystemStatusKind::Archived,
        live_url: None,
        live_cta: "",
        human_direction: "Conceived an interconnected Obsidian knowledge system paired with an automated web storefront handling domestic payment verification and instant encrypted file delivery.",
        ai_execution: "Built end-to-end by orchestrating AI systems across the storefront UI, webhook-verified checkout pipeline, signed download delivery, and all 361 interconnected Markdown vault notes.",
        what_it_does: &[
            "Shipped as a complete end-to-end commercial digital product with automated payment signature checks and instant local delivery.",
            "Packaged a 361-node Obsidian knowledge graph across 11 operational domains designed to run 100% offline.",
            "Intentionally sunset and archived to consolidate active focus onto Line Item media production and Pure Rust tooling.",
        ],
        metrics: &[
            MetricItem { label: "VAULT SCALE", value: "361 Linked Nodes" },
            MetricItem { label: "DOMAINS", value: "11 Playbooks" },
            MetricItem { label: "LIFECYCLE", value: "Shipped → Sunset" },
        ],
    },
];
