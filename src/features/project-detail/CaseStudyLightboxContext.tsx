"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { VisualSlot } from "@/data/schemas";
import { cn } from "@/lib/cn";

interface LightboxContextValue {
  openIndex: (index: number, opener?: HTMLElement | null) => void;
}

const CaseStudyLightboxContext = createContext<LightboxContextValue | null>(
  null
);

export function useCaseStudyLightbox(): LightboxContextValue | null {
  return useContext(CaseStudyLightboxContext);
}

interface CaseStudyLightboxProviderProps {
  projectTitle: string;
  slots: readonly [VisualSlot, VisualSlot, VisualSlot];
  children: ReactNode;
}

/**
 * Interactive leaf provider wrapping the case study gallery and hero preview launcher.
 * Uses native HTML <dialog>.showModal() for automatic background inertness, Esc closing,
 * focus containment, and keyboard arrow cycling.
 */
export function CaseStudyLightboxProvider({
  projectTitle,
  slots,
  children,
}: CaseStudyLightboxProviderProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const openIndex = useCallback((index: number, opener?: HTMLElement | null) => {
    openerRef.current = opener ?? (document.activeElement as HTMLElement | null);
    const normalized = ((index % slots.length) + slots.length) % slots.length;
    setActiveIndex(normalized);
  }, [slots.length]);

  const showPrev = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? 0 : (current - 1 + slots.length) % slots.length
    );
  }, [slots.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? 0 : (current + 1) % slots.length
    );
  }, [slots.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
    } else if (dialog.open) {
      dialog.close();
      openerRef.current?.focus();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, showPrev, showNext]);

  const currentSlot = activeIndex !== null ? slots[activeIndex] : null;

  return (
    <CaseStudyLightboxContext.Provider value={{ openIndex }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-modal="true"
        aria-label={
          currentSlot
            ? `${projectTitle} — ${currentSlot.title}`
            : `${projectTitle} visual gallery lightbox`
        }
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            close();
          }
        }}
        className="fixed inset-0 z-50 m-0 h-dvh max-h-dvh w-screen max-w-none overscroll-contain border-0 bg-obsidian/92 p-4 text-ink-light backdrop:bg-obsidian/92 backdrop-blur-md open:flex open:flex-col open:justify-between md:p-8"
      >
        {currentSlot && activeIndex !== null ? (
          <>
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-glow">
                  {projectTitle} · FRAME 0{activeIndex + 1} / 0{slots.length}
                </p>
                <p className="mt-1 truncate font-display text-lg font-bold tracking-tight text-white md:text-2xl">
                  {currentSlot.title}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label="Close fullscreen gallery"
                className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-surface-dark text-white transition-colors hover:border-white hover:bg-white hover:text-obsidian"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="relative mx-auto my-4 flex w-full max-w-[1280px] flex-1 items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/15 bg-surface-dark">
              <Image
                src={currentSlot.imageSrc}
                alt={currentSlot.alt}
                fill
                sizes="95vw"
                quality={85}
                className="object-contain p-2 md:p-4"
              />
            </div>

            <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4">
              <p className="max-w-[60ch] text-sm text-ink-muted md:text-base">
                {currentSlot.caption}
              </p>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous showcase frame"
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-surface-dark px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:border-accent-glow hover:text-accent-glow"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  PREV
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next showcase frame"
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-surface-dark px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:border-accent-glow hover:text-accent-glow"
                >
                  NEXT
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </CaseStudyLightboxContext.Provider>
  );
}

interface LaunchShowcaseButtonProps {
  label: string;
  slotIndex?: number;
  className?: string;
}

/**
 * Leaf client button opening the interactive fullscreen showcase modal.
 */
export function LaunchShowcaseButton({
  label,
  slotIndex = 2,
  className,
}: LaunchShowcaseButtonProps) {
  const lightbox = useCaseStudyLightbox();

  return (
    <button
      type="button"
      onClick={(event) => lightbox?.openIndex(slotIndex, event.currentTarget)}
      className={cn(
        "group inline-flex min-h-11 cursor-pointer select-none items-center justify-center gap-2.5 rounded-full border border-accent-glow/75 bg-gradient-to-b from-[#8B5CF6] via-[#7C3AED] to-[#4C1D95] px-6 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white transition-[transform,filter] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-[0.98]",
        className
      )}
    >
      <Expand size={14} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
