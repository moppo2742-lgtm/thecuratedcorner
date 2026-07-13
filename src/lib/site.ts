import {
  Sparkles,
  Palette,
  ShoppingBag,
  Gem,
  Compass,
  HeartHandshake,
  Search,
  LayoutGrid,
  Mail,
  Truck,
  ShieldCheck,
  Star,
  type LucideIcon,
} from "lucide-react";

export const siteConfig = {
  name: "The Curated Corner",
  shortName: "Curated Corner",
  tagline: "Handpicked fashion, beauty & lifestyle finds",
  description:
    "The Curated Corner is an editorial destination for handpicked fashion, beauty, and lifestyle finds — thoughtfully sourced recommendations, seasonal edits, and shopping inspiration.",
  url: "https://thecuratedcorner.com",
  locale: "en_US",
  email: "hello@thecuratedcorner.com",
  phone: "+1 (555) 018-2274",
  address: "142 Editorial Lane, Suite 7, New York, NY 10012",
  ogImage: "/opengraph-image.png",
  author: "The Curated Corner",
  keywords: [
    "curated fashion",
    "beauty finds",
    "lifestyle recommendations",
    "shopping inspiration",
    "product edits",
    "affiliate recommendations",
    "seasonal edits",
  ],
  social: {
    instagram: "https://instagram.com",
    pinterest: "https://pinterest.com",
    twitter: "https://twitter.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com",
  },
};

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Edits", href: "#services" },
  { label: "Features", href: "#features" },
  { label: "Collections", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Journal", href: "#blog" },
  { label: "FAQ", href: "#faq" },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
};

export const services: Service[] = [
  {
    icon: ShoppingBag,
    title: "Curated Edits",
    description:
      "Seasonal shopping edits across fashion, beauty, and home — every piece hand-selected and quality-checked by our editors.",
    href: "#portfolio",
  },
  {
    icon: Palette,
    title: "Style Guides",
    description:
      "Capsule wardrobes, colour stories, and styling playbooks that make getting dressed feel effortless and intentional.",
    href: "#features",
  },
  {
    icon: Gem,
    title: "Beauty Rituals",
    description:
      "Skincare routines and clean beauty picks we actually use — reviewed honestly and refreshed every season.",
    href: "#features",
  },
  {
    icon: Compass,
    title: "Lifestyle Discovery",
    description:
      "Home, wellness, and travel finds that elevate the everyday — from linen sheets to the perfect carry-on.",
    href: "#portfolio",
  },
  {
    icon: HeartHandshake,
    title: "Personal Shortlists",
    description:
      "Tell us your taste and budget; we build a tailored shortlist so you skip the scroll and buy with confidence.",
    href: "#pricing",
  },
  {
    icon: Sparkles,
    title: "Trend Reports",
    description:
      "Ahead-of-the-curve reports on what's next, so your wardrobe and shelf always feel a season early.",
    href: "#blog",
  },
];

export type Feature = { title: string; description: string };

export const features: Feature[] = [
  {
    title: "Independently tested",
    description: "We buy and try before we recommend — no paid placements dressed up as picks.",
  },
  {
    title: "Editor-led selection",
    description: "A small team of stylists and beauty editors reviews every item before it makes the list.",
  },
  {
    title: "Price-aware picks",
    description: "Splurge and save options side by side, so there's something worth loving at every budget.",
  },
  {
    title: "Refreshed weekly",
    description: "New edits drop every week — your feed never goes stale and never gets cluttered.",
  },
];

export type Project = {
  title: string;
  category: "Fashion" | "Beauty" | "Home" | "Wellness";
  blurb: string;
  span: "tall" | "wide" | "regular";
};

export const projects: Project[] = [
  { title: "The Autumn Layers Edit", category: "Fashion", blurb: "12 transitional pieces for the in-between season.", span: "tall" },
  { title: "Glass-Skin Routine", category: "Beauty", blurb: "A 6-step ritual for a lit-from-within glow.", span: "regular" },
  { title: "Quiet Luxury at Home", category: "Home", blurb: "Understated finds that feel expensive.", span: "wide" },
  { title: "The Capsule Denim Guide", category: "Fashion", blurb: "Five silhouettes that flatter every frame.", span: "regular" },
  { title: "Morning Wellness Ritual", category: "Wellness", blurb: "Small habits, calmer mornings.", span: "regular" },
  { title: "Clean Beauty Shelf", category: "Beauty", blurb: "Non-negotiables for a minimalist vanity.", span: "tall" },
  { title: "The Weekend Table", category: "Home", blurb: "Tablescapes for slow Sunday lunches.", span: "regular" },
  { title: "Reset & Restore", category: "Wellness", blurb: "Our editors' favourite recovery finds.", span: "wide" },
];

export const projectCategories = ["All", "Fashion", "Beauty", "Home", "Wellness"] as const;

export type Step = { title: string; description: string; icon: LucideIcon };

export const processSteps: Step[] = [
  { title: "Discover", description: "We scout hundreds of products across trusted retailers and emerging brands.", icon: Search },
  { title: "Curate", description: "Editors test, compare, and shortlist only pieces worth your attention.", icon: LayoutGrid },
  { title: "Publish", description: "Each edit is styled, photographed, and written up with an honest verdict.", icon: Sparkles },
  { title: "Share", description: "Finds land in your inbox weekly, ready to shop with a single tap.", icon: Mail },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  rating: number;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "The Curated Corner has completely replaced my endless late-night scrolling. Every edit feels like a friend with great taste sending me exactly what I need.",
    name: "Amara Whitfield",
    role: "Creative Director",
    rating: 5,
    initials: "AW",
  },
  {
    quote:
      "I've bought at least a dozen things from their beauty shelf and not one miss. Honest reviews, gorgeous photos, and zero fluff.",
    name: "Priya Nair",
    role: "Product Designer",
    rating: 5,
    initials: "PN",
  },
  {
    quote:
      "Their capsule wardrobe guide saved me a small fortune. I finally shop with intention instead of impulse.",
    name: "Sofia Marchetti",
    role: "Founder, Atelier M",
    rating: 5,
    initials: "SM",
  },
  {
    quote:
      "The weekly journal is the only newsletter I actually open. It's like having a personal stylist in my inbox.",
    name: "Elena Rossi",
    role: "Editor-at-Large",
    rating: 5,
    initials: "ER",
  },
];

export type Plan = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Explorer",
    price: "Free",
    cadence: "forever",
    description: "Everything you need to start shopping smarter.",
    features: ["Weekly curated edit", "Access to the journal", "Seasonal trend reports", "Community picks"],
    cta: "Join free",
  },
  {
    name: "Insider",
    price: "$9",
    cadence: "/month",
    description: "For the always-curious, always-styled.",
    features: [
      "Everything in Explorer",
      "Early access to edits",
      "Full style guide library",
      "Splurge vs. save breakdowns",
      "Members-only discounts",
    ],
    cta: "Start Insider",
    highlighted: true,
  },
  {
    name: "Concierge",
    price: "$29",
    cadence: "/month",
    description: "A personal shopper on speed dial.",
    features: [
      "Everything in Insider",
      "Personal shortlists",
      "1:1 styling sessions",
      "Priority editor replies",
      "First look at collabs",
    ],
    cta: "Go Concierge",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "How do you choose what to feature?",
    answer:
      "Our editors research, purchase, and test products before recommending them. We prioritise quality, value, and genuine usefulness — never how much a brand pays us.",
  },
  {
    question: "Do you earn a commission?",
    answer:
      "Some links are affiliate links, which means we may earn a small commission when you buy — at no extra cost to you. It never influences which products we recommend. See our affiliate disclosure for details.",
  },
  {
    question: "How often are new edits published?",
    answer:
      "Fresh edits drop every week, with larger seasonal collections four times a year. Insider members get early access.",
  },
  {
    question: "Can I cancel my membership anytime?",
    answer: "Absolutely. Plans are month-to-month with no lock-in — cancel in one click from your account settings.",
  },
  {
    question: "Do you ship products directly?",
    answer:
      "We don't sell or ship products ourselves. We curate finds from trusted retailers and link you straight to them to purchase.",
  },
];

export type Post = {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
};

export const posts: Post[] = [
  {
    title: "The 10 Wardrobe Staples Worth Investing In This Year",
    excerpt: "Timeless pieces that earn their place — and their price tag — season after season.",
    category: "Fashion",
    readTime: "6 min read",
    date: "Jul 2, 2026",
  },
  {
    title: "Clean Beauty, Decoded: What Actually Matters",
    excerpt: "Cutting through the jargon to the ingredients and rituals genuinely worth your time.",
    category: "Beauty",
    readTime: "8 min read",
    date: "Jun 24, 2026",
  },
  {
    title: "How to Build a Home That Feels Expensive (On Any Budget)",
    excerpt: "Small, intentional swaps that make any space feel considered and calm.",
    category: "Home",
    readTime: "5 min read",
    date: "Jun 15, 2026",
  },
];

export type Stat = { value: string; label: string };

export const heroStats: Stat[] = [
  { value: "250K+", label: "Readers monthly" },
  { value: "4,800", label: "Products tested" },
  { value: "1,200", label: "Curated edits" },
  { value: "4.9/5", label: "Reader rating" },
];

export const trustBadges: { icon: LucideIcon; label: string }[] = [
  { icon: ShieldCheck, label: "Independently reviewed" },
  { icon: Truck, label: "Trusted retailers only" },
  { icon: Star, label: "4.9/5 reader rating" },
];

export const brands = [
  "AURELIE",
  "MAISON NORD",
  "LUMEN",
  "Atelier M",
  "VERDANT",
  "Solene",
  "NORTHWELL",
  "Éclat",
];

export type TimelineItem = { year: string; title: string; description: string };

export const timeline: TimelineItem[] = [
  { year: "2019", title: "A newsletter is born", description: "The Curated Corner started as a weekly email to friends sharing our favourite finds." },
  { year: "2021", title: "10,000 readers", description: "Word spread. Our little edit grew into a community of curious, considered shoppers." },
  { year: "2023", title: "The editorial studio", description: "We built a small team of stylists and beauty editors to test everything first-hand." },
  { year: "2026", title: "250K strong", description: "Today we're a trusted destination for handpicked fashion, beauty, and lifestyle." },
];
