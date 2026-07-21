"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/providers/language-provider";
import { projects } from "@/constants/site";
import type { Project } from "@/types/site";
import { cn } from "@/lib/utils";

const filters: Array<Project["category"] | "All"> = [
  "All",
  "Growth",
  "AI",
  "Development",
  "Research",
];

export function PortfolioFilter() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const { t } = useLanguage();
  const visible =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);
  const filterLabels: Record<(typeof filters)[number], string> = {
    All: t.portfolio.filters.all,
    Growth: t.portfolio.filters.growth,
    AI: t.portfolio.filters.ai,
    Development: t.portfolio.filters.development,
    Research: t.portfolio.filters.research,
  };

  return (
    <>
      <div
        className="mb-8 flex flex-wrap justify-center gap-2"
        role="tablist"
        aria-label={t.portfolio.aria}
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition",
              active === filter
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300",
            )}
          >
            {filterLabels[filter]}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((project) => {
          const projectIndex = projects.findIndex(
            (item) => item.title === project.title,
          );
          const projectText = t.portfolio.projects[projectIndex];

          return (
            <Card
              key={project.title}
              className="group overflow-hidden p-6 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-5 h-44 rounded-lg border border-slate-200 bg-[linear-gradient(135deg,#eff6ff,#ffffff_45%,#dbeafe)] p-4 dark:border-white/10 dark:bg-[linear-gradient(135deg,#0f172a,#1e3a8a_55%,#020617)]">
                <div className="h-full rounded-lg border border-white/80 bg-white/55 p-4 shadow-inner backdrop-blur dark:border-white/10 dark:bg-white/10">
                  <div className="mb-3 h-3 w-24 rounded-full bg-blue-500/70" />
                  <div className="grid gap-2">
                    <div className="h-4 w-3/4 rounded-full bg-slate-300/70 dark:bg-white/30" />
                    <div className="h-4 w-1/2 rounded-full bg-slate-200/80 dark:bg-white/20" />
                    <div className="mt-5 h-16 rounded-lg bg-blue-600/15" />
                  </div>
                </div>
              </div>
              <Badge>{projectText.category}</Badge>
              <h3 className="mt-4 text-xl font-bold text-slate-950 dark:text-white">
                {projectText.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {projectText.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <Button asChild variant="secondary" size="sm">
                  <a href={project.primaryCta.href}>
                    {projectText.primary}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <a href={project.secondaryCta.href}>
                    {projectText.secondary}
                    <Sparkles className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
