"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  Download,
  GraduationCap,
  Languages as LanguagesIcon,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserRound,
} from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  certifications,
  education,
  experienceTimeline,
  languages,
  resumeHighlights,
  resumeProfile,
  resumeProjects,
  resumeSkills,
  softSkills,
  technicalSkills,
} from "@/constants/resume";

const sectionMotion = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease: "easeOut" },
} as const;

function MotionSection({
  children,
  className,
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <section id={id} aria-labelledby={labelledBy} className={className}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      aria-labelledby={labelledBy}
      className={className}
      {...sectionMotion}
    >
      {children}
    </motion.section>
  );
}

function ResumeSectionHeading({
  eyebrow,
  title,
  copy,
  id,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  id: string;
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <Badge>{eyebrow}</Badge>
      <h2
        id={id}
        className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
      >
        {title}
      </h2>
      {copy ? (
        <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
          {copy}
        </p>
      ) : null}
    </div>
  );
}

function SkillBar({ name, value }: { name: string; value: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm font-semibold">
        <span className="text-slate-800 dark:text-slate-100">{name}</span>
        <span className="text-blue-700 dark:text-blue-200">{value}%</span>
      </div>
      <div
        className="h-2 rounded-full bg-slate-100 dark:bg-white/10"
        role="progressbar"
        aria-label={`${name} proficiency`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <span
          className="block h-full rounded-full bg-blue-600"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function ContactLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-blue-300/40 dark:hover:text-blue-100"
    >
      <Icon className="h-4 w-4 text-blue-600 dark:text-blue-300" />
      {label}
    </Link>
  );
}

export function ResumePage() {
  return (
    <main className="overflow-hidden">
      <section className="relative isolate pt-32 pb-20 sm:pt-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_24%_8%,rgba(37,99,235,0.20),transparent_34%),linear-gradient(180deg,#ffffff,rgba(239,246,255,0.72)_48%,#ffffff)] dark:bg-[radial-gradient(circle_at_24%_8%,rgba(59,130,246,0.22),transparent_34%),linear-gradient(180deg,#020617,#0f172a_54%,#020617)]" />
        <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <Badge>Professional Resume</Badge>
            <h1 className="mt-6 max-w-4xl text-balance text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl dark:text-white">
              {resumeProfile.role}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600 dark:text-slate-300">
              {resumeProfile.summary}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link
                  href={resumeProfile.resumePdf}
                  download
                  aria-label="Download Dhiraj resume as a PDF"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/#contact">
                  Discuss a project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-slate-600 sm:grid-cols-2 dark:text-slate-300">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-600" />
                {resumeProfile.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-blue-600" />
                {resumeProfile.availability}
              </span>
            </div>
          </div>

          <Card className="p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-900">
              <Image
                src="/digitaldhiraj.png"
                alt="Dhiraj in a professional office setting"
                fill
                priority
                sizes="(min-width: 1024px) 460px, calc(100vw - 64px)"
                className="object-cover object-[52%_38%]"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-lg border border-white/45 bg-white/85 p-4 shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-950/82">
                <p className="text-sm font-semibold text-slate-950 dark:text-white">
                  {resumeProfile.name}
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">
                  Strategy, CRO, AI systems, and full-stack delivery from
                  Kathmandu.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section aria-label="Resume highlights" className="pb-16">
        <div className="section-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {resumeHighlights.map((highlight) => (
            <Card key={highlight.label} className="p-6">
              <div className="text-3xl font-bold text-slate-950 dark:text-white">
                {highlight.value}
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {highlight.label}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <MotionSection
        id="summary"
        labelledBy="summary-heading"
        className="py-20"
      >
        <div className="section-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <ResumeSectionHeading
            id="summary-heading"
            eyebrow="Profile"
            title="Professional Summary"
            copy="A practical builder with strategy depth, conversion instincts, and a strong bias toward clear implementation."
          />
          <Card className="p-7">
            <UserRound className="mb-5 h-6 w-6 text-blue-600" />
            <p className="text-lg leading-9 text-slate-700 dark:text-slate-200">
              I work at the intersection of customer psychology, performance
              marketing, interface design, AI workflows, and modern web
              development. My strongest contribution is turning messy growth
              signals into a coherent system: what customers need to believe,
              what the page should communicate, what workflow should support
              delivery, and what needs to be measured next.
            </p>
          </Card>
        </div>
      </MotionSection>

      <MotionSection
        id="skills"
        labelledBy="skills-heading"
        className="bg-slate-50 py-24 dark:bg-slate-950"
      >
        <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <ResumeSectionHeading
              id="skills-heading"
              eyebrow="Core strengths"
              title="Skills with measurable depth"
              copy="The mix reflects the work I do most often: research, strategy, conversion, AI systems, and production-ready web execution."
            />
            <div className="flex flex-wrap gap-2">
              {technicalSkills.slice(0, 8).map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
          </div>
          <Card className="p-7">
            <div className="grid gap-6">
              {resumeSkills.map((skill) => (
                <SkillBar key={skill.name} {...skill} />
              ))}
            </div>
          </Card>
        </div>
      </MotionSection>

      <MotionSection
        id="experience"
        labelledBy="experience-heading"
        className="py-24"
      >
        <div className="section-shell">
          <ResumeSectionHeading
            id="experience-heading"
            eyebrow="Experience"
            title="Experience Timeline"
            copy="A career path shaped around understanding customer behavior, improving conversion, and shipping useful systems."
          />
          <div className="relative grid gap-5">
            <div className="absolute left-4 top-2 hidden h-[calc(100%-1rem)] w-px bg-slate-200 md:block dark:bg-white/10" />
            {experienceTimeline.map((item) => (
              <Card
                key={`${item.period}-${item.title}`}
                className="relative p-6 md:ml-12"
              >
                <span className="absolute -left-[3.25rem] top-7 hidden h-9 w-9 place-items-center rounded-full border border-blue-200 bg-white text-blue-600 md:grid dark:border-blue-300/30 dark:bg-slate-950 dark:text-blue-200">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-blue-700 dark:text-blue-200">
                      {item.period}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                      {item.company}
                    </p>
                  </div>
                </div>
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
                <ul className="mt-5 grid gap-2">
                  {item.impact.map((impact) => (
                    <li
                      key={impact}
                      className="flex gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{impact}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection
        id="credentials"
        labelledBy="credentials-heading"
        className="bg-slate-50 py-24 dark:bg-slate-950"
      >
        <div className="section-shell">
          <ResumeSectionHeading
            id="credentials-heading"
            eyebrow="Credentials"
            title="Education and Certifications"
          />
          <div className="grid gap-5 lg:grid-cols-2">
            <Card className="p-7">
              <GraduationCap className="mb-5 h-6 w-6 text-blue-600" />
              <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
                Education
              </h3>
              <div className="mt-6 grid gap-5">
                {education.map((item) => (
                  <article key={item.degree}>
                    <p className="text-sm font-semibold text-blue-700 dark:text-blue-200">
                      {item.period}
                    </p>
                    <h4 className="mt-1 font-bold text-slate-950 dark:text-white">
                      {item.degree}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                      {item.school}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                      {item.detail}
                    </p>
                  </article>
                ))}
              </div>
            </Card>
            <Card className="p-7">
              <Award className="mb-5 h-6 w-6 text-blue-600" />
              <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
                Certifications
              </h3>
              <ul className="mt-6 grid gap-3">
                {certifications.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </MotionSection>

      <MotionSection
        id="projects"
        labelledBy="projects-heading"
        className="py-24"
      >
        <div className="section-shell">
          <ResumeSectionHeading
            id="projects-heading"
            eyebrow="Selected work"
            title="Projects"
            copy="Representative work showing how strategy and implementation come together."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {resumeProjects.map((project) => (
              <Card
                key={project.title}
                className="p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <Badge>{project.category}</Badge>
                <h3 className="mt-4 text-xl font-bold text-slate-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection
        id="capabilities"
        labelledBy="capabilities-heading"
        className="bg-slate-50 py-24 dark:bg-slate-950"
      >
        <div className="section-shell">
          <ResumeSectionHeading
            id="capabilities-heading"
            eyebrow="Capabilities"
            title="Technical skills, soft skills, and languages"
          />
          <div className="grid gap-5 lg:grid-cols-3">
            <SkillCloud
              icon={<Code2 className="h-5 w-5" />}
              title="Technical Skills"
              items={technicalSkills}
            />
            <SkillCloud
              icon={<Sparkles className="h-5 w-5" />}
              title="Soft Skills"
              items={softSkills}
            />
            <Card className="p-6">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg bg-blue-600 text-white">
                <LanguagesIcon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                Languages
              </h3>
              <div className="mt-5 grid gap-3">
                {languages.map((language) => (
                  <div key={language.name}>
                    <p className="font-semibold text-slate-950 dark:text-white">
                      {language.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {language.level}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </MotionSection>

      <MotionSection
        id="resume-contact"
        labelledBy="resume-contact-heading"
        className="bg-slate-950 py-24 text-white"
      >
        <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <Badge className="border-blue-300/40 bg-blue-400/10 text-blue-100">
              Contact
            </Badge>
            <h2
              id="resume-contact-heading"
              className="mt-5 text-4xl font-bold tracking-tight"
            >
              Let&apos;s build a clearer growth system.
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-slate-300">
              Reach out for growth strategy, conversion improvement, AI workflow
              design, or a polished Next.js experience.
            </p>
          </div>
          <div className="grid content-start gap-3 sm:grid-cols-2">
            <ContactLink
              href={`mailto:${resumeProfile.email}`}
              icon={Mail}
              label={resumeProfile.email}
            />
            <ContactLink
              href={`tel:${resumeProfile.phone.replace(/\s/g, "")}`}
              icon={Phone}
              label={resumeProfile.phone}
            />
            <div className="flex min-h-11 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-200 sm:col-span-2">
              <MapPin className="h-4 w-4 text-blue-300" />
              {resumeProfile.location}
            </div>
            <Button asChild size="lg" className="mt-3 sm:col-span-2">
              <Link href={resumeProfile.resumePdf} download>
                <Download className="h-4 w-4" />
                Download Resume (PDF)
              </Link>
            </Button>
          </div>
        </div>
      </MotionSection>
    </main>
  );
}

function SkillCloud({
  icon,
  title,
  items,
}: {
  icon: ReactNode;
  title: string;
  items: string[];
}) {
  return (
    <Card className="p-6">
      <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg bg-blue-600 text-white">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-950 dark:text-white">
        {title}
      </h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item}>{item}</Badge>
        ))}
      </div>
    </Card>
  );
}
