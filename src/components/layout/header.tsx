"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { brand, navItems } from "@/constants/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const navLabels = [
    t.nav.services,
    t.nav.results,
    t.nav.process,
    t.nav.work,
    t.nav.resume,
    t.nav.contact,
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/75">
      <div className="section-shell flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 font-semibold"
          aria-label={`${brand.name} home`}
        >
          <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-white shadow-lg shadow-blue-600/15 ring-1 ring-slate-200 dark:ring-white/15">
            <Image
              src="/digitaldhiraj-logo.png"
              alt=""
              width={44}
              height={44}
              priority
              className="h-full w-full object-cover"
            />
          </span>
          <span className="text-sm font-semibold tracking-[0.14em] text-slate-950 dark:text-white sm:text-base">
            DIGITAL DHIRAJ
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary navigation"
        >
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {navLabels[index]}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <div
            className="flex rounded-full border border-slate-200 bg-white p-1 text-xs font-bold dark:border-white/10 dark:bg-white/5"
            aria-label="Language selector"
          >
            {(["en", "ne"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLanguage(item)}
                className={cn(
                  "rounded-full px-2.5 py-1 transition",
                  language === item
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:text-blue-700 dark:text-slate-300",
                )}
              >
                {item === "en" ? t.language.english : t.language.nepali}
              </button>
            ))}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t.nav.theme}
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition dark:rotate-0 dark:scale-100" />
          </Button>
          <Button asChild>
            <Link href="/#contact">{t.nav.book}</Link>
          </Button>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-800 md:hidden dark:border-white/10 dark:text-white"
          aria-label={t.nav.menu}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "section-shell grid overflow-hidden transition-all md:hidden",
          open ? "max-h-96 pb-4" : "max-h-0",
        )}
      >
        <nav className="grid gap-2 py-2" aria-label="Mobile navigation">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
              onClick={() => setOpen(false)}
            >
              {navLabels[index]}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-2">
            {(["en", "ne"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLanguage(item)}
                className={cn(
                  "rounded-lg border px-3 py-2 text-sm font-bold",
                  language === item
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200",
                )}
              >
                {item === "en" ? "English" : "नेपाली"}
              </button>
            ))}
          </div>
          <Button asChild className="mt-2">
            <Link href="/#contact" onClick={() => setOpen(false)}>
              {t.nav.book}
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
