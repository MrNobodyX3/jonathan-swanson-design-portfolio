export const contraUrl =
  "https://contra.com/jon_swanson_oqkbgrd5/work?r=jon_swanson_oqkbgrd5";

export const bookingUrl = "https://calendar.app.google/noUa8mx8HAF2pE667";

export type ProjectCategory =
  | "Brand & Logo"
  | "Web & Interactive"
  | "Content & Motion";

export type ServiceCategory =
  | "Brand & Logo"
  | "Web & Interactive"
  | "Content & Ads"
  | "Bookkeeping";

export interface Project {
  number: string;
  title: string;
  category: string;
  filterCategory: ProjectCategory;
  summary: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  href: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface Service {
  number: string;
  label?: string;
  featured?: boolean;
  title: string;
  category: ServiceCategory;
  lead: string;
  description: string;
  price: string;
  timeline: string;
  deliverables: string[];
  href: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  text: string;
}

export interface ProofMetric {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  meta: string;
}

export const projectCategories: readonly ProjectCategory[] = [
  "Brand & Logo",
  "Web & Interactive",
  "Content & Motion",
];

export const serviceCategories: readonly ServiceCategory[] = [
  "Brand & Logo",
  "Web & Interactive",
  "Content & Ads",
  "Bookkeeping",
];

export const projects: Project[] = [
  {
    number: "01",
    title: "TYR Tactical",
    category: "Game website · Interactive UI",
    filterCategory: "Web & Interactive",
    summary:
      "High-contrast game UI and promo site built around crisp loadouts and clear hierarchy.",
    image: "/work/tyr-tactical.webp",
    alt: "TYR Tactical game UI screen showing the Kestrel tank loadout",
    width: 1280,
    height: 800,
    href: "https://contra.com/p/QAL7FbBL-tyr-tactical-game-website-design",
    liveUrl: "https://mrnobodyx3.github.io/TYR/",
    liveLabel: "Live site",
  },
  {
    number: "02",
    title: "Coffee Stain",
    category: "Logo design · Apparel brand identity",
    filterCategory: "Brand & Logo",
    summary:
      "Expressive espresso-ring mark crafted for apparel prints, woven labels, and storefronts.",
    image: "/work/coffee-stain.webp",
    alt: "Coffee Stain apparel brand identity logo and standalone espresso ring mark",
    width: 1600,
    height: 792,
    href: "https://contra.com/p/XvlXeUZk-coffee-stain-or-apparel-brand-identity",
  },
  {
    number: "03",
    title: "Hivemind",
    category: "Logo design · Motion teaser",
    filterCategory: "Content & Motion",
    summary:
      "Geometric identity and animated teaser making a multi-agent network clear at a glance.",
    image: "/work/hivemind.webp",
    alt: "Hivemind motion design teaser frame showing connected team nodes",
    width: 1600,
    height: 900,
    href: "https://contra.com/p/Ucee3ovO-hivemind-or-logo-design-and-motion-design-teaser",
  },
  {
    number: "04",
    title: "Rivals Connections",
    category: "Interactive web app · Data UI",
    filterCategory: "Web & Interactive",
    summary:
      "Interactive synergy graph letting Marvel Rivals players filter rosters in real time.",
    image: "/work/rivals-connections.webp",
    alt: "Rivals Connections interactive hero synergy graph interface",
    width: 1600,
    height: 848,
    href: "https://contra.com/p/FOeP7Lek-marvel-rivals-an-extremely-popular",
    liveUrl: "https://mrnobodyx3.github.io/Rivals-Connections",
    liveLabel: "Live app",
  },
  {
    number: "05",
    title: "Rive Cat Rig",
    category: "Interactive motion · Rive state machine",
    filterCategory: "Web & Interactive",
    summary:
      "Cursor-tracking Rive character rig with layered blink, tail, and bounce state machines.",
    image: "/work/rive-cat-rig.webp",
    alt: "Rive editor view of the interactive cursor-tracking cat character rig",
    width: 1600,
    height: 755,
    href: "https://contra.com/p/msOgkXUE-i-created-a-rive-character-rig-of-a-cat-that-follows-the-mou",
  },
  {
    number: "06",
    title: "Ana.so",
    category: "Mascot · Brand identity",
    filterCategory: "Brand & Logo",
    summary:
      "Character-led identity giving a digital product warmth and an unmistakable voice.",
    image: "/work/ana-so-identity.webp",
    alt: "Complete Ana.so logo and mascot identity presentation",
    width: 1920,
    height: 1080,
    href: "https://contra.com/p/6oOMcbME-anaso-mascot-and-brand-identity?r=jon_swanson_oqkbgrd5",
  },
  {
    number: "07",
    title: "Paws & Palms",
    category: "Brand identity · Website design",
    filterCategory: "Brand & Logo",
    summary:
      "Warm identity and responsive site positioning pet care as a trusted vacation service.",
    image: "/work/paws-palms-web.avif",
    alt: "Paws and Palms pet-care website shown on a laptop",
    width: 1100,
    height: 825,
    href: "https://contra.com/p/ccsQOLg7-paws-and-palms-brand-identity",
  },
  {
    number: "08",
    title: "Quinto Games",
    category: "Brand identity · Redesign",
    filterCategory: "Brand & Logo",
    summary:
      "Bold wordmark redesign that sharpens legibility for an indie game studio.",
    image: "/work/quinto-games-cover.webp",
    alt: "Quinto Games redesigned wordmark logo on a clean light background",
    width: 905,
    height: 509,
    href: "https://contra.com/p/Z7rYkcck-quinto-games-brand-identity-redesign",
  },
  {
    number: "09",
    title: "Mercury Labs",
    category: "Brand evolution · Medical research",
    filterCategory: "Brand & Logo",
    summary:
      "Precise identity carrying scientific credibility from interfaces to lab environments.",
    image: "/work/mercury-labs.avif",
    alt: "Mercury Labs identity embroidered on a laboratory coat",
    width: 1100,
    height: 629,
    href: "https://contra.com/p/crLOgONc-mercury-labs-brand-evolution",
  },
  {
    number: "10",
    title: "American Home Core",
    category: "Brand identity · Real estate",
    filterCategory: "Brand & Logo",
    summary:
      "Confident identity system built around trust and finding a home.",
    image: "/work/american-home-core.avif",
    alt: "American Home Core identity applied to a metal keychain",
    width: 1100,
    height: 1100,
    href: "https://contra.com/p/Y7PWclgM-american-home-core-brand-identity",
  },
  {
    number: "11",
    title: "Divinity",
    category: "Luxury apparel · Monogram & identity",
    filterCategory: "Brand & Logo",
    summary:
      "Refined monogram bringing timeless elegance to tags, packaging, and accessories.",
    image: "/work/divinity-brand.avif",
    alt: "Divinity luxury apparel monogram applied to a phone case",
    width: 1100,
    height: 1131,
    href: "https://contra.com/p/2BEROQNF-luxury-apparel-logo-timeless-elegance-for-divinity-brand",
  },
  {
    number: "12",
    title: "Standing Desk Crossbow",
    category: "Content design · YouTube thumbnails",
    filterCategory: "Content & Motion",
    summary:
      "Scroll-stopping thumbnail concepts engineered to hook viewers and lift click-through.",
    image: "/work/crossbow-thumbnails.webp",
    alt: "Standing Desk Crossbow YouTube thumbnail design",
    width: 1280,
    height: 720,
    href: "https://contra.com/p/clAo7oMg-standing-desk-crossbow-you-tube-thumbnail-designs",
    liveUrl: "https://youtu.be/iE6rYoZzc0c",
    liveLabel: "Watch video",
  },
  {
    number: "13",
    title: "Breakfast Myth",
    category: "Content design · YouTube",
    filterCategory: "Content & Motion",
    summary:
      "Curiosity-led thumbnail communicating the story in seconds inside a crowded feed.",
    image: "/work/breakfast-myth-full.webp",
    alt: "Breakfast Myth YouTube thumbnail design",
    width: 1920,
    height: 1088,
    href: "https://contra.com/p/XW6Rekoe-intriguing-you-tube-thumbnail-design-for-breakfast-myth-video?r=jon_swanson_oqkbgrd5",
  },
  {
    number: "14",
    title: "“This is a DOG”",
    category: "Campaign art · AI direction",
    filterCategory: "Content & Motion",
    summary:
      "Bold comedy poster built around instant recognition and sharp visual contrast.",
    image: "/work/this-is-a-dog-poster.webp",
    alt: 'Complete vertical artwork for the “This is a DOG” comedy poster',
    width: 1080,
    height: 1620,
    href: "https://contra.com/p/vc6PZUOg-this-is-a-dog-ai-directed-comedy-poster?r=jon_swanson_oqkbgrd5",
  },
];

export const services: Service[] = [
  {
    number: "01",
    title: "Custom logo design",
    category: "Brand & Logo",
    lead: "A memorable mark built to stand out everywhere.",
    description:
      "Need a sharp, versatile logo without paying for a full brand book? Get a distinctive mark ready for web, print, and social.",
    price: "From $750",
    timeline: "2 weeks",
    deliverables: [
      "Original logo concept",
      "Refined final mark",
      "Web & print exports",
      "Editable Affinity source file",
    ],
    href: "https://contra.com/s/cAAlMkoU-custom-logo-design-delivered-in-2-weeks",
  },
  {
    number: "02",
    title: "React & Tailwind website",
    category: "Web & Interactive",
    lead: "A fast, mobile-ready site that wins trust at a glance.",
    description:
      "Custom design and clean front-end code for portfolios, landing pages, and small businesses, with no bloat or CMS headaches.",
    price: "From $1,500",
    timeline: "2 weeks",
    deliverables: [
      "Custom responsive design",
      "React & Tailwind build",
      "Contact & inquiry flow",
      "Full source code handoff",
    ],
    href: "https://contra.com/s/WeqENYbW-react-and-tailwind-static-website-development",
  },
  {
    number: "03",
    title: "Game UI & Rive motion",
    category: "Web & Interactive",
    lead: "Tactile interfaces and interactive animations that feel alive.",
    description:
      "Custom HUDs, data-driven web apps, and state-machine Rive rigs built for real interaction instead of static mockups.",
    price: "Custom quote",
    timeline: "1–2 weeks",
    deliverables: [
      "Game HUD or interactive UI",
      "Rive state-machine rig",
      "Live prototype or web handoff",
      "Editable source files",
    ],
    href: "https://contra.com/jon_swanson_oqkbgrd5/services",
  },
  {
    number: "04",
    title: "Facebook & Google ad pack",
    category: "Content & Ads",
    lead: "Three ready-to-run ads sized for fast campaign testing.",
    description:
      "Scroll-stopping static creative delivered in square, vertical, and wide ratios. No-AI option available anytime.",
    price: "From $200",
    timeline: "1 week",
    deliverables: [
      "Square (1:1) format",
      "Vertical (4:5) format",
      "Wide (1.91:1) format",
      "PNGs + editable source file",
    ],
    href: "https://contra.com/s/qc7eW22Z-facebook-and-google-ad-creative-3-variations",
  },
  {
    number: "05",
    title: "YouTube thumbnail A/B pack",
    category: "Content & Ads",
    lead: "Three distinct concepts built to earn the click.",
    description:
      "A focused test pack for one video: swap subtle hooks or test bold new angles to see what resonates with your audience.",
    price: "From $150",
    timeline: "1 week",
    deliverables: [
      "3 thumbnail designs",
      "Built for A/B testing",
      "Upload-ready PNGs",
      "Editable source file",
    ],
    href: "https://contra.com/jon_swanson_oqkbgrd5/services",
  },
  {
    number: "06",
    label: "Bookkeeping",
    featured: true,
    title: "Intuit QuickBooks bookkeeping & cleanup",
    category: "Bookkeeping",
    lead: "Clean, up-to-date books without the stress.",
    description:
      "Intuit QuickBooks, officially trained support for setup, catch-up reconciliations, payroll tracking, and A/R–A/P cleanup. Record-keeping only (not CPA or tax advice).",
    price: "From $600/wk",
    timeline: "Weekly or monthly",
    deliverables: [
      "Setup or historical cleanup",
      "Monthly reconciliations",
      "Payroll & payment records",
      "Tax-ready reports for your CPA",
    ],
    href: "https://contra.com/s/OremUZAe-quick-books-online-bookkeeping-payroll-and-cleanup",
  },
];

export const process: ProcessStep[] = [
  {
    number: "01",
    title: "Clarify",
    text: "We define the audience, business goal, competitive space, and the perception your brand needs to create.",
  },
  {
    number: "02",
    title: "Create",
    text: "I develop a focused direction, build the core system, and refine it with clear decisions instead of endless options.",
  },
  {
    number: "03",
    title: "Activate",
    text: "The identity is carried into the assets, website, and guidance your team needs to launch with confidence.",
  },
];

export const proofMetrics: ProofMetric[] = [
  {
    value: "5.0 ★",
    label: "Verified client rating",
  },
  {
    value: "Ideogram Partner",
    label: "Certified creative partner",
  },
  {
    value: "25+ Projects",
    label: "Brand, web & interactive work",
  },
  {
    value: "2-Week Delivery",
    label: "Fixed-scope turnaround",
  },
];

export const testimonial: Testimonial = {
  quote:
    "Incredibly easy to work with and produced exactly the results we were looking for. Thank you!",
  author: "Ben OTD",
  meta: "Verified Contra Client · 5.0 ★",
};
