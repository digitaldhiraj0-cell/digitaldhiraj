"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { brand, contactLinks, navItems } from "@/constants/site";

export function Footer() {
  const { t } = useLanguage();
  const navLabels = [
    t.nav.services,
    t.nav.results,
    t.nav.process,
    t.nav.work,
    t.nav.resume,
    t.nav.contact,
  ];

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-12 dark:border-white/10 dark:bg-slate-950">
      <div className="section-shell grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="mb-4 flex items-center gap-3 font-semibold text-slate-950 dark:text-white">
            <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-slate-200 dark:ring-white/15">
              <Image
                src="/digitaldhiraj-logo.png"
                alt=""
                width={44}
                height={44}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="text-sm tracking-[0.14em]">DIGITAL DHIRAJ</span>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
            {t.footer.copy}
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold text-slate-950 dark:text-white">
            {t.footer.navigation}
          </h2>
          <div className="grid gap-3">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-200"
              >
                {navLabels[index]}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold text-slate-950 dark:text-white">
            {t.footer.connect}
          </h2>
          <div className="grid gap-3">
            {contactLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-200"
              >
                {item.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="section-shell mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:text-slate-400">
        <p>
          © {new Date().getFullYear()} {brand.name}. All rights reserved.
        </p>
        <p>{t.footer.built}</p>
      </div>
    </footer>
  );
}
