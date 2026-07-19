import { AnimatedCursor } from "@/components/interactive/animated-cursor";
import {
  BackToTop,
  CommandMenuHint,
  ReadingProgress,
  StickyCta,
} from "@/components/interactive/page-effects";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import {
  AboutSkillsSection,
  BenefitsSection,
  CaseStudiesSection,
  ContactSection,
  FaqSection,
  HeroSection,
  NewsletterFinalCtaSection,
  PortfolioSection,
  ProblemSolutionSection,
  ProcessSection,
  ServicesSection,
  TestimonialsSection,
  TrustSection,
  WhyChooseSection,
} from "@/components/sections/home-sections";
import { brand } from "@/constants/site";
import { siteUrl } from "@/lib/utils";

function stringifyJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default function Home() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: brand.person,
      url: siteUrl,
      email: brand.email,
      jobTitle:
        "Marketing Strategist, Customer Research Expert, CRO Specialist, AI Prompt Engineer, Full-Stack Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: brand.name,
      url: siteUrl,
      email: brand.email,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: "Digital Dhiraj Portfolio",
      creator: brand.person,
      about:
        "Research-led marketing strategy, CRO, AI systems, and Next.js development",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(jsonLd) }}
      />
      <ReadingProgress />
      <Header />
      <main>
        <HeroSection />
        <TrustSection />
        <ProblemSolutionSection />
        <ServicesSection />
        <WhyChooseSection />
        <CaseStudiesSection />
        <TestimonialsSection />
        <ProcessSection />
        <BenefitsSection />
        <PortfolioSection />
        <AboutSkillsSection />
        <FaqSection />
        <NewsletterFinalCtaSection />
        <ContactSection />
      </main>
      <Footer />
      <StickyCta />
      <CommandMenuHint />
      <BackToTop />
      <AnimatedCursor />
    </>
  );
}
