"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/interactive/contact-form";
import { NewsletterForm } from "@/components/interactive/newsletter-form";
import { useLanguage } from "@/components/providers/language-provider";
import { PortfolioFilter } from "@/components/sections/portfolio-filter";
import { SectionHeading } from "@/components/sections/section-heading";
import {
  benefits,
  brand,
  caseStudies,
  expertise,
  faqs,
  processSteps,
  services,
  skills,
  stats,
  testimonials,
  trustLogos,
} from "@/constants/site";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_10%,rgba(37,99,235,0.22),transparent_34%),linear-gradient(180deg,#ffffff,rgba(239,246,255,0.75)_46%,#ffffff)] dark:bg-[radial-gradient(circle_at_30%_10%,rgba(59,130,246,0.22),transparent_34%),linear-gradient(180deg,#020617,#0f172a_52%,#020617)]" />
      <div className="absolute inset-x-0 top-16 -z-10 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent" />
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Badge>{t.hero.badge}</Badge>
          <h1 className="mt-6 max-w-4xl text-balance text-5xl font-bold tracking-tight text-slate-950 sm:text-7xl dark:text-white">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600 dark:text-slate-300">
            {t.hero.copy}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#contact">
                {t.hero.primary}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="#case-studies">{t.hero.secondary}</Link>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
            {t.hero.proof.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-blue-600/10 blur-3xl" />
          <Card className="overflow-hidden p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-900">
              <Image
                src="/digitaldhiraj.png"
                alt="Dhiraj seated at a desk in a professional office setting"
                fill
                priority
                sizes="(min-width: 1024px) 520px, calc(100vw - 64px)"
                className="object-cover object-[52%_38%]"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/40 bg-white/80 p-4 shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-950/80">
                <p className="text-sm font-semibold text-slate-950 dark:text-white">
                  {t.hero.imageTitle}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  {t.hero.imageCopy}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  const { t } = useLanguage();

  return (
    <section className="py-14">
      <div className="section-shell">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={stat.label} className="p-6">
              <div className="text-3xl font-bold text-slate-950 dark:text-white">
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {t.stats[index]}
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
          {trustLogos.map((logo) => (
            <span key={logo}>{logo}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProblemSolutionSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20">
      <div className="section-shell grid gap-6 lg:grid-cols-2">
        <Card className="p-8">
          <Badge>{t.problem.eyebrow}</Badge>
          <h2 className="mt-5 text-3xl font-bold text-slate-950 dark:text-white">
            {t.problem.title}
          </h2>
          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
            {t.problem.copy}
          </p>
        </Card>
        <Card className="p-8">
          <Badge>{t.problem.solutionEyebrow}</Badge>
          <h2 className="mt-5 text-3xl font-bold text-slate-950 dark:text-white">
            {t.problem.solutionTitle}
          </h2>
          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
            {t.problem.solutionCopy}
          </p>
        </Card>
      </div>
    </section>
  );
}

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          copy={t.services.copy}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const serviceText = t.services.items[index];

            return (
              <Card
                key={service.title}
                className="group p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg bg-blue-600 text-white">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                  {serviceText.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {serviceText.description}
                </p>
                <ul className="mt-5 grid gap-2">
                  {serviceText.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <Check className="h-4 w-4 text-blue-600" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="ghost" className="mt-5 px-0">
                  <Link href="#contact">
                    {t.services.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  const { t } = useLanguage();

  return (
    <section className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.why.eyebrow}
          title={t.why.title}
          copy={t.why.copy}
        />
        <div className="grid gap-4 md:grid-cols-2">
          {t.why.rows.map(([title, copy]) => (
            <Card key={title} className="flex gap-4 p-6">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-blue-600" />
              <div>
                <h3 className="font-bold text-slate-950 dark:text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {copy}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CaseStudiesSection() {
  const { t } = useLanguage();

  return (
    <section id="case-studies" className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.caseStudies.eyebrow}
          title={t.caseStudies.title}
          copy={t.caseStudies.copy}
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <Card key={study.client} className="p-6">
              <Badge>{study.category}</Badge>
              <h3 className="mt-4 text-xl font-bold text-slate-950 dark:text-white">
                {study.client}
              </h3>
              <div className="mt-5 grid gap-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                <p>
                  <strong className="text-slate-950 dark:text-white">
                    {t.caseStudies.labels.problem}:
                  </strong>{" "}
                  {study.problem}
                </p>
                <p>
                  <strong className="text-slate-950 dark:text-white">
                    {t.caseStudies.labels.strategy}:
                  </strong>{" "}
                  {study.strategy}
                </p>
                <p>
                  <strong className="text-slate-950 dark:text-white">
                    {t.caseStudies.labels.execution}:
                  </strong>{" "}
                  {study.execution}
                </p>
              </div>
              <div className="mt-6 rounded-lg bg-blue-50 p-4 dark:bg-blue-400/10">
                <div className="text-2xl font-bold text-blue-700 dark:text-blue-200">
                  {study.result}
                </div>
                <div className="mt-1 text-sm text-blue-700/80 dark:text-blue-100/80">
                  {study.roi}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.testimonials.eyebrow}
          title={t.testimonials.title}
          copy={t.testimonials.copy}
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="p-6">
              <div
                className="mb-5 flex gap-1 text-blue-600"
                aria-label="5 star rating"
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="leading-8 text-slate-700 dark:text-slate-200">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-blue-100 font-bold text-blue-700 dark:bg-blue-400/15 dark:text-blue-200">
                  {testimonial.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <div className="font-semibold text-slate-950 dark:text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section id="process" className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          copy={t.process.copy}
        />
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {processSteps.map((step, index) => (
            <Card key={step} className="p-5">
              <div className="mb-5 grid h-10 w-10 place-items-center rounded-full bg-blue-600 text-sm font-bold text-white">
                {index + 1}
              </div>
              <h3 className="font-bold text-slate-950 dark:text-white">
                {step}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {t.process.descriptions[index]}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BenefitsSection() {
  const { t } = useLanguage();

  return (
    <section className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.benefits.eyebrow}
          title={t.benefits.title}
          copy={t.benefits.copy}
        />
        <div className="grid gap-5 md:grid-cols-2">
          {benefits.map(([title, copy]) => (
            <Card key={title} className="p-7">
              <TrendingUp className="mb-5 h-6 w-6 text-blue-600" />
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                {title}
              </h3>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                {copy}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioSection() {
  const { t } = useLanguage();

  return (
    <section id="portfolio" className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.portfolio.eyebrow}
          title={t.portfolio.title}
          copy={t.portfolio.copy}
        />
        <PortfolioFilter />
      </div>
    </section>
  );
}

export function AboutSkillsSection() {
  const { t } = useLanguage();

  return (
    <section className="py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <Badge>{t.about.eyebrow}</Badge>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            {t.about.title}
          </h2>
          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
            {t.about.copy}
          </p>
          <div className="mt-6 grid gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            {t.about.details.map((detail) => (
              <div key={detail} className="flex gap-3">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                <p>{detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {expertise.map((item) => (
              <Card key={item.label} className="p-4">
                <item.icon className="mb-3 h-5 w-5 text-blue-600" />
                <div className="font-semibold text-slate-950 dark:text-white">
                  {item.label}
                </div>
              </Card>
            ))}
          </div>
        </div>
        <Card className="p-7">
          <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
            {t.about.skillsTitle}
          </h3>
          <div className="mt-7 grid gap-5">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                  <span>{skill.name}</span>
                  <span className="text-blue-600">{skill.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${skill.value}%` }}
                    aria-hidden
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}

export function FaqSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="section-shell">
        <SectionHeading
          eyebrow={t.faq.eyebrow}
          title={t.faq.title}
          copy={t.faq.copy}
        />
        <Card className="mx-auto max-w-3xl px-6">
          <Accordion type="single" collapsible>
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>
      </div>
    </section>
  );
}

export function NewsletterFinalCtaSection() {
  const { t } = useLanguage();

  return (
    <section className="py-24">
      <div className="section-shell grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Card className="p-7">
          <Clock className="mb-5 h-6 w-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
            {t.newsletter.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            {t.newsletter.copy}
          </p>
          <NewsletterForm />
        </Card>
        <div className="rounded-lg bg-blue-600 p-8 text-white shadow-2xl shadow-blue-600/25">
          <Badge className="border-white/25 bg-white/10 text-white">
            {t.newsletter.badge}
          </Badge>
          <h2 className="mt-5 text-balance text-4xl font-bold tracking-tight">
            {t.newsletter.ctaTitle}
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-blue-50">
            {t.newsletter.ctaCopy}
          </p>
          <Button asChild variant="secondary" size="lg" className="mt-7">
            <Link href="#contact">
              {t.newsletter.ctaButton}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-slate-950 py-24 text-white">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Badge className="border-blue-300/40 bg-blue-400/10 text-blue-100">
            {t.contact.eyebrow}
          </Badge>
          <h2 className="mt-5 text-4xl font-bold tracking-tight">
            {t.contact.title}
          </h2>
          <p className="mt-5 leading-8 text-slate-300">{t.contact.copy}</p>
          <div className="mt-8 grid gap-4 text-sm text-slate-300">
            <span className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-blue-300" /> {brand.email}
            </span>
            <span className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-blue-300" /> {brand.phone}
            </span>
            <span className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-blue-300" /> {brand.location}
            </span>
          </div>
        </div>
        <Card className="bg-white p-6 dark:bg-white/[0.06]">
          <ContactForm />
        </Card>
      </div>
    </section>
  );
}
