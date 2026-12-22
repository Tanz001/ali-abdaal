export interface GoalOption {
  id: string;
  label: string;
  product: string;
  promise: string;
  audience: string;
  price: string;
  ctaLabel: string;
  href: string;
  accent: "tangerine" | "sage" | "butter" | "paper";
}

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  meta: string;
  ctaLabel: string;
  href: string;
  visualType: "superfocus" | "lba" | "youtuber" | "lifeos";
}

export interface StatItem {
  id: string;
  target?: number;
  suffix?: string;
  decimals?: number;
  staticText?: string;
  label: string;
}

export const NAV_LINKS = [
  { label: "Start here", href: "#pick-your-goal" },
  { label: "Book", href: "#the-book" },
  { label: "Free", href: "#free-resources" },
  { label: "Products", href: "#products" },
] as const;

export const HERO_COPY = {
  headlineBefore: "Do ",
  headlineHighlight: "more of what matters",
  headlineAfter: ", and enjoy the journey.",
  support:
    "I'm a doctor-turned-entrepreneur who makes videos, writes books and builds tools that help you get more done without burning out.",
  primaryCta: { label: "Find your starting point", href: "#pick-your-goal" },
  secondaryCta: { label: "Watch on YouTube", href: "https://www.youtube.com/@aliabdaal" },
  proofChips: [
    "6.7M+ on YouTube",
    "NYT bestselling author",
  ],
};

export const GOAL_OPTIONS: GoalOption[] = [
  {
    id: "focus",
    label: "Focus and getting things done",
    product: "Superfocus",
    promise:
      "The science-backed system that keeps you on the actions that move you closest to your goals.",
    audience: "For anyone who wants calmer, deeper daily focus without burning out.",
    price: "Paid membership",
    ctaLabel: "Explore Superfocus",
    href: "https://superfocus.co",
    accent: "tangerine",
  },
  {
    id: "business",
    label: "Starting a business from my skills",
    product: "Lifestyle Business Academy",
    promise:
      "A guided, hands-on programme that turns your skills and ideas into a sustainable business.",
    audience: "For aspiring and early-stage founders building around their expertise.",
    price: "Paid programme",
    ctaLabel: "Explore the Academy",
    href: "https://lifestylebusinessacademy.com",
    accent: "sage",
  },
  {
    id: "youtube",
    label: "Growing on YouTube",
    product: "YouTuber Academy",
    promise:
      "Courses, systems and templates to start, grow and monetise a YouTube channel.",
    audience: "For creators ready to build a repeatable video workflow.",
    price: "Paid programme",
    ctaLabel: "Explore YouTuber Academy",
    href: "https://aliabdaal.com/youtuber-academy",
    accent: "butter",
  },
  {
    id: "lifeos",
    label: "Organising my life and goals",
    product: "LifeOS",
    promise: "A system for planning your life and goals.",
    audience: "For people who want their annual goals, projects and weekly plans in one place.",
    price: "Paid template system",
    ctaLabel: "Explore LifeOS",
    href: "https://aliabdaal.com/lifeos",
    accent: "paper",
  },
  {
    id: "free",
    label: "Learning good ideas, free",
    product: "LifeNotes + Feel-Good Productivity",
    promise:
      "Actionable productivity tips, practical life advice and highlights from my favourite books, delivered weekly(ish).",
    audience: "For curious readers who want to start slowly, at zero cost.",
    price: "Free",
    ctaLabel: "Join LifeNotes, free",
    href: "#lifenotes",
    accent: "butter",
  },
];

export const STATS_ITEMS: StatItem[] = [
  {
    id: "youtube",
    target: 6.7,
    decimals: 1,
    suffix: "M+",
    label: "YouTube subscribers",
  },
  {
    id: "instagram",
    target: 1.1,
    decimals: 1,
    suffix: "M+",
    label: "on Instagram",
  },
  {
    id: "newsletter",
    target: 443000,
    decimals: 0,
    suffix: "+",
    label: "newsletter readers",
  },
  {
    id: "author",
    staticText: "NYT",
    label: "bestselling author",
  },
];

export const TRUST_COPY = {
  headline: "I started with a stethoscope and a laptop.",
  // Placeholder bio — replace with approved biographical copy before publishing.
  bioParagraphs: [
    "While studying at Cambridge and later working as a doctor, I began filming videos about studying, systems and how to make hard work feel lighter.",
    "Today, I'm a doctor-turned-entrepreneur, co-founder of Superfocus, founder of Lifestyle Business Academy and author of Feel-Good Productivity—still testing ideas in public and sharing what actually helps.",
  ],
  credentials: [
    "Studied at Cambridge",
    "Doctor-turned-entrepreneur",
    "Co-founder of Superfocus",
  ],
};

export const PRODUCTS_LIST: ProductItem[] = [
  {
    id: "superfocus",
    name: "Superfocus",
    tagline: "Deep work, designed for real life",
    description:
      "The science-backed system that keeps you on the actions that move you closest to your goals.",
    meta: "Co-founded by Ali Abdaal",
    ctaLabel: "Learn more",
    href: "https://superfocus.co",
    visualType: "superfocus",
  },
  {
    id: "lba",
    name: "Lifestyle Business Academy",
    tagline: "Build a business around your life",
    description:
      "A guided, hands-on programme that turns your skills and ideas into a sustainable business.",
    meta: "Founded by Ali Abdaal",
    ctaLabel: "Learn more",
    href: "https://lifestylebusinessacademy.com",
    visualType: "lba",
  },
  {
    id: "youtuber-academy",
    name: "YouTuber Academy",
    tagline: "Start, grow and monetise",
    description:
      "Courses, systems and templates to start, grow and monetise a YouTube channel.",
    meta: "Channel systems & templates",
    ctaLabel: "Learn more",
    href: "https://aliabdaal.com/youtuber-academy",
    visualType: "youtuber",
  },
  {
    id: "lifeos",
    name: "LifeOS",
    tagline: "Clarity for your calendar and goals",
    description: "A system for planning your life and goals.",
    meta: "Life planning workspace",
    ctaLabel: "Learn more",
    href: "https://aliabdaal.com/lifeos",
    visualType: "lifeos",
  },
];

export const LIFENOTES_INBOX_TITLES = [
  {
    title: "The Bonus Round Mindset",
    meta: "LifeNotes · Weekly(ish) letter",
  },
  {
    title: "My new morning routine that I love",
    meta: "LifeNotes · Productivity & energy",
  },
  {
    title: "A tiny life hack I just discovered",
    meta: "LifeNotes · Practical life advice",
  },
];

export const ARTICLE_HEADLINES = [
  { title: "How to study without burning out", topic: "Learning" },
  { title: "Making productivity feel good", topic: "Energy" },
  { title: "Simple systems for weekly reviews", topic: "Planning" },
];

export const BOOK_NOTES_SPINES = [
  { title: "Feel-Good Notes", bg: "#1E3B32", text: "#F8F3EA", tilt: -3 },
  { title: "Deep Work", bg: "#EFE6D8", text: "#1C1814", tilt: 2 },
  { title: "Atomic Habits", bg: "#F28C38", text: "#1C1814", tilt: -1 },
  { title: "Slow Productivity", bg: "#B7C4A8", text: "#1C1814", tilt: 4 },
  { title: "Show Your Work", bg: "#F7D774", text: "#1C1814", tilt: -2 },
];

export const BOOK_COPY = {
  title: "Feel-Good Productivity",
  description:
    "My New York Times bestseller on how to do more of what matters while enjoying the journey. Available in 35+ languages, with 2,000+ five-star reviews.",
  details: "NYT bestseller · 35+ languages · 2,000+ five-star reviews",
  ctaLabel: "Get the book",
  href: "https://feelgoodproductivity.com",
};

export const TESTIMONIAL_PLACEHOLDERS = Array.from({ length: 12 }, (_, idx) => ({
  id: `testimonial-${idx + 1}`,
  quote: "Testimonial placeholder: paste real quote, name and role",
}));

export const FOOTER_LINKS = [
  { label: "About", href: "https://aliabdaal.com/about/" },
  { label: "Contact", href: "https://aliabdaal.com/contact/" },
  { label: "Videos", href: "https://www.youtube.com/@aliabdaal" },
  { label: "Podcast", href: "https://aliabdaal.com/podcast/" },
  { label: "Book Notes", href: "https://aliabdaal.com/book-notes/" },
  { label: "Privacy", href: "https://aliabdaal.com/privacy-policy/" },
] as const;
