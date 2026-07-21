import type { Metadata } from "next";
import { AnimatedCursor } from "@/components/interactive/animated-cursor";
import {
  BackToTop,
  CommandMenuHint,
  ReadingProgress,
} from "@/components/interactive/page-effects";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ResumePage } from "@/components/sections/resume-page";
import { brand } from "@/constants/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Professional resume for Dhiraj, a research-led growth strategist, CRO specialist, AI prompt engineer, and full-stack Next.js developer.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "Resume | Digital Dhiraj",
    description:
      "Explore Dhiraj's professional summary, skills, experience, education, certifications, projects, and contact information.",
    url: "/resume",
    type: "profile",
  },
};

function stringifyJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default function Resume() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: brand.person,
    email: brand.email,
    telephone: brand.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressCountry: "NP",
    },
    jobTitle:
      "Research-Led Growth Strategist, CRO Specialist, AI Prompt Engineer, Full-Stack Developer",
    url: "/resume",
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(jsonLd) }}
      />
      <ReadingProgress />
      <Header />
      <ResumePage />
      <Footer />
      <CommandMenuHint />
      <BackToTop />
      <AnimatedCursor />
    </>
  );
}
