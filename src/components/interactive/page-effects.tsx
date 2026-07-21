"use client";

import { ArrowUp, Command, Mail } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <motion.div
      className="fixed left-0 top-0 z-[60] h-1 origin-left bg-blue-600"
      style={{ scaleX }}
    />
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return visible ? (
    <Button
      className="fixed bottom-6 right-6 z-50 shadow-xl"
      size="icon"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ArrowUp className="h-4 w-4" />
    </Button>
  ) : null;
}

export function StickyCta() {
  const { t } = useLanguage();

  return (
    <Link
      href="#contact"
      className="fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-950 shadow-2xl shadow-slate-900/10 backdrop-blur md:flex dark:border-white/10 dark:bg-slate-900/90 dark:text-white"
    >
      <Mail className="h-4 w-4 text-blue-600" />
      {t.pageEffects.sticky}
    </Link>
  );
}

export function CommandMenuHint() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        className="fixed bottom-20 right-6 z-40 hidden h-10 items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 text-xs font-semibold text-slate-600 shadow-xl backdrop-blur md:flex dark:border-white/10 dark:bg-slate-900/90 dark:text-slate-200"
        onClick={() => setOpen(true)}
        aria-label="Open command menu"
      >
        <Command className="h-4 w-4" />
        ⌘K
      </button>
      {open ? (
        <div
          className="fixed inset-0 z-[70] grid place-items-start bg-slate-950/40 px-4 pt-24 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <div
            className="mx-auto w-full max-w-lg rounded-lg border border-slate-200 bg-white p-3 shadow-2xl dark:border-white/10 dark:bg-slate-950"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="border-b border-slate-200 px-3 py-3 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
              {t.pageEffects.command}
            </div>
            {[
              [t.pageEffects.links[0], "#contact"],
              [t.pageEffects.links[1], "#services"],
              [t.pageEffects.links[2], "#case-studies"],
              [t.pageEffects.links[3], "#process"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-100 dark:hover:bg-white/10"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
