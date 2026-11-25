import Image from "next/image";
import type { TestimonialItem } from "@/data/schemas";
import { cn } from "@/lib/cn";

interface TestimonialCardProps {
  testimonial: TestimonialItem;
  className?: string;
}

export function TestimonialCard({
  testimonial,
  className,
}: TestimonialCardProps) {
  return (
    <article
      className={cn(
        "gradient-border-mask flex w-[330px] shrink-0 flex-col justify-between rounded-2xl bg-surface-dark p-6 md:w-[400px]",
        className
      )}
    >
      <p className="text-sm leading-relaxed text-ink-light/90 md:text-[15px]">
        “{testimonial.quote}”
      </p>

      <footer className="mt-6 flex items-center gap-3.5 border-t border-white/10 pt-4">
        <div className="relative size-10 shrink-0 overflow-hidden rounded-full border border-white/20 bg-obsidian">
          <Image
            src={testimonial.avatarSrc}
            alt={`${testimonial.author}, ${testimonial.role} at ${testimonial.company}`}
            fill
            loading="eager"
            sizes="40px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate font-mono text-xs font-medium uppercase tracking-[0.1em] text-white">
            {testimonial.author}
          </p>
          <p className="truncate font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </footer>
    </article>
  );
}
