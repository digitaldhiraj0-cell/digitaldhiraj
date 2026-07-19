import type { LucideIcon } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  benefits: string[];
  icon: LucideIcon;
};

export type CaseStudy = {
  client: string;
  category: string;
  problem: string;
  strategy: string;
  execution: string;
  result: string;
  roi: string;
};

export type Project = {
  title: string;
  category: "Growth" | "AI" | "Development" | "Research";
  description: string;
  stack: string[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
};
