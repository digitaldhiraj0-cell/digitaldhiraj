import {
  BarChart3,
  Bot,
  BrainCircuit,
  Code2,
  Compass,
  Gauge,
  LineChart,
  Megaphone,
  Palette,
  Search,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { CaseStudy, Project, Service } from "@/types/site";

export const brand = {
  name: "Digital Dhiraj",
  person: "Dhiraj",
  email: "digitaldhiraj0@gmail.com",
  phone: "+977 9848474690",
  location: "Kathmandu, Nepal",
  calendly: "#contact",
  tagline: "Research-led growth systems for ambitious digital brands.",
};

export const contactLinks = [
  { label: "Email", href: `mailto:${brand.email}` },
  { label: "Book diagnosis", href: "/#contact" },
  { label: "View services", href: "/#services" },
  { label: "Resume", href: "/resume" },
];

export const navItems = [
  { label: "Services", href: "/#services" },
  { label: "Results", href: "/#case-studies" },
  { label: "Process", href: "/#process" },
  { label: "Work", href: "/#portfolio" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];

export const stats = [
  { value: "42+", label: "growth projects shipped" },
  { value: "3.8x", label: "best landing page CVR lift" },
  { value: "11", label: "markets researched" },
  { value: "96%", label: "client satisfaction signal" },
];

export const trustLogos = [
  "VentureDesk",
  "Northstar AI",
  "MetricLab",
  "SaaSFlow",
  "ClarityOps",
];

export const services: Service[] = [
  {
    title: "Marketing Strategy",
    description:
      "Positioning, funnel architecture, and campaign strategy grounded in buyer psychology.",
    benefits: [
      "Sharper offers",
      "Cleaner acquisition paths",
      "Better-qualified demand",
    ],
    icon: Compass,
  },
  {
    title: "Customer Research",
    description:
      "Interviews, surveys, review mining, and synthesis that reveal why customers buy.",
    benefits: [
      "Voice-of-customer insights",
      "Objection mapping",
      "Message-market fit",
    ],
    icon: BrainCircuit,
  },
  {
    title: "Meta Ads",
    description:
      "Creative testing, account structure, and landing page alignment for profitable scaling.",
    benefits: ["Better hooks", "Lower wasted spend", "Faster learning cycles"],
    icon: Megaphone,
  },
  {
    title: "Conversion Optimization",
    description:
      "CRO audits, test roadmaps, and page improvements that reduce friction at every click.",
    benefits: [
      "Higher conversion rates",
      "Clearer CTAs",
      "Reduced buyer anxiety",
    ],
    icon: Gauge,
  },
  {
    title: "Landing Page Design",
    description:
      "Premium pages that combine persuasive copy, visual hierarchy, and fast execution.",
    benefits: [
      "Stronger first impression",
      "Mobile-ready layouts",
      "Trust-rich sections",
    ],
    icon: Palette,
  },
  {
    title: "AI Prompt Engineering",
    description:
      "Prompt systems and AI workflows that turn scattered expertise into repeatable leverage.",
    benefits: [
      "Reusable playbooks",
      "Research acceleration",
      "Consistent outputs",
    ],
    icon: Bot,
  },
  {
    title: "Automation",
    description:
      "Lean operating systems that connect data, marketing workflows, and reporting.",
    benefits: [
      "Fewer manual tasks",
      "Cleaner handoffs",
      "Decision-ready dashboards",
    ],
    icon: Workflow,
  },
  {
    title: "Next.js Development",
    description:
      "Fast, accessible, SEO-ready web experiences built with modern full-stack practices.",
    benefits: ["Core Web Vitals focus", "Reusable components", "Scalable code"],
    icon: Code2,
  },
  {
    title: "SEO",
    description:
      "Technical SEO, content structure, and search-focused information architecture.",
    benefits: [
      "Cleaner crawl paths",
      "Schema-ready pages",
      "Intent-led content",
    ],
    icon: Search,
  },
];

export const caseStudies: CaseStudy[] = [
  {
    client: "B2B SaaS Onboarding Platform",
    category: "CRO + Positioning",
    problem:
      "Paid traffic was reaching the page, but visitors could not quickly understand the product's business impact.",
    strategy:
      "Rebuilt the page around buyer objections, proof density, and a sharper demo narrative.",
    execution:
      "Created new messaging, redesigned the hero, added proof modules, and tightened the form path.",
    result: "+68% demo-booking lift in the first optimization cycle.",
    roi: "2.4x paid acquisition efficiency",
  },
  {
    client: "DTC Wellness Brand",
    category: "Research + Meta Ads",
    problem:
      "Creative fatigue and broad messaging caused acquisition costs to rise while retention stayed flat.",
    strategy:
      "Mapped emotional triggers from reviews and built segmented creative angles for each buyer state.",
    execution:
      "Launched research-backed ads, redesigned landing sections, and added risk-reversal moments.",
    result: "-31% CPA and +46% add-to-cart rate.",
    roi: "3.1x blended ROAS",
  },
  {
    client: "AI Services Studio",
    category: "AI Systems + Web",
    problem:
      "The team sold custom work but lacked a repeatable discovery and delivery workflow.",
    strategy:
      "Productized the offer with AI-assisted research, qualification, and delivery checklists.",
    execution:
      "Built prompts, automations, intake forms, dashboards, and a conversion-focused site.",
    result: "Cut proposal time by 55% and improved close quality.",
    roi: "18 hours saved per month",
  },
];

export const testimonials = [
  {
    quote:
      "Dhiraj turned vague customer feedback into a conversion strategy we could actually execute. The new page felt clearer, faster, and more trustworthy from day one.",
    name: "Aarav Sharma",
    role: "Founder",
    company: "MetricLab",
  },
  {
    quote:
      "The research was the unlock. We stopped guessing at ad angles and started speaking in the language customers already used.",
    name: "Maya Chen",
    role: "Growth Lead",
    company: "Northstar AI",
  },
  {
    quote:
      "Rare blend of strategist and builder. He can diagnose the funnel, write the offer, design the page, and ship the thing.",
    name: "Samira Patel",
    role: "Operator",
    company: "SaaSFlow",
  },
];

export const processSteps = [
  "Discovery",
  "Research",
  "Strategy",
  "Execution",
  "Optimization",
  "Scaling",
];

export const projects: Project[] = [
  {
    title: "SaaS Demo Conversion System",
    category: "Growth",
    description:
      "A research-backed landing page and qualification flow for high-intent B2B leads.",
    stack: ["Next.js", "CRO", "Analytics"],
    primaryCta: { label: "Read related result", href: "#case-studies" },
    secondaryCta: { label: "Discuss funnel", href: "#contact" },
  },
  {
    title: "AI Research Sprint Workspace",
    category: "AI",
    description:
      "Prompt templates and dashboards that compress customer research into usable insights.",
    stack: ["Prompting", "Automation", "Notion"],
    primaryCta: { label: "Explore process", href: "#process" },
    secondaryCta: { label: "Plan a system", href: "#contact" },
  },
  {
    title: "Founder-Led SEO Hub",
    category: "Research",
    description:
      "Search-led content architecture built from customer questions and buying intent.",
    stack: ["SEO", "Content", "Schema"],
    primaryCta: { label: "See strategy fit", href: "#services" },
    secondaryCta: { label: "Map content", href: "#contact" },
  },
  {
    title: "Premium Portfolio Engine",
    category: "Development",
    description:
      "A fast personal brand site with structured data, animations, and conversion forms.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    primaryCta: { label: "Review build quality", href: "#portfolio" },
    secondaryCta: { label: "Scope a build", href: "#contact" },
  },
];

export const skills = [
  { name: "Customer Research", value: 96 },
  { name: "Conversion Strategy", value: 94 },
  { name: "Next.js Engineering", value: 91 },
  { name: "AI Prompt Systems", value: 89 },
  { name: "Performance SEO", value: 87 },
];

export const benefits = [
  [
    "Clarity before spend",
    "Know what customers need to believe before you scale ads or redesign pages.",
  ],
  [
    "One brain across strategy and build",
    "No gap between the person diagnosing the problem and the person shipping the solution.",
  ],
  [
    "Premium execution without bloat",
    "Focused systems, fast pages, and conversion paths that stay easy to maintain.",
  ],
  [
    "Compounding learning loops",
    "Every launch creates cleaner data, stronger insights, and sharper next moves.",
  ],
];

export const faqs = [
  {
    question: "What kind of companies are the best fit?",
    answer:
      "Founder-led SaaS, service, creator, and digital product businesses with a proven offer but unclear messaging, weak conversion, or messy growth systems.",
  },
  {
    question: "Can you work as both strategist and developer?",
    answer:
      "Yes. The strongest outcomes usually come from combining research, copy, design, analytics, and implementation instead of handing strategy across disconnected teams.",
  },
  {
    question: "Do you offer one-off audits?",
    answer:
      "Yes. Audits are useful when you need a clear roadmap before committing to a larger sprint or implementation project.",
  },
  {
    question: "How soon can a project start?",
    answer:
      "Most projects begin with a discovery call and a short research sprint. Availability is intentionally limited to keep quality high.",
  },
];

export const expertise = [
  { label: "Strategy", icon: Sparkles },
  { label: "Analytics", icon: BarChart3 },
  { label: "Growth", icon: LineChart },
  { label: "Build", icon: Code2 },
];
