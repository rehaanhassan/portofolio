"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { navLinks, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "pointer-events-auto mx-auto flex w-[min(1440px,calc(100%-1.5rem))] items-center justify-between gap-4 px-1 pt-4 transition-all duration-500 md:w-[min(1440px,calc(100%-3rem))] md:pt-5",
          scrolled && "pt-3 md:pt-3",
        )}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "flex w-full items-center justify-between gap-3 rounded-[1.75rem] border px-4 py-2.5 backdrop-blur-xl transition-all duration-500 md:rounded-full md:px-5 md:py-2",
            scrolled
              ? "border-white/70 bg-white/92 shadow-[0_18px_50px_rgba(8,15,36,0.16)]"
              : "border-white/20 bg-white/12 shadow-[0_10px_40px_rgba(8,15,36,0.12)]",
          )}
        >
          <Link
            href="/"
            className={cn(
              "font-display focus-ring rounded-full px-1.5 py-1 text-[1.35rem] font-extrabold tracking-[-0.05em] md:text-[1.5rem]",
              scrolled ? "text-navy" : "text-white",
            )}
            onClick={() => setOpen(false)}
          >
            {siteConfig.name}
            <span className="text-primary">.</span>
          </Link>

          <ul className="hidden items-center gap-0.5 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "focus-ring rounded-full px-3.5 py-2 text-[0.82rem] font-semibold tracking-[0.02em] transition-colors",
                    scrolled
                      ? "text-navy/70 hover:text-navy"
                      : "text-white/78 hover:text-white",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Link
              href="/#contact"
              className={cn(
                "focus-ring inline-flex items-center rounded-full px-4 py-2 text-[0.82rem] font-semibold transition-colors",
                scrolled
                  ? "bg-navy text-white hover:bg-[#152a63]"
                  : "bg-white text-navy hover:bg-soft",
              )}
            >
              Enquire
            </Link>
          </div>

          <button
            type="button"
            className={cn(
              "focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full md:hidden",
              scrolled ? "text-navy" : "text-white",
            )}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            className="pointer-events-auto fixed inset-0 z-40 bg-navy/50 md:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="absolute inset-x-3 top-[4.5rem] overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-2xl"
              initial={reduceMotion ? false : { opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              onClick={(event) => event.stopPropagation()}
            >
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="focus-ring font-display block rounded-2xl px-3 py-3 text-2xl font-bold tracking-[-0.04em] text-navy"
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/#contact"
                className="focus-ring mt-5 inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Enquire
              </Link>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}