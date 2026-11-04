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
  code: "PAST DEED // 1-MONTH D2C STORE (APRIL 2024)",
  title: "D2C Footwear Blitz (2024) — Following YouTube & IG Trends",
  status: "CLOSED IN 1 MONTH • ₹2L REAL PROFIT",
  headline:
    "I can't claim I invented or learned anything groundbreaking here—I simply followed what @JordanBown taught on YouTube, combined it with Indian e-commerce YouTubers and an Instagram Reel trend, made ₹5 Lakh in real revenue (₹2 Lakh actual profit) in 1 month, and shut it down because the numbers got too high on my mom's accounts.",
  storyParagraphs: [
    "Just like I don't pretend I wrote the code that AI generated for my software projects, I won't pretend I was some e-commerce genius here. I watched @JordanBown on YouTube, followed step-by-step tutorials from Indian dropshipping YouTubers to connect a Shopify store with Roposo Clout, and posted the exact kind of footwear Reels that were already trending on Instagram.",
    "With just 10 posts riding that Instagram trend, two Reels hit 2 Million and 1 Million views—reaching 16 Lakh (1.6M) accounts in 30 days and sending 41,280 sessions to the site. Between April 1 and April 15, 2024, dashboard order volume spiked to ₹2.19 Million (₹21.9 Lakh) across 1,180 orders, hitting ₹4.73 Lakh in a single day (April 11) with 103 live visitors on the store.",
    "Why I closed the store in just 1 month: Everything was set up under my mother's personal bank accounts. When I saw the order numbers climb past ₹21 Lakh that fast, I got scared of what that volume would do to her accounts and taxes. So I shut the store down after 1 month. Out of that spike, the real fulfilled revenue was ₹5 Lakh and the actual net profit paid out was ₹2.15 Lakh (₹2,15,016).",
  ],
  keyNumbers: [
    {
      label: "REAL REVENUE",
      value: "₹5.00 Lakh",
      sub: "Actual fulfilled sales in 1 month",
    },
    {
      label: "ACTUAL NET PROFIT",
      value: "₹2.15 Lakh",
      sub: "₹2,15,016 paid out to bank",
    },
    {
      label: "DASHBOARD GMV SPIKE",
      value: "₹21.9 Lakh",
      sub: "1,180 orders placed (1–15 Apr)",
    },
    {
      label: "BIGGEST SINGLE DAY",
      value: "₹4.73 Lakh",
      sub: "251 orders on 11 Apr 2024",
    },
    {
      label: "IG TREND REACH",
      value: "16 Lakh+",
      sub: "1.6M accounts from 10 posts",
    },
    {
      label: "TIME LIVE",
      value: "1 Month",
      sub: "Closed—scared for mom's account",
    },
  ],
  executionPillars: [
    {
      step: "01 // THE YOUTUBE BLUEPRINT",
      heading: "Followed @JordanBown & Indian YouTubers",
      body: "I didn't invent a system. I took what @JordanBown was teaching on YouTube, watched Indian YouTubers to figure out domestic COD suppliers (Roposo Clout at a 70% margin), and copied the setup step-by-step.",
    },
    {
      step: "02 // RIDING THE INSTAGRAM TREND",
      heading: "10 Posts • 16 Lakh Reach",
      body: "I followed the sneaker/streetwear Reel trends that were already going viral on Instagram. Out of just 10 posts, two Reels hit 2M and 1M views and drove 41,280 store visits.",
    },
    {
      step: "03 // REAL REVENUE vs. DASHBOARD NUMBERS",
      heading: "₹5 Lakh Real Revenue • ₹2 Lakh Actual Profit",
      body: "While the Shopify and Clout dashboards showed ₹21.9 Lakh in gross COD orders placed, the real delivered revenue was ₹5 Lakh and the actual profit settled to bank was ₹2,15,016 (~₹2 Lakh).",
    },
    {
      step: "04 // WHY I CLOSED IT IN 1 MONTH",
      heading: "Scared Because It Was on My Mom's Accounts",
      body: "The revenue and order numbers got too high too fast, and everything was linked to my mom's accounts. I got scared of the trouble it could cause for her, so I closed the store after just 1 month.",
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
      "Includes single weekly payout CITIN24458152083 of ₹1,45,730.50 on 26 Apr 2024.",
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
      "This was the point where the volume started getting scary on my mom's accounts.",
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
