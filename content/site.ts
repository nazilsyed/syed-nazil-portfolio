/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit text, numbers, links and image paths in this file only.
 *
 *  Anything written like "[[THIS]]" is a placeholder you still need to fill in.
 *  Search this file for "[[" to find them all.
 *
 *  In headlines, wrap the word you want in italics with *asterisks*.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Img = { src: string; alt: string };
export type Kpi = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  note: string;
};

/** Returns true while a value is still an unfilled [[PLACEHOLDER]] or empty. */
export const isPlaceholder = (v?: string) => !v || /^\[\[.*\]\]$/.test(v.trim());

// ─── Contact & links ─────────────────────────────────────────────────────────
export const contact = {
  /** Digits only, with country code, no "+" or spaces — e.g. 919876543210 */
  whatsappNumber: "[[WHATSAPP_NUMBER]]",
  whatsappMessage: "Hi Nazil, I saw your portfolio and I'd like to talk about my brand.",
  email: "[[EMAIL]]",
  linkedin: "[[LINKEDIN_URL]]",
  instagram: "[[INSTAGRAM_URL]]",
  /** Path to your CV, e.g. "/cv/syed-nazil-cv.pdf" (put the file in /public/cv). Leave "" to hide the button. */
  cv: "[[CV_PDF]]",
};

export const whatsappHref = isPlaceholder(contact.whatsappNumber)
  ? `https://wa.me/${contact.whatsappNumber}`
  : `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`;

// ─── SEO ─────────────────────────────────────────────────────────────────────
export const seo = {
  /** Your final domain, e.g. "https://syednazil.com" — used for social previews & sitemap. */
  siteUrl: "[[SITE_URL]]",
  title: "Syed Nazil — Digital Marketing Strategist | Meta Ads, Social Media & Websites",
  description:
    "Digital marketer from Kerala running Meta Ads, social media and websites for brands in India and the GCC. 2,655+ leads generated.",
  ogImage: "/og.png",
};

// ─── Navbar ──────────────────────────────────────────────────────────────────
export const nav = {
  name: "Syed Nazil",
  links: [
    { label: "Work", href: "#work" },
    { label: "Websites", href: "#websites" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
  available: "Available for work",
  cta: "Let's talk",
};

// ─── 01 Hero ─────────────────────────────────────────────────────────────────
export const hero = {
  label: "digital marketing strategist · kerala, india",
  headlineLine1: "I turn ad spend",
  headlineLine2: "into *measurable business growth.*",
  sub: "Hi, I'm Syed Nazil. I've spent two years running Meta Ads, social media and websites for brands across India and the GCC — Dubai, Abu Dhabi, Oman, Qatar and Bahrain.",
  primaryCta: "See my work",
  secondaryCta: "Let's talk",
  portrait: {
    src: "/assets/brand/syed-nazil-portrait.webp",
    alt: "Portrait of Syed Nazil, digital marketing strategist, lit with a red light band over a purple background",
  },
  waves: "/assets/brand/neon-wave-lines.webp",
  silk: "/assets/brand/purple-silk-background.webp",
  kpis: [
    { value: 2655, label: "qualified leads generated", note: "Elixir Softwares, GCC" },
    { value: 12.4, decimals: 1, suffix: "L+", label: "ad impressions delivered", note: "across 4 GCC markets" },
    { value: 5.3, decimals: 1, prefix: "₹", suffix: "L+", label: "ad spend managed", note: "Meta Ads" },
    { value: 1.2, decimals: 1, suffix: "M+", label: "organic reach", note: "Healing Hands" },
  ] satisfies Kpi[],
};

// ─── 02 Brands marquee ───────────────────────────────────────────────────────
export const brands = [
  "Elixir Softwares",
  "Concept Interior",
  "Skape Clothing",
  "Susi Perfume",
  "Surplus",
  "Healing Hands",
  "Aqla Digital",
  "Habzan",
  "Cocomom Cakes",
  "BASE Builders",
  "Alpha Healthkare",
  "Infonode Technologies",
  "BlueBay",
  "Sarvodaya Business Associates",
  "Elixir Learning Hub",
];

// ─── 03 Featured case: Elixir Softwares ──────────────────────────────────────
const ex = "/assets/upleads/elixir";
const adResults = (slug: string, market: string, n: number): Img[] =>
  Array.from({ length: n }, (_, i) => ({
    src: `${ex}/${slug}-ads-result-${i + 1}.webp`,
    alt: `Meta Ads performance overview for Elixir Softwares in ${market} — campaign ${i + 1} of ${n}: messaging conversations started, cost per result and amount spent`,
  }));

export const elixir = {
  label: "01 — featured work",
  tag: "@ Upleads",
  client: "Elixir Softwares",
  title: "2,655 leads across *four markets.*",
  intro:
    "Elixir Softwares provides POS, billing, inventory and business-management software. I managed their Meta Ads and social media across four GCC markets, focused on reaching the right business owners and generating quality leads.",
  totals: [
    { value: "2,655", label: "leads" },
    { value: "₹4.81L", label: "spend" },
    { value: "12.4L", label: "impressions" },
    { value: "4", label: "countries" },
  ],
  social: {
    caption: "Social media management",
    profile: {
      src: `${ex}/instagram-profile.webp`,
      alt: "Elixir Softwares Instagram profile managed by Syed Nazil — 260 posts, business software for GCC and India",
    },
    grid: {
      src: `${ex}/instagram-grid.webp`,
      alt: "Elixir Softwares Instagram grid of branded posts designed and scheduled as part of social media management",
    },
  },
  markets: [
    {
      id: "dubai",
      name: "Dubai & Abu Dhabi",
      stats: [
        { label: "Leads", value: "1,520" },
        { label: "Ad spend", value: "₹3,01,537" },
        { label: "Impressions", value: "5,52,023" },
      ],
      table: {
        src: `${ex}/dubai-abudhabi-campaign-table.webp`,
        alt: "Meta Ads Manager campaign table for Elixir Softwares in Dubai & Abu Dhabi: 1,520 leads from ₹3,01,537 spend and 5,52,023 impressions",
      },
      results: adResults("dubai-abudhabi", "Dubai & Abu Dhabi", 8),
    },
    {
      id: "oman",
      name: "Oman",
      stats: [
        { label: "Leads", value: "535" },
        { label: "Ad spend", value: "₹66,000" },
        { label: "CTR", value: "2.18%" },
        { label: "Impressions", value: "2,86,372" },
      ],
      table: {
        src: `${ex}/oman-campaign-table.webp`,
        alt: "Meta Ads results for Elixir Softwares in Oman: 535 leads at ₹123.52 per conversation, ₹66,083 spent, 2,86,372 impressions",
      },
      results: adResults("oman", "Oman", 4),
    },
    {
      id: "qatar",
      name: "Qatar",
      stats: [
        { label: "Leads", value: "356" },
        { label: "Ad spend", value: "₹60,000" },
        { label: "CTR", value: "1.89%" },
        { label: "Impressions", value: "1,82,113" },
      ],
      table: {
        src: `${ex}/qatar-campaign-table.webp`,
        alt: "Meta Ads results for Elixir Softwares in Qatar: 356 leads from ₹60,000 spend and 1,82,113 impressions",
      },
      results: adResults("qatar", "Qatar", 4),
    },
    {
      id: "bahrain",
      name: "Bahrain",
      stats: [
        { label: "Leads", value: "244" },
        { label: "Ad spend", value: "₹53,651" },
        { label: "CTR", value: "1.71%" },
        { label: "Impressions", value: "2,22,048" },
      ],
      table: {
        src: `${ex}/bahrain-campaign-table.webp`,
        alt: "Meta Ads results for Elixir Softwares in Bahrain: 244 leads from ₹53,651 spend and 2,22,048 impressions",
      },
      results: adResults("bahrain", "Bahrain", 4),
    },
  ],
};

// ─── 04 More Upleads work ────────────────────────────────────────────────────
export type CaseStudy = {
  id: string;
  client: string;
  industry: string;
  roles: string[];
  result: string;
  /** Optional big lime highlight line */
  highlight?: string;
  phones?: [Img, Img];
  shots: Img[]; // 1–2 screenshots shown on the card
  gallery: Img[]; // every image for this client (opens in lightbox)
};

const up = "/assets/upleads";
const igPair = (dir: string, client: string): [Img, Img] => [
  { src: `${up}/${dir}/instagram-profile.webp`, alt: `${client} Instagram profile managed by Syed Nazil` },
  { src: `${up}/${dir}/instagram-grid.webp`, alt: `${client} Instagram grid — content planned and published as part of social media management` },
];
const ads = (dir: string, client: string, n: number): Img[] =>
  Array.from({ length: n }, (_, i) => ({
    src: `${up}/${dir}/ads-result-${i + 1}.webp`,
    alt: `Meta Ads performance overview for ${client} — campaign result ${i + 1} of ${n}`,
  }));

const concept = {
  table: { src: `${up}/concept-interior/campaign-table.webp`, alt: "Meta Ads Manager campaign table for Concept Interior showing results, cost per result and spend" },
  phones: igPair("concept-interior", "Concept Interior"),
  ads: ads("concept-interior", "Concept Interior", 4),
};
const skape = {
  table: { src: `${up}/skape-clothing/campaign-table.webp`, alt: "Meta Ads Manager campaign table for Skape Clothing showing results, reach and spend" },
  phones: igPair("skape-clothing", "Skape Clothing"),
  ads: ads("skape-clothing", "Skape Clothing", 4),
};
const susi = {
  chart: { src: `${up}/susi-perfume/purchases-chart.webp`, alt: "Meta Ads purchases chart for Susi Perfume showing website purchases driven by sales campaigns" },
  chart2: { src: `${up}/susi-perfume/purchases-chart-2.webp`, alt: "Second Meta Ads purchases chart for Susi Perfume showing website purchase trend" },
  summary: { src: `${up}/susi-perfume/purchases-summary.webp`, alt: "Summary of website purchases, cost per purchase and spend for Susi Perfume" },
  table: { src: `${up}/susi-perfume/campaign-table.webp`, alt: "Meta Ads Manager campaign table for Susi Perfume sales campaigns" },
  phones: igPair("susi-perfume", "Susi Perfume"),
};
const surplus = {
  sales: { src: `${up}/surplus/shopify-sales-1lakh.webp`, alt: "Shopify analytics for Surplus: ₹1,46,652 in sales attributed to marketing, 109 orders from Instagram" },
  products: { src: `${up}/surplus/shopify-products.webp`, alt: "Surplus Shopify store product catalogue set up and managed by Syed Nazil" },
};
const baseBuilders = {
  table: {
    src: `${up}/base-builders/campaign-table.webp`,
    alt: "Meta Ads Manager campaign table for BASE Builders showing 15 campaigns and ₹9,855.87 total spend",
  },
  adResult: {
    src: `${up}/base-builders/ads-result-1.webp`,
    alt: "Meta Ads performance overview for BASE Builders UAE B2C campaign: 52 messaging conversations started at ₹104.49 each from ₹5,433.49 spend",
  },
};

export const upleadsWork = {
  label: "02 — client work @ upleads",
  title: "More brands, *more results.*",
  viewAll: "View all results",
  cases: [
    {
      id: "concept-interior",
      client: "Concept Interior",
      industry: "Interior design academy & brand",
      roles: ["Meta Ads", "Social media", "Strategy"],
      result:
        "Ran Meta campaigns to grow brand awareness and generate more leads, with targeted strategies that kept improving campaign performance.",
      phones: concept.phones,
      shots: [concept.table, concept.ads[0]],
      gallery: [concept.table, ...concept.ads, ...concept.phones],
    },
    {
      id: "skape-clothing",
      client: "Skape Clothing",
      industry: "Clothing brand",
      roles: ["Meta Ads", "Social media management"],
      result:
        "Managed the brand's online presence and optimised campaigns to reach the right audience — improving engagement, awareness and leads.",
      phones: skape.phones,
      shots: [skape.table, skape.ads[0]],
      gallery: [skape.table, ...skape.ads, ...skape.phones],
    },
    {
      id: "susi-perfume",
      client: "Susi Perfume",
      industry: "Perfume e-commerce · Shopify",
      roles: ["Shopify store", "Meta Ads", "Social media", "Strategy"],
      result: "Ran sales-focused Meta campaigns driving website purchases.",
      phones: susi.phones,
      shots: [susi.chart, susi.summary],
      gallery: [susi.chart, susi.summary, susi.chart2, susi.table, ...susi.phones],
    },
    {
      id: "surplus",
      client: "Surplus Pvt Ltd",
      industry: "Clothing e-commerce · Shopify",
      roles: ["Shopify store", "Meta Ads", "Social", "Strategy"],
      result: "Built and ran the Shopify store and the Meta campaigns behind it.",
      highlight: "₹1 lakh+ in sales from ~₹27,000 ad spend in 1.5 months (~3.7× return).",
      shots: [surplus.sales, surplus.products],
      gallery: [surplus.sales, surplus.products],
    },
    {
      id: "base-builders",
      client: "BASE Builders & Interiors",
      industry: "Architecture, interiors & construction · India & UAE",
      roles: ["Meta Ads", "Lead generation", "Strategy"],
      result:
        "Ran targeted B2C, B2B and hiring Meta Ads campaigns across India and the UAE, generating consistent enquiries at a low cost per lead.",
      highlight: "182 leads from ~₹10,000 ad spend in 1.5 months.",
      shots: [baseBuilders.table, baseBuilders.adResult],
      gallery: [baseBuilders.table, baseBuilders.adResult],
    },
  ] satisfies CaseStudy[],
};

// ─── 05 Websites ─────────────────────────────────────────────────────────────
export type Website = {
  name: string;
  url: string;
  description: string;
  stack: string;
  /** Screenshots made with `npm run screenshots`. Leave "" if not available yet. */
  desktop: string;
  mobile: string;
};

export const websites = {
  label: "03 — websites",
  title: "Websites that *sell,* not just sit there.",
  visit: "Visit live site",
  sites: [
    {
      name: "BlueBay",
      url: "https://bluebay-iota.vercel.app/",
      description: "[[ONE-LINE DESCRIPTION]]",
      stack: "Custom build",
      // The live URL returned a 404 when screenshots were taken — run `npm run screenshots bluebay` once it's live.
      desktop: "",
      mobile: "",
    },
    {
      name: "BASE Builders & Interiors",
      url: "https://basebuildersco.com",
      description: "Architecture, interiors & construction firm, Calicut",
      stack: "Custom build",
      desktop: "/assets/websites/basebuilders-desktop.webp",
      mobile: "/assets/websites/basebuilders-mobile.webp",
    },
    {
      name: "Cocomom Cakes & Pastry",
      url: "https://cocomomcakes.ae/",
      description: "Bakery in Abu Dhabi with WhatsApp ordering",
      stack: "WordPress",
      desktop: "/assets/websites/cocomom-desktop.webp",
      mobile: "/assets/websites/cocomom-mobile.webp",
    },
    {
      name: "Alpha Healthkare",
      url: "https://alphahealthkare.com",
      description: "[[ONE-LINE DESCRIPTION]]",
      stack: "[[STACK]]",
      // The site refused connections when screenshots were taken — run `npm run screenshots alphahealthkare`.
      desktop: "",
      mobile: "",
    },
  ] satisfies Website[],
  maintaining: {
    title: "Also managing & maintaining",
    groups: [
      { platform: "Shopify", sites: ["susiperfumes.com", "surplusstore.online"] },
      { platform: "WordPress", sites: ["theelixirsoftwares.com", "cocomomcakes.ae", "elixirlearninghub.com"] },
    ],
    caption: "Content, product updates, optimisation and ongoing maintenance.",
  },
};

// ─── 06 Aqla Digital ─────────────────────────────────────────────────────────
const aq = "/assets/aqla";
const hh = `${aq}/healing-hands`;

export const aqla = {
  label: "04 — @ aqla digital",
  title: "Where it *started.*",
  intro:
    "My first chapter — a B2B digital agency in Kozhikode where I earned the in-house **Meta Ads Specialist** title.",
  oldSite: {
    caption: "My first personal site",
    image: { src: `${aq}/old-personal-website-hero.webp`, alt: "Hero section of Syed Nazil's first personal portfolio website" },
    gallery: [
      { src: `${aq}/old-personal-website-hero.webp`, alt: "Hero section of Syed Nazil's first personal portfolio website" },
      { src: `${aq}/services-i-offer.webp`, alt: "'Services I offer' section from Syed Nazil's first personal website" },
    ],
  },
  healingHands: {
    title: "Healing Hands",
    kind: "Mental health service",
    result: "0 → 1.6K followers and 1M+ people reached organically in 5 months.",
    phones: [
      { src: `${hh}/instagram-profile.webp`, alt: "Healing Hands Instagram profile grown from 0 to 1.6K followers" },
      { src: `${hh}/instagram-grid.webp`, alt: "Healing Hands Instagram grid of mental-health awareness posts" },
    ] as [Img, Img],
    reach: { src: `${hh}/views-1M-reach.webp`, alt: "Instagram insights for Healing Hands showing over 1 million views and organic reach" },
    gallery: [
      { src: `${hh}/views-1M-reach.webp`, alt: "Instagram insights for Healing Hands showing over 1 million views and organic reach" },
      { src: `${hh}/audience-insights.webp`, alt: "Healing Hands audience insights — follower growth and demographics" },
      { src: `${hh}/meta-ads-result-1.webp`, alt: "Meta Ads result for Healing Hands — campaign 1 of 4" },
      { src: `${hh}/meta-ads-result-2.webp`, alt: "Meta Ads result for Healing Hands — campaign 2 of 4" },
      { src: `${hh}/meta-ads-result-3.webp`, alt: "Meta Ads result for Healing Hands — campaign 3 of 4" },
      { src: `${hh}/meta-ads-result-4.webp`, alt: "Meta Ads result for Healing Hands — campaign 4 of 4" },
      { src: `${hh}/instagram-profile.webp`, alt: "Healing Hands Instagram profile grown from 0 to 1.6K followers" },
      { src: `${hh}/instagram-grid.webp`, alt: "Healing Hands Instagram grid of mental-health awareness posts" },
    ],
  },
  habzan: {
    title: "Personal branding — Habzan",
    result: "67K+ views and 90+ followers organically in 2 months.",
    gallery: [
      { src: `${aq}/habzan/views-67K.webp`, alt: "Instagram insights for Habzan's personal brand showing 67K+ views in 2 months" },
      { src: `${aq}/habzan/instagram-reels.webp`, alt: "Habzan's Instagram reels created for personal branding" },
    ],
  },
  aqlaConnect: {
    title: "Aqla Connect",
    result: "Handled the agency's own B2B brand page and ads.",
    profile: { src: `${aq}/aqla-connect/instagram-profile.webp`, alt: "Aqla Connect Instagram profile — the agency's B2B brand page" },
    gallery: [
      { src: `${aq}/aqla-connect/ads-result-1.webp`, alt: "Meta Ads result for Aqla Connect B2B campaign 1" },
      { src: `${aq}/aqla-connect/ads-result-2.webp`, alt: "Meta Ads result for Aqla Connect B2B campaign 2" },
      { src: `${aq}/aqla-connect/instagram-profile.webp`, alt: "Aqla Connect Instagram profile — the agency's B2B brand page" },
    ],
  },
  gbp: {
    title: "Google Business Profiles",
    result:
      "Set up and optimised local listings for Aqla, Infonode Technologies, Sarvodaya Business Associates and Healing Hands.",
    gallery: [
      { src: `${aq}/google-business-profile/aqla.webp`, alt: "Google Business Profile for Aqla Digital set up and optimised by Syed Nazil" },
      { src: `${aq}/google-business-profile/infonode.webp`, alt: "Google Business Profile for Infonode Technologies" },
      { src: `${aq}/google-business-profile/sarvodaya.webp`, alt: "Google Business Profile for Sarvodaya Business Associates" },
      { src: `${aq}/google-business-profile/healing-hands.webp`, alt: "Google Business Profile for Healing Hands" },
    ],
  },
};

// ─── 07 Experience ───────────────────────────────────────────────────────────
export const experience = {
  label: "experience",
  title: "Two chapters, *one direction.*",
  items: [
    {
      company: "Upleads",
      role: "Digital Marketing Strategist",
      period: "[[START MONTH YEAR]] – Present",
      summary: "Meta Ads for GCC clients, social media, Shopify & WordPress sites.",
    },
    {
      company: "Aqla Digital",
      role: "Meta Ads Specialist / Digital Marketer",
      period: "[[START]] – [[END]]",
      summary: "B2B agency work, organic growth, GBP, personal branding.",
    },
  ],
};

// ─── 08 Services ─────────────────────────────────────────────────────────────
// icon names come from lucide-react (https://lucide.dev/icons)
export const services = {
  label: "services",
  title: "What I can do *for you.*",
  items: [
    { icon: "Megaphone", title: "Meta Ads", text: "Lead-gen and sales campaigns that hit cost-per-result targets." },
    { icon: "Search", title: "Google Ads", text: "Search campaigns that catch buyers at the moment of intent." },
    { icon: "Users", title: "Social Media Marketing", text: "Content and management that grows real audiences." },
    { icon: "MonitorSmartphone", title: "Website Development", text: "Shopify, WordPress and custom sites built to convert." },
    { icon: "MapPin", title: "Google Business Profile", text: "Local listings that bring in calls and walk-ins." },
    { icon: "UserRound", title: "Personal Branding", text: "Strategy and content for founders and professionals." },
  ] as const,
};

// ─── 09 Recognition ──────────────────────────────────────────────────────────
export const recognition = {
  label: "recognition",
  items: [
    {
      title: "Meta Ads Specialist title",
      org: "Aqla Digital",
      image: {
        src: "/assets/achievements/meta-ads-specialist-aqla.webp",
        alt: "Aqla Digital LinkedIn post announcing Syed Nazil as the agency's Meta Ads Specialist",
      },
    },
    {
      title: "Winner, Website Design Competition",
      org: "Opentutor Academy",
      image: {
        src: "/assets/achievements/website-design-winner-opentutor.webp",
        alt: "Certificate naming Syed Nazil winner of the Opentutor Academy website design competition",
      },
    },
  ],
};

// ─── 10 Final CTA ────────────────────────────────────────────────────────────
export const cta = {
  title: "Let's grow your *brand.*",
  sub: "Tell me about your business — I'll reply within 24 hours.",
  whatsapp: "Message on WhatsApp",
  email: "Email",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  cv: "Download CV",
};

// ─── 11 Footer ───────────────────────────────────────────────────────────────
export const footer = {
  copyright: "© 2026 Syed Nazil",
  backToTop: "Back to top",
};
