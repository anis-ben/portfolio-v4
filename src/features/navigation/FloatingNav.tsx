"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { portfolioProfile } from "@/data/portfolio.data";
import { cn } from "@/lib/cn";
import { EASE_TUPLE } from "@/lib/motion-presets";
import { useAnchorScroll } from "@/lib/use-anchor-scroll";
import { useReducedMotionPreference } from "@/lib/use-reduced-motion";

/**
 * Fixed top navigation bar with scroll-reactive frosted obsidian glass backdrop,
 * Lenis anchor scrolling, and accessible mobile drawer.
 */
export function FloatingNav() {
  const scrollToAnchor = useAnchorScroll();
  const reduceMotion = useReducedMotionPreference();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (scrollToAnchor(href, -64)) {
      event.preventDefault();
      setMobileOpen(false);
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled
          ? "border-b border-white/10 bg-obsidian/75 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-14">
        <a
          href="#main-content"
          onClick={(e) => handleAnchorClick(e, "/#main-content")}
          className="group inline-flex min-h-11 items-center gap-2.5 font-display text-sm font-extrabold uppercase tracking-[0.06em] text-white md:text-base"
        >
          <span
            aria-hidden="true"
            className="inline-block size-2 rounded-full bg-accent-primary transition-transform duration-300 group-hover:scale-125"
          />
          <span translate="no">{portfolioProfile.ownerName}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {portfolioProfile.navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="relative inline-flex min-h-11 items-center font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-muted transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-surface-dark/80 text-white transition-colors hover:border-white/35 md:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0.05 : 0.28, ease: EASE_TUPLE }}
            className="border-b border-white/15 bg-obsidian/95 px-5 pb-6 pt-3 backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {portfolioProfile.navLinks.map((link, index) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="flex min-h-12 items-center justify-between border-b border-white/10 py-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-light"
                  >
                    <span>{link.label}</span>
                    <span className="text-ink-muted">0{index + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
