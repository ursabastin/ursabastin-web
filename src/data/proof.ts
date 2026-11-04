export interface ProofImageItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  primaryMetric: string;
  secondaryMetric: string;
  imageUrl: string;
  aspectHint: "portrait" | "landscape";
  caption: string;
  technicalNote: string;
}

export const SNEASER_EXECUTION_SUMMARY = {
  code: "PAST EXECUTION RECORD // D2C COMMERCE BLITZ (2024)",
  title: "D2C Footwear Blitz (2024) — 30-Day Viral Commerce Execution",
  status: "CLOSED AFTER 30 DAYS • ₹2L NET PROFIT BANKED",
  headline:
    "Built a viral D2C footwear storefront from zero to ₹21.9 Lakh in gross order volume (₹5 Lakh realized revenue, ₹2.15 Lakh net profit) in 30 days—then deliberately shut it down because volume scaled too fast on my mother's personal accounts.",
  storyParagraphs: [
    "Before building AI-orchestrated software systems, I tested how fast I could engineer raw commercial demand and distribution from scratch. I launched a budget streetwear and footwear D2C storefront (brand & logo redacted) powered by organic short-form video hooks.",
    "With just 10 posts on Instagram, two Reels broke 2 Million and 1 Million organic views—reaching 16 Lakh (1.6M) accounts in 30 days and driving 41,280 storefront sessions. Between April 1 and April 15, 2024, gross order volume surged to ₹2.19 Million (₹21.9 Lakh) across 1,180 orders, peaking at ₹4.73 Lakh in a single day (April 11) with 103 live concurrent shoppers.",
    "Why I closed the store in 1 month: Because I launched the store as a rapid experiment wired to my mother's personal bank and tax accounts, watching ₹21.9 Lakh in gross order flow hit the dashboard in two weeks created an immediate tax and banking compliance risk for her. I intentionally pulled the plug after 30 days, fulfilled the active batch for ₹5 Lakh in realized revenue, and walked away with ₹2.15 Lakh (₹2,15,016) in verified net profit.",
  ],
  keyNumbers: [
    {
      label: "REALIZED REVENUE",
      value: "₹5.00 Lakh",
      sub: "Collected in 30-day window",
    },
    {
      label: "ACTUAL NET PROFIT",
      value: "₹2.15 Lakh",
      sub: "₹2,15,016 settled to bank",
    },
    {
      label: "15-DAY GROSS GMV",
      value: "₹21.9 Lakh",
      sub: "1,180 orders (1–15 Apr)",
    },
    {
      label: "SINGLE-DAY PEAK",
      value: "₹4.73 Lakh",
      sub: "251 orders on 11 Apr 2024",
    },
    {
      label: "ORGANIC REACH",
      value: "16 Lakh+",
      sub: "1.6M accounts in 10 posts",
    },
    {
      label: "OPERATION LIFESPAN",
      value: "30 Days",
      sub: "Halted to protect mom's account",
    },
  ],
  executionPillars: [
    {
      step: "01 // ORGANIC DISTRIBUTION ENGINE",
      heading: "16 Lakh (1.6M) Reach from 10 Posts",
      body: "Engineered high-retention short-form Reels that hit 2M and 1M organic views, converting viral attention into 41,280 storefront sessions in 15 days.",
    },
    {
      step: "02 // STOREFRONT & 70% MARGIN ARCHITECTURE",
      heading: "1-Click COD Pipeline at Scale",
      body: "Paired a Shopify storefront with Roposo Clout fulfillment at a 70% applied margin, sustaining 103 live concurrent visitors and ₹4.73 Lakh in single-day order flow.",
    },
    {
      step: "03 // REALIZED vs. GROSS TRANSPARENCY",
      heading: "₹5 Lakh Realized Revenue • ₹2.15 Lakh Net Profit",
      body: "Out of the ₹21.9 Lakh gross order surge, ₹5 Lakh was fulfilled and realized prior to shutdown, yielding ₹2,15,016 in verified net bank payouts (including ₹1,45,730.50 in a single weekly settlement).",
    },
    {
      step: "04 // DISCIPLINED SHUTDOWN AT PEAK",
      heading: "Closed After 1 Month to Protect Family Accounts",
      body: "Everything was running on my mother's personal accounts. When gross volume crossed ₹21 Lakh in two weeks, I chose discipline over recklessness—shutting the store down cleanly after 30 days.",
    },
  ],
};

export const PROOF_IMAGES: ProofImageItem[] = [
  {
    id: "proof-gmv-219m",
    code: "PROOF-01 // 15-DAY GROSS SURGE",
    title: "₹2.19M (₹21.9 Lakh) Gross Storefront Sales",
    subtitle: "Shopify Admin • D2C Footwear Blitz (1 Apr – 15 Apr 2024)",
    dateLabel: "01 APR – 15 APR 2024",
    primaryMetric: "₹2.19M GMV",
    secondaryMetric: "1,180 Orders • 41.28K Sessions",
    imageUrl: "/proof/proof-01-gmv-219m.jpg",
    aspectHint: "portrait",
    caption:
      "15-day viral explosion showing ₹2.19M in gross order volume (+117.9K% surge) and 41,280 storefront sessions (store logo & name blurred).",
    technicalNote:
      "Orders were injected via 1-Click COD API form, which bypasses Shopify's multi-step checkout funnel tracker.",
  },
  {
    id: "proof-payout-215k",
    code: "PROOF-02 // VERIFIED NET PROFIT SETTLEMENT",
    title: "₹2,15,016 Actual Net Profit Settled to Bank",
    subtitle: "Roposo Clout Marketplace • Weekly Payout Ledger",
    dateLabel: "19 APR – 10 MAY 2024",
    primaryMetric: "₹2,15,016 Net",
    secondaryMetric: "₹1,45,730.50 Peak Weekly Payout",
    imageUrl: "/proof/proof-05-payout-215k.jpg",
    aspectHint: "landscape",
    caption:
      "Direct laptop capture of the Roposo Clout Payments ledger verifying ₹2,15,016 in net margin paid out after product and shipping deductions.",
    technicalNote:
      "Includes single weekly settlement CITIN24458152083 of ₹1,45,730.50 on 26 Apr 2024.",
  },
  {
    id: "proof-day-473k",
    code: "PROOF-03 // SINGLE-DAY PEAK VELOCITY",
    title: "₹473.02K (₹4.73 Lakh) in a Single Day",
    subtitle: "Shopify Admin • 11 Apr 2024 (103 Live Visitors)",
    dateLabel: "11 APR 2024",
    primaryMetric: "₹4.73L / 24h",
    secondaryMetric: "251 Orders • 103 Live Shoppers",
    imageUrl: "/proof/proof-02-day-473k.jpg",
    aspectHint: "portrait",
    caption:
      "Single-day storefront velocity on April 11, 2024: ₹4,73,020 in gross sales, 9,650 sessions, 251 orders, and 103 concurrent live visitors.",
    technicalNote:
      "Captured live at 7:03 PM during peak evening reel traffic (store logo & name blurred).",
  },
  {
    id: "proof-reach-16l",
    code: "PROOF-04 // ORGANIC VIRAL DISTRIBUTION",
    title: "16 Lakh (1.6M) Accounts Reached in 30 Days",
    subtitle: "Instagram Professional Dashboard • Store Brand Redacted",
    dateLabel: "30-DAY WINDOW",
    primaryMetric: "16L Reach",
    secondaryMetric: "Only 10 Posts • 3,014 Followers",
    imageUrl: "/proof/proof-04-reach-16l.jpg",
    aspectHint: "landscape",
    caption:
      "Built with just 10 posts and 0 following—reaching 16 Lakh (1.6 Million) accounts in 30 days through viral Reels (2M & 1M views).",
    technicalNote:
      "Handle, logo, and domain blurred to keep the closed storefront identity private.",
  },
  {
    id: "proof-ramp-726k",
    code: "PROOF-05 // INITIAL 5-DAY BREAKOUT",
    title: "₹726.46K Across First 5 Breakout Days",
    subtitle: "Shopify Admin • 5 Apr – 10 Apr 2024 (+41.1K%)",
    dateLabel: "05 APR – 10 APR 2024",
    primaryMetric: "₹7.26L / 5d",
    secondaryMetric: "401 Orders (+20K%) • 10.93K Sessions",
    imageUrl: "/proof/proof-03-ramp-726k.jpg",
    aspectHint: "portrait",
    caption:
      "The 5-day inflection curve from flatline on April 7 to ₹7.26 Lakh and 401 orders by April 10 (+41,100% growth).",
    technicalNote:
      "Shows the exact moment the first viral Reel ignited checkout velocity.",
  },
  {
    id: "proof-clout-gmv",
    code: "PROOF-06 // SUPPLIER SYNC & 70% MARGIN",
    title: "1,108 Synced Orders & 70% Applied Margin",
    subtitle: "Roposo Clout Analytics • Order Spike & Margin Curve",
    dateLabel: "APRIL 2024",
    primaryMetric: "70% Margin",
    secondaryMetric: "1,108 Synced • ₹21,39,000 GMV",
    imageUrl: "/proof/proof-06-clout-gmv.jpg",
    aspectHint: "portrait",
    caption:
      "Supplier-side analytics confirming 1,108 synced orders, ₹21,39,000 gross merchandise value, and a consistent 68%–70% applied margin.",
    technicalNote:
      "Notice the vertical drop-off after April 15 when the store was deliberately paused to protect family accounts.",
  },
];
