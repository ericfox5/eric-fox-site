/** Canonical origin. */
export const SITE_URL = "https://www.eric-fox.com";

export const PROFILE = {
  name: "Eric Fox",
  firstName: "Eric",
  role: "Technical Professional",
  status: "Technical Professional",
  taglines: [
    "hold a pitch even when the door's about to close.",
    "turn cold calls into long-term accounts.",
    "turn support tickets into product fixes.",
    "make crypto and web3 easier for everyday users.",
    "build the tools support teams actually need.",
  ],
  bio: "I've spent my career in customer-facing roles: door-to-door sales for Verizon, licensed annuity sales at Equitable, B2B account management at Upcycle USA, and 4.5 years in crypto customer support at Gemini, working their Nifty Gateway marketplace. Most recently I moved into a more technical support role at CoinTracker, managing inbound for their 1099-DA product through tax season.",
  about: {
    lead: "I've worked the customer-facing side of tech and finance for most of my career, from door-to-door sales to crypto support desks.",
    p2: "I started in door-to-door sales for Verizon right after college, learning to hold a pitch and read a room from behind a closed door. That led to Equitable, selling annuities and building pitches for financial advisors while I worked through the SIE, Series 6, and Series 63 exams. From there I moved to Upcycle USA, running 90+ cold calls a day, managing client accounts, and helping build out their in-house CRM.",
    p3: "Crypto and web3 became the focus after that. I spent 4.5 years in customer support at Gemini, working their Nifty Gateway NFT marketplace, got promoted, and led my team on support KPIs the whole time. Most recently I moved into a more technical support role at CoinTracker, managing inbound for their 1099-DA product through tax season.",
    credentials: [
      "4.5 years in customer support at Gemini, leading team KPIs",
      "Technical support for CoinTracker's 1099-DA product",
    ],
  },
  email: "ericfox95@yahoo.com",
  location: "Remote · United States",
  resume: null as string | null,
  siteUrl: `${SITE_URL}/`,
  socials: {
    github: "https://github.com/ericfox5/",
    foxbros: "https://www.foxbros.xyz",
  },
};

export type Job = {
  company: string;
  title: string;
  range: string;
  location: string;
  blurb: string;
  points: string[];
  /** Path to a real company logo in /public/logos, if available. */
  logo?: string;
};

export const EXPERIENCE: Job[] = [
  {
    company: "CoinTracker",
    title: "Technical Contractor",
    range: "Dec 2025 — May 2026",
    location: "Remote",
    logo: "/logos/cointracker.png",
    blurb:
      "Technical support during tax season for CoinTracker's new 1099-DA product, handling all inbound requests for digital asset reporting.",
    points: [
      "Managed all inbound support for the new 1099-DA product during peak tax season",
      "Debugged wallet and exchange import issues across DeFi and centralized exchange data sources",
      "Ran CSV audits and reconciliation for crypto tax reporting",
      "Resolved token pricing problems and complex transaction disputes",
    ],
  },
  {
    company: "Gemini",
    title: "Senior Associate, Nifty Gateway",
    range: "Apr 2021 — Oct 2025",
    location: "Hybrid",
    logo: "/logos/gemini.png",
    blurb:
      "Support for Nifty Gateway, Gemini's NFT marketplace, with a focus on making crypto accessible for everyday users.",
    points: [
      "Supported users on Nifty Gateway, Gemini's NFT marketplace",
      "Promoted from Associate to Senior Associate within my first year",
      "Led my team on support KPIs across 4.5 years at Gemini",
      "Handled escalations and complex account, transaction, and wallet issues",
    ],
  },
  {
    company: "Upcycle USA",
    title: "Sales Account Manager",
    range: "Nov 2019 — Mar 2021",
    location: "United States",
    logo: "/logos/upcycle.png",
    blurb:
      "Sales and account management for Upcycle USA, running high call volume while owning existing client relationships and internal tooling.",
    points: [
      "Made 90+ cold calls per day while managing existing client relationships",
      "Helped develop and train staff on the in-house CRM",
      "Pitched a website-form and CTA-based lead model with a live demo",
      "Client adopted the pitched model and still uses it today",
    ],
  },
  {
    company: "Equitable",
    title: "Lead Associate, Sales Desk",
    range: "Apr 2019 — Aug 2019",
    location: "Jersey City, NJ",
    logo: "/logos/equitable.png",
    blurb:
      "Annuity sales role at Equitable, building sales pitches for financial advisors and studying for industry licensing exams.",
    points: [
      "Developed sales pitches for financial advisors on annuity products",
      "Completed SIE, Series 6, and Series 63 exam coursework",
      "Worked directly with financial advisors to structure client-facing pitches",
    ],
  },
  {
    company: "Verizon",
    title: "Outside Sales Representative",
    range: "Dec 2018 — Mar 2019",
    location: "Field sales",
    logo: "/logos/verizon.png",
    blurb:
      "Direct-to-consumer sales for Verizon right after college. This is where I learned to hold a pitch and find a solution regardless of a prospect's first reaction.",
    points: [
      "Sold door-to-door, commission-driven and face-to-face",
      "Built the ability to connect with and win over skeptical prospects on the spot",
      "Developed a direct sales foundation that shaped every support and sales role after",
    ],
  },
];

export type Skill = {
  /** HUD module number, "01".."06" */
  num: string;
  name: string;
  items: string;
};

export const SKILLS: Skill[] = [
  { num: "01", name: "Support Ops", items: "Escalations · Bug triage · Documentation" },
  { num: "02", name: "Sales & Accounts", items: "Cold outreach · CRM · Client relationships" },
  { num: "03", name: "Crypto & Web3", items: "Wallet imports · CSV audits · Reconciliation" },
  { num: "04", name: "Web & App Builds", items: "Static sites · Mobile-first · Cloudflare" },
  { num: "05", name: "Automation", items: "Apify · Scrapers · Structured data" },
  { num: "06", name: "Tools & Workflow", items: "Notion · Linear · DataDog · Loom" },
];

export type Project = {
  id: string;
  title: string;
  meta: string;
  tagline: string;
  description: string;
  tags: string[];
  /** Gradient endpoints used to generate the orbiting card artwork. */
  colorA: string;
  colorB: string;
  /** External link. Null = no public link. */
  link: string | null;
  linkLabel?: string;
  featured?: boolean;
  /**
   * Card badge glyph. A path starting with "/" is a real logo image
   * (preloaded and drawn into the card texture); "octocat" draws the
   * GitHub mark; anything else is rendered as a text/emoji glyph.
   */
  logo?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "givee",
    title: "Givee Charitable Inc.",
    meta: "2025 — now · 501(c)(3) Nonprofit",
    tagline: "Donations, routed locally",
    description:
      "Co-founded a 501(c)(3) nonprofit platform coordinating local pickups of donated goods to partner organizations across Coastal Delaware and Northern New Jersey — public site, partner pages, and impact reporting.",
    tags: ["Nonprofit tech", "Web app", "Impact reporting", "Ops workflow"],
    colorA: "#cd2d5a",
    colorB: "#ff8fb3",
    link: "https://www.giveecharitable.org",
    linkLabel: "Visit Site",
    featured: true,
    logo: "❤",
  },
  {
    id: "foxbros",
    title: "Fox Bros Interactive",
    meta: "2026 · Web & App Studio",
    tagline: "Practical builds, fast",
    description:
      "Web and app development studio for practical business sites, small-business tools, product demos, and automation-heavy builds. Mobile-first, deployable static patterns, Cloudflare hosting.",
    tags: ["Client sites", "Cloudflare", "Mobile-first", "Agency ops"],
    colorA: "#ff650f",
    colorB: "#ffb27a",
    link: "https://www.foxbros.xyz",
    linkLabel: "Visit Studio",
    logo: "🦊",
  },
  {
    id: "petsite",
    title: "PetSite Factory",
    meta: "2026 · Digital Pet Timeline Builder",
    tagline: "Life-story sites, built in the browser",
    description:
      "Self-service builder for creating life-story websites for pets — pet details, timeline chapters, photos, themes, and a build-before-checkout flow.",
    tags: ["Builder UX", "Static generation", "Stripe flow", "Emotional product"],
    colorA: "#af7952",
    colorB: "#e0b98a",
    link: "https://www.pet-site.xyz",
    linkLabel: "Visit PetSite Factory",
    logo: "🐾",
  },
  {
    id: "lifepath",
    title: "LifePath: Master Number Calculator",
    meta: "2026 · Numerology Calculator Utility",
    tagline: "A focused, single-purpose tool",
    description:
      "Lightweight SEO-friendly utility for calculating life path / master numbers — clear input/output behavior, fast mobile usability.",
    tags: ["SEO utility", "Calculator UX", "Mobile polish", "Static site"],
    colorA: "#8f6dff",
    colorB: "#c3b2ff",
    link: "https://www.master-number-calculator.com",
    linkLabel: "Open Calculator",
    logo: "🔮",
  },
  {
    id: "github",
    title: "GitHub",
    meta: "Active · Repos & Experiments",
    tagline: "Code, builds, and proof",
    description:
      "Project repositories, prototypes, automation experiments, and web builds — the implementation history behind the rest of this list.",
    tags: ["Repos", "Case studies", "Versioning", "Proof"],
    colorA: "#c9d1d9",
    colorB: "#6e7681",
    link: "https://www.github.com/ericfox5/",
    linkLabel: "View GitHub",
    logo: "octocat",
  },
  {
    id: "apify",
    title: "Apify",
    meta: "Active · Sports Roster Scrapers",
    tagline: "Automation beyond the front end",
    description:
      "Scrapers and structured-data experiments, including NCAA/FCS sports roster collection workflows — automation, data extraction, and repeatable dataset tooling.",
    tags: ["Scraping", "Datasets", "Sports data", "Automation"],
    colorA: "#279bff",
    colorB: "#7fc4ff",
    link: "https://www.apify.com/ericfox/",
    linkLabel: "View Apify",
    logo: "/logos/apify.png",
  },
];

/** Bitmap project logos that must be preloaded before the 3D scene mounts. */
export const PROJECT_LOGO_IMAGES: string[] = PROJECTS.filter((p) =>
  p.logo?.startsWith("/")
).map((p) => p.logo!);

export const ARCHIVE_URL = "https://www.github.com/ericfox5/";
