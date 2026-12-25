#[derive(Clone, Copy)]
pub struct EpisodeRecord {
    pub number: &'static str,
    pub title: &'static str,
    pub runtime: &'static str,
    pub status: &'static str,
    pub publish_label: &'static str,
    pub thesis: &'static str,
    pub production_note: &'static str,
    pub youtube_url: Option<&'static str>,
}

#[derive(Clone, Copy)]
pub struct EditorialRule {
    pub code: &'static str,
    pub title: &'static str,
    pub body: &'static str,
}

#[derive(Clone, Copy)]
pub struct ChannelEntry {
    pub code: &'static str,
    pub platform: &'static str,
    pub name: &'static str,
    pub handle: &'static str,
    pub status: &'static str,
    pub focus: &'static str,
    pub metric: &'static str,
    pub url: &'static str,
}

#[derive(Clone, Copy)]
pub struct OperatingPillar {
    pub index: &'static str,
    pub tag: &'static str,
    pub title: &'static str,
    pub summary: &'static str,
    pub detail: &'static str,
}

pub const LINE_ITEM_URL: &str = "https://www.youtube.com/@LineItem-li";
pub const LINE_ITEM_HANDLE: &str = "@LineItem-li";
pub const INSTAGRAM_URL: &str = "https://www.instagram.com/ursabastin/";
pub const GITHUB_URL: &str = "https://github.com/ursabastin";

pub const LINE_ITEM_EPISODES: &[EpisodeRecord] = &[
    EpisodeRecord {
        number: "EP 01",
        title: "You Don't Have an Income Problem — Audit This First",
        runtime: "8:13",
        status: "SCHEDULED • DEC 26",
        publish_label: "Sat, Dec 26, 2026 • 9:00 AM EST",
        thesis: "Breaks down the four silent monthly drains eroding ordinary paychecks before a single dollar reaches savings—using plain household math instead of budget guilt.",
        production_note: "97 phrase-locked editorial scenes & ledger boards • Broadcast -14 LUFS narration",
        youtube_url: Some("https://youtu.be/1Vjy-QAiuzU"),
    },
    EpisodeRecord {
        number: "EP 02",
        title: "How One Christmas Quietly Ruins Your Whole Year",
        runtime: "8:12",
        status: "MASTERED • DEC 29",
        publish_label: "Tue, Dec 29, 2026 • 9:00 AM EST",
        thesis: "Traces how a single 48-hour holiday weekend compresses into an 11-day January billing collision, triggers deferred-interest landmines, and snowballs into a 9-month hangover—plus 3 zero-guilt circuit breakers.",
        production_note: "126 fast-cut frames • 14 animated motion graphics • 47 transparent pop-ups • 64 synced SFX",
        youtube_url: None,
    },
];

pub const EDITORIAL_CHARTER: &[EditorialRule] = &[
    EditorialRule {
        code: "01 // REAL MATH ONLY",
        title: "Receipts Over Motivation",
        body: "Every episode isolates concrete household or commercial numbers—showing gross vs. net reality, APR drag, and exact timelines rather than motivational slogans.",
    },
    EditorialRule {
        code: "02 // ZERO GURU FUNNELS",
        title: "No Courses. No Hype.",
        body: "No income flexing, no comment-bait DMs, no fake countdown urgency, and no predatory financial sponsors. Educational math stands on its own.",
    },
    EditorialRule {
        code: "03 // VISUAL CRAFT",
        title: "Original Editorial Direction",
        body: "Bespoke 2D editorial art, animated motion-graphic ledgers, phrase-synced typography, and broadcast-leveled narration—never recycled stock footage.",
    },
    EditorialRule {
        code: "04 // BORING UTILITY",
        title: "Tools That Save Real Time",
        body: "Any companion resource we ever release follows one standard: deterministic calculators or local-first software utilities that solve a real math problem cleanly.",
    },
];

pub const CHANNEL_NETWORK: &[ChannelEntry] = &[
    ChannelEntry {
        code: "CH-01",
        platform: "YOUTUBE • FLAGSHIP",
        name: "Line Item",
        handle: "@LineItem-li",
        status: "ACTIVE",
        focus: "Anti-guru personal finance & real-world economic math documentaries (8-minute visual breakdowns).",
        metric: "2x / Week Cadence",
        url: LINE_ITEM_URL,
    },
    ChannelEntry {
        code: "CH-02",
        platform: "INSTAGRAM • VISUAL LAB",
        name: "Ursabastin",
        handle: "@ursabastin",
        status: "ACTIVE",
        focus: "Short-form 2D visual experiments, motion pacing tests, and raw creative output.",
        metric: "1.5K Views • 7 Shares (Latest 2D Reel)",
        url: INSTAGRAM_URL,
    },
    ChannelEntry {
        code: "CH-03",
        platform: "GITHUB • CODEBASE",
        name: "Ursabastin Engineering",
        handle: "github.com/ursabastin",
        status: "ACTIVE",
        focus: "Pure Rust web experiments, local developer utilities, and open architecture references.",
        metric: "100% Pure Rust Stack",
        url: GITHUB_URL,
    },
];

pub const OPERATING_PILLARS: &[OperatingPillar] = &[
    OperatingPillar {
        index: "01",
        tag: "PRODUCT DIRECTION",
        title: "Scope, Constraints & Taste",
        summary: "Defining what actually deserves to exist, user workflows, editorial standards, and system boundaries.",
        detail: "Technology is a multiplier, not a substitute for judgment. Every software system and Line Item documentary begins with strict problem scoping, visual restraint, and verifiable metrics before a line of code or script is produced.",
    },
    OperatingPillar {
        index: "02",
        tag: "AI ORCHESTRATION",
        title: "Multi-Platform Execution",
        summary: "Directing specialized AI models and deterministic local pipelines across code, audio, visual art, and motion graphics.",
        detail: "Rather than relying on generic one-click prompts, execution combines multi-model workflows with scripted verification—FFmpeg loudness mastering, Rust compile-time checks, pixel-level frame audits, and automated analytics telemetry.",
    },
    OperatingPillar {
        index: "03",
        tag: "OFFLINE STUDY",
        title: "First-Principles Engineering",
        summary: "Dedicated AI-free study of computer science, Rust memory/runtime internals, and low-level system fundamentals.",
        detail: "Velocity without comprehension creates fragile builders. Parallel offline study ensures every architectural decision—from zero-Node.js WASM bundles to data pipelines—is grounded in genuine engineering literacy.",
    },
];
