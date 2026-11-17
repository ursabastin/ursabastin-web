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
  code: "PAST EXECUTION // 30-DAY D2C STORE (APRIL 2024)",
  title: "D2C Footwear Run (2024) — Sourcing & Organic Distribution",
  status: "30-DAY RUN • ₹2.15L SETTLED PROFIT",
  headline:
    "A 30-day domestic e-commerce test applying standard dropshipping workflows from @JordanBown, Indian creator tutorials, and organic Instagram Reels—generating ₹5 Lakh in fulfilled revenue and ₹2.15 Lakh in settled net profit before concluding operations.",
  storyParagraphs: [
    "In April 2024, I ran a rapid e-commerce experiment to evaluate organic distribution. Following established tutorials from @JordanBown and Indian e-commerce practitioners, I connected a Shopify store with Roposo Clout fulfillment at an applied ~70% gross margin and published footwear content aligned with active Instagram formats.",
    "Across 10 organic posts, two Reels reached 2 Million and 1 Million views—reaching 16 Lakh (1.6M) accounts in 30 days and driving 41,280 storefront sessions. Between April 1 and April 15, 2024, dashboard order volume totaled ₹2.19 Million (₹21.9 Lakh) across 1,180 orders, with a single-day peak of ₹4.73 Lakh on April 11.",
    "Concluding operations: Because the store ran under personal accounts, order velocity quickly reached individual tax and banking limits. I concluded operations after 30 days once active orders were fulfilled, realizing ₹5 Lakh in delivered revenue and ₹2.15 Lakh (₹2,15,016) in settled net bank payouts.",
  ],
  keyNumbers: [
    {
      label: "FULFILLED REVENUE",
      value: "₹5.00 Lakh",
      sub: "Delivered sales across 30 days",
    },
    {
      label: "NET SETTLED PROFIT",
      value: "₹2.15 Lakh",
      sub: "₹2,15,016 paid out to bank",
    },
    {
      label: "DASHBOARD ORDER VOLUME",
      value: "₹21.9 Lakh",
      sub: "1,180 orders placed (1–15 Apr)",
    },
    {
      label: "PEAK SINGLE DAY",
      value: "₹4.73 Lakh",
      sub: "251 orders on 11 Apr 2024",
    },
    {
      label: "ORGANIC REACH",
      value: "16 Lakh+",
      sub: "1.6M accounts from 10 posts",
    },
    {
      label: "RUN DURATION",
      value: "30 Days",
      sub: "Concluded within personal limits",
    },
  ],
  executionPillars: [
    {
      step: "01 // SOURCING & SETUP",
      heading: "Shopify & Domestic COD Supplier",
      body: "Configured a Shopify store connected to Roposo Clout at ~70% gross margins, implementing standard domestic cash-on-delivery workflows from @JordanBown and Indian e-commerce tutorials.",
    },
    {
      step: "02 // ORGANIC REACH",
      heading: "10 Posts • 16 Lakh Reach",
      body: "Published 10 short-form footwear Reels aligned with active platform formats. Two videos reached 2M and 1M views, driving 41,280 store visits.",
    },
    {
      step: "03 // SETTLED VS. GROSS FIGURES",
      heading: "₹5 Lakh Delivered • ₹2 Lakh Net Profit",
      body: "Maintaining clear distinction between dashboard orders and settled revenue: of the ₹21.9 Lakh in placed orders, delivered revenue totaled ₹5 Lakh, with ₹2,15,016 net profit settled to bank.",
    },
    {
      step: "04 // PLANNED CONCLUSION",
      heading: "Concluded at 30-Day Window",
      body: "With order volume scaling rapidly under personal accounts, operations were intentionally concluded after 30 days to stay strictly within individual tax and banking thresholds.",
    },
  ],
};

export const PROOF_IMAGES: ProofImageItem[] = [
  {
    id: "proof-gmv-219m",
    code: "PROOF-01 // 15-DAY ORDER SPIKE",
    title: "₹2.19M (₹21.9 Lakh) Total Dashboard Orders",
    subtitle: "Shopify Admin • 1 Apr – 15 Apr 2024 (Store Name Blurred)",
    dateLabel: "01 APR – 15 APR 2024",
    primaryMetric: "₹2.19M GMV",
    secondaryMetric: "1,180 Orders • 41.28K Sessions",
    imageUrl: "/proof/proof-01-gmv-219m.jpg",
    aspectHint: "portrait",
    caption:
      "15-day order spike showing ₹2.19M in gross orders placed (+117.9K%) and 41,280 sessions after the Instagram Reels took off.",
    technicalNote:
      "COD form app injected orders directly via API, which is why Shopify's default checkout conversion box reads 0%.",
  },
  {
    id: "proof-payout-215k",
    code: "PROOF-02 // ACTUAL NET PROFIT PAID OUT",
    title: "₹2,15,016 (~₹2 Lakh) Actual Profit Settled",
    subtitle: "Roposo Clout Marketplace • Weekly Payout Ledger",
    dateLabel: "19 APR – 10 MAY 2024",
    primaryMetric: "₹2,15,016 Profit",
    secondaryMetric: "₹1,45,730.50 Biggest Weekly Payout",
    imageUrl: "/proof/proof-05-payout-215k.jpg",
    aspectHint: "landscape",
    caption:
      "Photo of my laptop screen on Roposo Clout Payments showing the actual net profit paid out (₹2,15,016 total after product & shipping costs).",
    technicalNote:
      "Includes single weekly payout of ₹1,45,730.50 on 26 Apr 2024 [Ref: CITIN********083].",
  },
  {
    id: "proof-day-473k",
    code: "PROOF-03 // SINGLE-DAY PEAK",
    title: "₹473.02K (₹4.73 Lakh) Ordered in One Day",
    subtitle: "Shopify Admin • 11 Apr 2024 (103 Live Visitors)",
    dateLabel: "11 APR 2024",
    primaryMetric: "₹4.73L / 24h",
    secondaryMetric: "251 Orders • 103 Live Visitors",
    imageUrl: "/proof/proof-02-day-473k.jpg",
    aspectHint: "portrait",
    caption:
      "Single-day spike on April 11, 2024: ₹4,73,020 in orders placed, 9,650 sessions, 251 orders, and 103 people on the store at once.",
    technicalNote:
      "This was the point where daily order volume began exceeding personal account limits.",
  },
  {
    id: "proof-reach-16l",
    code: "PROOF-04 // FOLLOWING THE IG REEL TREND",
    title: "16 Lakh (1.6M) Accounts Reached from 10 Posts",
    subtitle: "Instagram Professional Dashboard • Store Brand Blurred",
    dateLabel: "30-DAY WINDOW",
    primaryMetric: "16L Reach",
    secondaryMetric: "Only 10 Posts • 3,014 Followers",
    imageUrl: "/proof/proof-04-reach-16l.jpg",
    aspectHint: "landscape",
    caption:
      "Followed the footwear Reel trend on Instagram—10 posts total, 0 following, and 16 Lakh accounts reached in 30 days (two Reels hit 2M and 1M views).",
    technicalNote:
      "Handle, logo, and link blurred to keep the closed store private.",
  },
  {
    id: "proof-ramp-726k",
    code: "PROOF-05 // FIRST 5 DAYS OF THE SPIKE",
    title: "₹726.46K Across the First 5 Breakout Days",
    subtitle: "Shopify Admin • 5 Apr – 10 Apr 2024 (+41.1K%)",
    dateLabel: "05 APR – 10 APR 2024",
    primaryMetric: "₹7.26L / 5d",
    secondaryMetric: "401 Orders (+20K%) • 10.93K Sessions",
    imageUrl: "/proof/proof-03-ramp-726k.jpg",
    aspectHint: "portrait",
    caption:
      "The first 5 days (April 5–10) right when the Reels started catching the algorithm: 0 to ₹7.26 Lakh and 401 orders.",
    technicalNote:
      "47 live visitors on the site at 7:51 PM when this screenshot was taken.",
  },
  {
    id: "proof-clout-gmv",
    code: "PROOF-06 // SUPPLIER SYNC & SHUTDOWN DROP",
    title: "1,108 Synced Orders & 70% Margin Applied",
    subtitle: "Roposo Clout Analytics • Order Spike & Shutdown Curve",
    dateLabel: "APRIL 2024",
    primaryMetric: "70% Margin",
    secondaryMetric: "1,108 Synced • ₹21,39,000 GMV",
    imageUrl: "/proof/proof-06-clout-gmv.jpg",
    aspectHint: "portrait",
    caption:
      "Roposo Clout dashboard showing 1,108 synced orders at a 70% margin—and the flatline right after April 15 when I shut the store down.",
    technicalNote:
      "Real delivered revenue from this batch was ₹5 Lakh, netting ₹2.15 Lakh in profit.",
  },
];
