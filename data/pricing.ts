export type BillingPeriod = "monthly" | "annual";

export interface PricingTier {
  key: string;
  name: string;
  eyebrow: string;
  tagline: string;
  description: string;
  badge?: string;
  ctaLabel: string;
  footnote: string;
  price: Record<
    BillingPeriod,
    {
      amount: string;
      cadence: string;
      caption: string;
      savingsLabel: string;
    }
  >;
  metrics: Array<{
    label: string;
    value: string;
  }>;
  featureList: string[];
}

export interface FeatureComparisonRow {
  label: string;
  description: string;
  values: Record<string, string>;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const featuredTierKey = "apex";

export const pricingTiers: PricingTier[] = [
  {
    key: "pulse",
    name: "Pulse",
    eyebrow: "Market scan",
    tagline: "For solo analysts shaping a cleaner signal desk.",
    description:
      "Monitor headline flow, scenario changes, and position notes without building a heavyweight internal stack.",
    ctaLabel: "Start with Pulse",
    footnote: "Includes a 7-day sandbox with mock portfolios.",
    price: {
      monthly: {
        amount: "$39",
        cadence: "per seat / month",
        caption: "Low-friction coverage for solo or two-person research pods.",
        savingsLabel: "Switch to annual to save $94 per seat.",
      },
      annual: {
        amount: "$374",
        cadence: "per seat / year",
        caption: "Equivalent to $31 per seat / month when billed annually.",
        savingsLabel: "Save 20% against monthly billing.",
      },
    },
    metrics: [
      { label: "Watchlists", value: "25" },
      { label: "Scenario boards", value: "4" },
      { label: "Alert delay", value: "< 5 min" },
    ],
    featureList: [
      "Event-driven watchlists with desk tags",
      "Trading journal snapshots for every setup",
      "Shared notes timeline with pinned catalysts",
      "Daily open-risk digest across mock positions",
    ],
  },
  {
    key: "apex",
    name: "Apex",
    eyebrow: "Desk operating system",
    tagline: "For active fintech teams running intraday research loops.",
    description:
      "Bundle signal triage, risk framing, and recap workflow into one deliberate pricing tier that looks built for a trading floor.",
    badge: "Featured plan",
    ctaLabel: "Choose Apex",
    footnote: "Most useful for teams that need one shared operating rhythm.",
    price: {
      monthly: {
        amount: "$129",
        cadence: "per seat / month",
        caption: "The core plan for market structure reviews, pre-trade notes, and post-close debriefs.",
        savingsLabel: "Save $310 per seat if you move to annual.",
      },
      annual: {
        amount: "$1,238",
        cadence: "per seat / year",
        caption: "Equivalent to $103 per seat / month when billed annually.",
        savingsLabel: "Save 20% against monthly billing.",
      },
    },
    metrics: [
      { label: "Scenario models", value: "Unlimited" },
      { label: "Trader seats", value: "20" },
      { label: "Replay archive", value: "24 mo" },
    ],
    featureList: [
      "Live desk board for catalysts, exposures, and follow-ups",
      "Replay cards that pair thesis notes with outcome tags",
      "Multi-seat briefing templates for open, midday, and close",
      "Slack-ready summaries for operators and PMs",
    ],
  },
  {
    key: "command",
    name: "Command",
    eyebrow: "Portfolio control room",
    tagline: "For larger fintech teams that want deeper review rituals.",
    description:
      "Keep the same product shape, but widen the review surface with richer simulations, longer archives, and more operator coverage.",
    ctaLabel: "Move to Command",
    footnote: "Best for teams formalizing a shared portfolio review cadence.",
    price: {
      monthly: {
        amount: "$219",
        cadence: "per seat / month",
        caption: "Designed for larger desks coordinating multiple operators and strategy pods.",
        savingsLabel: "Save $526 per seat if you move to annual.",
      },
      annual: {
        amount: "$2,102",
        cadence: "per seat / year",
        caption: "Equivalent to $175 per seat / month when billed annually.",
        savingsLabel: "Save 20% against monthly billing.",
      },
    },
    metrics: [
      { label: "Desk workspaces", value: "Unlimited" },
      { label: "Archive window", value: "48 mo" },
      { label: "Strategy pods", value: "12" },
    ],
    featureList: [
      "Cross-desk scenario rollups for weekly investment committee review",
      "Long-range replay archive with custom filters",
      "Structured scorecards for execution quality and decision hygiene",
      "Expanded seats for strategy, compliance, and operations",
    ],
  },
];

export const comparisonRows: FeatureComparisonRow[] = [
  {
    label: "Watchlist depth",
    description: "How much live signal and desk segmentation each plan can comfortably support.",
    values: {
      pulse: "25 names",
      apex: "100 names",
      command: "Unlimited",
    },
  },
  {
    label: "Research workflow",
    description: "How much structure is available before, during, and after each trade or market event.",
    values: {
      pulse: "Solo notes",
      apex: "Team briefings",
      command: "Desk orchestration",
    },
  },
  {
    label: "Replay archive",
    description: "How long scenario notes, review cards, and desk commentary stay immediately searchable.",
    values: {
      pulse: "6 months",
      apex: "24 months",
      command: "48 months",
    },
  },
  {
    label: "Risk review cadence",
    description: "How formal the recurring review loops can become without extra tooling.",
    values: {
      pulse: "Daily recap",
      apex: "Daily + weekly",
      command: "Daily + weekly + IC",
    },
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Is this a real fintech product?",
    answer:
      "No. The page is intentionally fictional and exists as a front-end research exercise focused on pricing-card patterns, motion, and dark-mode visual hierarchy.",
  },
  {
    question: "Why keep monthly and annual billing only?",
    answer:
      "The point of the lab is to keep the pricing interaction compact while still testing how copy, contrast, and savings language behave when the billing period changes.",
  },
  {
    question: "Can the cards be reused in another marketing page?",
    answer:
      "Yes. Pricing copy, comparison rows, and FAQ items all live in typed data objects so the components can be reused with a different product theme later.",
  },
  {
    question: "What should be tested when adapting this design?",
    answer:
      "Check pricing legibility, featured-card emphasis, mobile stacking, billing toggle clarity, and whether the comparison matrix still reads cleanly at tablet widths.",
  },
];

export const heroStats = [
  { label: "Signals triaged", value: "1.8k", note: "per mock trading day" },
  { label: "Review loops", value: "06", note: "open to close checkpoints" },
  { label: "Analyst handoff", value: "14m", note: "average briefing prep" },
];

export const valueProps = [
  {
    title: "Built for fast context shifts",
    body: "The layout treats pricing like a control-room decision, not a static brochure block. Every card stays legible under motion, glow, and dense supporting copy.",
  },
  {
    title: "Made for comparison pressure",
    body: "The featured tier carries more visual mass, but the surrounding tiers remain credible and easy to compare when the billing mode changes.",
  },
  {
    title: "Useful beyond this one page",
    body: "Because the content is typed and local, the same components can be remixed into other pricing experiments without dragging in a CMS or backend.",
  },
];

export const workflowSteps = [
  {
    title: "Frame the desk",
    copy: "Start with a hero that feels like a live control room rather than a generic SaaS splash page.",
  },
  {
    title: "Stress the cards",
    copy: "Flip billing cadence, read the savings copy, and verify the featured tier still wins the eye.",
  },
  {
    title: "Pressure-test mobile",
    copy: "Collapse the matrix, stack the cards, and keep the CTA hierarchy intact without losing contrast.",
  },
];
