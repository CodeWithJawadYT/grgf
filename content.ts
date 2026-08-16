export const services = [
  { num: "01", title: "Web Development", desc: "Custom high-performance websites.", tag: "Build" },
  { num: "02", title: "3D & Interactive", desc: "Three.js / WebGL experiences and interactive interfaces.", tag: "Experience" },
  { num: "03", title: "UI/UX", desc: "Premium interfaces designed around usability and conversion.", tag: "Design" },
  { num: "04", title: "SEO", desc: "Technical SEO, semantic HTML, metadata and structured data.", tag: "Visibility" },
  { num: "05", title: "AEO", desc: "Content and structure optimized for answer engines.", tag: "Visibility" },
  { num: "06", title: "GEO", desc: "AI-search-ready website architecture and entity-focused content.", tag: "Visibility" },
  { num: "07", title: "Performance", desc: "Fast, optimized and responsive experiences.", tag: "Speed" },
];

export const work = [
  {
    num: "01 / 06",
    category: "Local Service — Barbershop",
    name: "Barbershop KWC",
    desc: "A clean, booking-focused site built to convert local search traffic into chair appointments.",
    url: "https://barbershopkwc.com/",
    glyph: "KWC",
  },
  {
    num: "02 / 06",
    category: "Brand Website",
    name: "Tigar",
    desc: "A modern brand presence with a focused layout built for clarity and fast load times.",
    url: "https://tigar.ca/",
    glyph: "Tigar",
  },
  {
    num: "03 / 06",
    category: "Local Service — Painting",
    name: "Cambrian Custom Painting",
    desc: "A trust-first site for a custom painting business, structured around portfolio and quote requests.",
    url: "https://cambriancustompainting.com/",
    glyph: "CCP",
  },
  {
    num: "04 / 06",
    category: "Local Service — Seasonal",
    name: "Snow Bros PTBO",
    desc: "A seasonal service site built for fast quoting and easy mobile contact during peak demand.",
    url: "https://snowbrosptbo.ca/",
    glyph: "Snow Bros",
  },
  {
    num: "05 / 06",
    category: "Local Service — Barbershop",
    name: "Fade District Cuts",
    desc: "A bold, gallery-driven barbershop site built to showcase work and drive bookings.",
    url: "https://www.fadedistrictcuts.com/",
    glyph: "FDC",
  },
  {
    num: "06 / 06",
    category: "Fitness Brand",
    name: "VFit Legacy",
    desc: "A high-energy fitness brand site structured around programs, coaching, and conversion.",
    url: "https://www.vfitlegacy.com/",
    glyph: "VFit",
  },
];

export interface PricingPlan {
  name: string;
  price: string;
  recommended?: boolean;
  features: string[];
}

export const pricing: PricingPlan[] = [
  {
    name: "Starter",
    price: "$149",
    features: [
      "Responsive website",
      "Modern UI",
      "Essential pages",
      "Basic SEO",
      "Performance optimization",
      "Contact integration",
    ],
  },
  {
    name: "Professional",
    price: "$299",
    recommended: true,
    features: [
      "Custom responsive website",
      "Premium UI/UX",
      "Advanced animations",
      "SEO optimization",
      "AEO-ready structure",
      "Performance optimization",
      "Multiple pages",
      "Conversion-focused sections",
    ],
  },
  {
    name: "Elite",
    price: "$499",
    features: [
      "Premium custom website",
      "Advanced 3D interactions",
      "Scroll animations",
      "GSAP animations",
      "Advanced SEO",
      "AEO",
      "GEO / AI-search-ready architecture",
      "Performance optimization",
      "Premium UI/UX",
      "Advanced project presentation",
    ],
  },
];

export const whyUs = [
  "Performance First",
  "Interactive By Design",
  "Built For Every Screen",
  "Search Ready",
  "Modern Engineering",
];

export const faqs = [
  {
    q: "What does JawyXDevs build?",
    a: "Custom websites, interactive 3D experiences, and modern UI/UX, built with SEO, AEO, and GEO-ready architecture.",
  },
  {
    q: "How much does a JawyXDevs website cost?",
    a: "Plans start at $149 for Starter, $299 for Professional, and $499 for Elite — see Pricing above for what's included in each.",
  },
  {
    q: "Do you build 3D websites?",
    a: "Yes. We build interactive 3D and WebGL experiences using Three.js, with an elegant fallback when WebGL isn't available on a device.",
  },
  {
    q: "Are JawyXDevs websites mobile responsive?",
    a: "Yes. Every build is designed for every screen size, with touch-friendly interactions and no horizontal overflow.",
  },
  {
    q: "Do you provide SEO?",
    a: "Yes. Technical SEO, semantic HTML, metadata, and structured data are included on every plan.",
  },
  {
    q: "What is included in the $299 Professional package?",
    a: "A custom responsive website with premium UI/UX, advanced animations, SEO optimization, AEO-ready structure, multiple pages, and conversion-focused sections.",
  },
  {
    q: "What is included in the $499 Elite package?",
    a: "A premium custom website with advanced 3D interactions, GSAP scroll animations, advanced SEO, AEO, GEO-ready architecture, and premium project presentation.",
  },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];
