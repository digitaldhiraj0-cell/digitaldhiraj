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
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_10%,rgba(37,99,235,0.22),transparent_34%),linear-gradient(180deg,#ffffff,rgba(239,246,255,0.75)_46%,#ffffff)] dark:bg-[radial-gradient(circle_at_30%_10%,rgba(59,130,246,0.22),transparent_34%),linear-gradient(180deg,#020617,#0f172a_52%,#020617)]" />
      <div className="absolute inset-x-0 top-16 -z-10 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent" />
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Badge>Research-led growth partner for premium digital brands</Badge>
          <h1 className="mt-6 max-w-4xl text-balance text-5xl font-bold tracking-tight text-slate-950 sm:text-7xl dark:text-white">
            Turn customer psychology into faster pages, sharper offers, and
            cleaner growth.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600 dark:text-slate-300">
            I help founders and teams find the real buying triggers, translate
            them into high-converting strategy, and ship the website, AI
            workflow, or funnel system that makes growth easier to trust.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#contact">
                Book a discovery call
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="#case-studies">See proof of work</Link>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
            {["CRO audits", "AI prompt systems", "Next.js builds"].map(
              (item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  {item}
                </span>
              ),
            )}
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
                  Dhiraj, research-led growth strategist and builder
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Customer research, CRO, AI systems, and Next.js execution for
                  teams that want clearer growth decisions.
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
  return (
    <section className="py-14">
      <div className="section-shell">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6">
              <div className="text-3xl font-bold text-slate-950 dark:text-white">
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {stat.label}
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
  return (
    <section className="py-20">
      <div className="section-shell grid gap-6 lg:grid-cols-2">
        <Card className="p-8">
          <Badge>Problem</Badge>
          <h2 className="mt-5 text-3xl font-bold text-slate-950 dark:text-white">
            Most growth problems are messaging problems wearing different
            clothes.
          </h2>
          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
            Traffic arrives, but the page does not answer the buyer&apos;s
            private doubts. Ads get clicks, but the promise feels generic. Teams
            keep redesigning the surface while the real friction sits inside
            unclear positioning, missing proof, and unspoken objections.
          </p>
        </Card>
        <Card className="p-8">
          <Badge>Solution</Badge>
          <h2 className="mt-5 text-3xl font-bold text-slate-950 dark:text-white">
            Start with the customer mind, then build the system around it.
          </h2>
          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
            I combine research, strategy, copy, design, AI workflows, and
            full-stack implementation so every decision maps to what buyers need
            to believe before they act. The result is a growth asset that feels
            premium and performs with intent.
          </p>
        </Card>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Services"
          title="One senior partner across research, strategy, conversion, AI, and build."
          copy="Each service is designed to reduce uncertainty, increase trust, and move visitors toward a qualified next step."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group p-6 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg bg-blue-600 text-white">
                <service.icon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {service.description}
              </p>
              <ul className="mt-5 grid gap-2">
                {service.benefits.map((benefit) => (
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
                  Discuss this
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  const rows = [
    [
      "Customer research before creative opinions",
      "Every message is tied to buyer language, objections, and intent.",
    ],
    [
      "Strategy and implementation stay connected",
      "The same thinking behind the roadmap carries into the shipped experience.",
    ],
    [
      "Conversion quality over vanity polish",
      "Design choices serve comprehension, credibility, speed, and action.",
    ],
    [
      "AI used for leverage, not theatre",
      "Prompt systems make research, delivery, and operations more repeatable.",
    ],
  ];

  return (
    <section className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Why choose me"
          title="Built for founders who need thinking and execution in the same room."
          copy="You do not need another generic portfolio designer. You need a growth partner who understands why people hesitate and how to move them ethically."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {rows.map(([title, copy]) => (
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
  return (
    <section id="case-studies" className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Case studies"
          title="Proof that better customer understanding compounds."
          copy="Representative engagements showing the kind of business problems this site is built to attract."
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
                    Problem:
                  </strong>{" "}
                  {study.problem}
                </p>
                <p>
                  <strong className="text-slate-950 dark:text-white">
                    Strategy:
                  </strong>{" "}
                  {study.strategy}
                </p>
                <p>
                  <strong className="text-slate-950 dark:text-white">
                    Execution:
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
  return (
    <section className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="Clients remember the clarity as much as the output."
          copy="A premium process should leave teams more confident about what customers need, not just with a prettier page."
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
  return (
    <section id="process" className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Process"
          title="A calm operating system for finding leverage and shipping it."
          copy="The workflow keeps creative ideas anchored to evidence, measurable outcomes, and clean delivery."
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
                {index === 0 &&
                  "Define goals, constraints, audience, economics, and success signals."}
                {index === 1 &&
                  "Mine customer language, objections, jobs, triggers, and proof gaps."}
                {index === 2 &&
                  "Shape the offer, page structure, experiments, and execution roadmap."}
                {index === 3 &&
                  "Build the assets, flows, prompts, automations, or Next.js experience."}
                {index === 4 &&
                  "Measure friction, improve clarity, and compound what converts."}
                {index === 5 &&
                  "Turn the winning system into a repeatable growth engine."}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BenefitsSection() {
  return (
    <section className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Benefits"
          title="You leave with more than deliverables. You leave with better decisions."
          copy="The transformation is confidence: knowing what to say, what to build, what to measure, and what to stop doing."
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
  return (
    <section id="portfolio" className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected systems, pages, and growth assets."
          copy="Filter by the kind of leverage you need: growth strategy, AI workflows, technical execution, or customer research."
        />
        <PortfolioFilter />
      </div>
    </section>
  );
}

export function AboutSkillsSection() {
  return (
    <section className="py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <Badge>About</Badge>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            A strategist who can ship, and a developer who cares why people buy.
          </h2>
          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
            My mission is to help ambitious digital businesses replace guesswork
            with customer-backed clarity. I value useful research, elegant
            systems, honest proof, accessible interfaces, and execution that
            respects the visitor&apos;s attention.
          </p>
          <div className="mt-6 grid gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            {[
              "Based in Kathmandu, working with founders, operators, and growth teams across digital products, services, and SaaS.",
              "Combines marketing strategy, customer psychology, conversion copy, AI workflows, and full-stack delivery in one focused process.",
              "Best fit for teams with a real offer that need sharper positioning, a stronger website, or a cleaner path from traffic to qualified leads.",
            ].map((detail) => (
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
            Skills and tools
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
  return (
    <section className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="section-shell">
        <SectionHeading
          eyebrow="FAQ"
          title="Answers that reduce friction before the call."
          copy="The best discovery calls start with shared context and fewer unknowns."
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
  return (
    <section className="py-24">
      <div className="section-shell grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Card className="p-7">
          <Clock className="mb-5 h-6 w-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
            Get one useful growth note a week.
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            Short field notes on customer research, conversion psychology, AI
            workflows, and premium web execution.
          </p>
          <NewsletterForm />
        </Card>
        <div className="rounded-lg bg-blue-600 p-8 text-white shadow-2xl shadow-blue-600/25">
          <Badge className="border-white/25 bg-white/10 text-white">
            Final CTA
          </Badge>
          <h2 className="mt-5 text-balance text-4xl font-bold tracking-tight">
            If your offer is strong but the market still feels unconvinced, fix
            the belief path.
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-blue-50">
            Bring the page, funnel, ads, or AI workflow that should be working
            harder. I will help you find the friction and turn it into a focused
            plan.
          </p>
          <Button asChild variant="secondary" size="lg" className="mt-7">
            <Link href="#contact">
              Start with a diagnosis
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-slate-950 py-24 text-white">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Badge className="border-blue-300/40 bg-blue-400/10 text-blue-100">
            Contact
          </Badge>
          <h2 className="mt-5 text-4xl font-bold tracking-tight">
            Tell me where growth feels stuck.
          </h2>
          <p className="mt-5 leading-8 text-slate-300">
            Share the situation, the page or funnel, and what a valuable outcome
            would look like. You will get a focused next step, not a bloated
            proposal.
          </p>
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
