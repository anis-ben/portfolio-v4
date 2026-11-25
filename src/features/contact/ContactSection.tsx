"use client";

import { useRef, useState, type FormEvent } from "react";
import dynamic from "next/dynamic";
import { Check, Copy, Send } from "lucide-react";
import { ArrowIndicator } from "@/components/atoms/ArrowIndicator";
import { PillButton } from "@/components/atoms/PillButton";
import { portfolioProfile } from "@/data/portfolio.data";
import {
  ContactInquirySchema,
  PROJECT_SCOPE_OPTIONS,
  type ContactInquiryInput,
} from "@/data/schemas";
import { cn } from "@/lib/cn";
import { useAnchorScroll } from "@/lib/use-anchor-scroll";

const ContactAccentCanvas = dynamic(
  () => import("@/features/contact/ContactAccentCanvas"),
  { ssr: false }
);

type FieldErrors = Partial<Record<keyof ContactInquiryInput, string>>;

const GEOMETRIC_WORDMARK_PALETTE = [
  "#7C3AED",
  "#38BDF8",
  "#F59E0B",
  "#EC4899",
  "#34D399",
  "#8B5CF6",
  "#38BDF8",
  "#F59E0B",
  "#C084FC",
] as const;

/**
 * Rising Light-Mode Contact Sheet (LET'S GET IN TOUCH + underline Zod form + copy-to-clipboard)
 * transitioning into the dark Signature Graphic Footer with oversized geometric MOHAMED VANCE mark.
 */
export function ContactSection() {
  const scrollToAnchor = useAnchorScroll();
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectScope, setProjectScope] =
    useState<(typeof PROJECT_SCOPE_OPTIONS)[number]>("3D & WebGL Flagship");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioProfile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = ContactInquirySchema.safeParse({
      name,
      email,
      projectScope,
      message,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInquiryInput | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      setSubmittedName(null);

      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else if (nextErrors.email) {
        emailInputRef.current?.focus();
      } else if (nextErrors.message) {
        messageInputRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setSubmittedName(parsed.data.name);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div id="contact" className="relative z-30">
      {/* Rising Light Contact Sheet */}
      <section
        aria-labelledby="contact-heading"
        className="sheet-light relative pb-24 pt-20 md:pb-32 md:pt-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 md:px-14">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Heading, Copyable Email, 3D Crystal */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dark-muted">
                  06 — START A CONVERSATION
                </span>
                <h2
                  id="contact-heading"
                  className="mt-4 font-display text-[clamp(2.15rem,5.8vw,5.25rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em] text-ink-dark"
                >
                  LET&apos;S GET IN TOUCH
                </h2>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Copy email address ${portfolioProfile.email}`}
                    className="group inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-ink-dark/20 bg-white px-5 py-2.5 font-mono text-xs font-medium tracking-[0.04em] text-ink-dark transition-colors duration-300 hover:border-ink-dark hover:bg-ink-dark hover:text-white"
                  >
                    <span>{portfolioProfile.email}</span>
                    {copiedEmail ? (
                      <Check size={14} className="text-emerald-500" aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                  </button>

                  <span
                    role="status"
                    aria-live="polite"
                    className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-primary"
                  >
                    {copiedEmail ? "Copied to clipboard" : ""}
                  </span>
                </div>
              </div>

              <div className="mt-10 flex items-end justify-between border-t border-ink-dark/12 pt-8">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dark-muted">
                    {portfolioProfile.location}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink-dark">
                    {portfolioProfile.availability}
                  </p>
                </div>
                <ContactAccentCanvas />
              </div>
            </div>

            {/* Right Column: Minimal Underline Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-8 rounded-[1.75rem] border border-ink-dark/10 bg-white/80 p-6 sm:p-9 md:p-10"
              >
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dark-muted"
                    >
                      Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Reid"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className={cn(
                        "mt-2 w-full rounded-sm border-b bg-transparent pb-3 text-base text-ink-dark placeholder:text-ink-dark-muted/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary",
                        errors.name
                          ? "border-rose-600 focus:border-rose-600"
                          : "border-ink-dark/25 focus:border-accent-primary"
                      )}
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        className="mt-2 font-mono text-[11px] text-rose-700"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dark-muted"
                    >
                      Email
                    </label>
                    <input
                      ref={emailInputRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      spellCheck={false}
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className={cn(
                        "mt-2 w-full rounded-sm border-b bg-transparent pb-3 text-base text-ink-dark placeholder:text-ink-dark-muted/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary",
                        errors.email
                          ? "border-rose-600 focus:border-rose-600"
                          : "border-ink-dark/25 focus:border-accent-primary"
                      )}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        className="mt-2 font-mono text-[11px] text-rose-700"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dark-muted"
                  >
                    Project Scope
                  </label>
                  <select
                    id="contact-scope"
                    name="projectScope"
                    value={projectScope}
                    onChange={(e) =>
                      setProjectScope(
                        e.target.value as (typeof PROJECT_SCOPE_OPTIONS)[number]
                      )
                    }
                    className="mt-2 w-full rounded-sm border-b border-ink-dark/25 bg-white px-1 pb-3 pt-1 text-base text-ink-dark focus:border-accent-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
                  >
                    {PROJECT_SCOPE_OPTIONS.map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="bg-white text-ink-dark"
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dark-muted"
                  >
                    Message
                  </label>
                  <textarea
                    ref={messageInputRef}
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your launch window, goals, and product…"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={cn(
                      "mt-2 w-full resize-none rounded-sm border-b bg-transparent pb-3 text-base text-ink-dark placeholder:text-ink-dark-muted/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary",
                      errors.message
                        ? "border-rose-600 focus:border-rose-600"
                        : "border-ink-dark/25 focus:border-accent-primary"
                    )}
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      className="mt-2 font-mono text-[11px] text-rose-700"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <PillButton type="submit" variant="outline-light">
                    <Send size={14} aria-hidden="true" />
                    SEND MESSAGE
                  </PillButton>

                  <div
                    role="status"
                    aria-live="polite"
                    className="text-sm font-medium text-emerald-700"
                  >
                    {submittedName
                      ? `Thanks, ${submittedName} — your brief was received. Expect a reply within 24 hours.`
                      : ""}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Signature Graphic Footer */}
      <footer className="sheet-dark relative -mt-8 overflow-hidden pt-16 md:-mt-10 md:pt-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-14">
          <div className="grid gap-10 border-b border-white/12 pb-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p
                translate="no"
                className="font-display text-xl font-extrabold uppercase tracking-tight text-white"
              >
                {portfolioProfile.ownerName}
              </p>
              <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-ink-muted">
                {portfolioProfile.footerSubline}
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  SOCIAL
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {portfolioProfile.socialLinks.map((social) => (
                    <li key={social.platform}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-11 items-center justify-between border-b border-white/12 py-2 text-sm text-ink-light transition-colors hover:border-white/40 hover:text-white"
                      >
                        <span>{social.platform}</span>
                        <ArrowIndicator size={15} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  QUICK LINKS
                </h3>
                <ul className="mt-4 space-y-2">
                  {portfolioProfile.navLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          if (scrollToAnchor(link.href, -64)) {
                            e.preventDefault();
                          }
                        }}
                        className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.14em] text-ink-light/85 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 py-6 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            <p>{portfolioProfile.copyright}</p>
            <p>ALL RIGHTS RESERVED</p>
          </div>
        </div>

        {/* Edge-to-Edge Geometric Modular Wordmark (MOHAMED VANCE) */}
        <div
          aria-hidden="true"
          translate="no"
          className="mt-4 flex w-full select-none items-end justify-between gap-1 px-2 pb-2 sm:gap-2 sm:px-4"
        >
          {"MOHAMED".split("").map((letter, idx) => {
            const bg =
              GEOMETRIC_WORDMARK_PALETTE[
                idx % GEOMETRIC_WORDMARK_PALETTE.length
              ];
            const isRound = idx % 3 === 1;
            const isTall = idx % 2 === 0;

            return (
              <div
                key={`first-${letter}-${idx}`}
                className={cn(
                  "flex flex-1 items-center justify-center overflow-hidden font-display text-[clamp(0.75rem,3.9vw,4.6rem)] font-extrabold leading-none text-obsidian transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5",
                  isRound ? "rounded-full" : "rounded-lg sm:rounded-3xl",
                  isTall ? "aspect-[1/1.08]" : "aspect-square"
                )}
                style={{ backgroundColor: bg }}
              >
                {letter}
              </div>
            );
          })}

          <div className="w-1.5 shrink-0 sm:w-4 md:w-7" />

          {"VANCE".split("").map((letter, idx) => {
            const paletteIdx = idx + 7;
            const bg =
              GEOMETRIC_WORDMARK_PALETTE[
                paletteIdx % GEOMETRIC_WORDMARK_PALETTE.length
              ];
            const isRound = paletteIdx % 3 === 1;
            const isTall = paletteIdx % 2 === 0;

            return (
              <div
                key={`last-${letter}-${idx}`}
                className={cn(
                  "flex flex-1 items-center justify-center overflow-hidden font-display text-[clamp(0.75rem,3.9vw,4.6rem)] font-extrabold leading-none text-obsidian transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5",
                  isRound ? "rounded-full" : "rounded-lg sm:rounded-3xl",
                  isTall ? "aspect-[1/1.08]" : "aspect-square"
                )}
                style={{ backgroundColor: bg }}
              >
                {letter}
              </div>
            );
          })}
        </div>
      </footer>
    </div>
  );
}
