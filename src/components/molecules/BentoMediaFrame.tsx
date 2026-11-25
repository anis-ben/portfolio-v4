import Image from "next/image";
import type { VisualSlot } from "@/data/schemas";
import { cn } from "@/lib/cn";

interface BentoMediaFrameProps {
  slot: VisualSlot;
  aspectClassName?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Aspect-locked rounded media showcase container rendering optimized local WebP/AVIF imagery
 * with zero layout shift and GPU-only hover zoom.
 */
export function BentoMediaFrame({
  slot,
  aspectClassName = "aspect-[16/10]",
  sizes = "(max-width: 768px) 100vw, 45vw",
  priority = false,
  className,
}: BentoMediaFrameProps) {
  const [baseColor] = slot.palette;

  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-[1.125rem] border border-white/12 bg-surface-dark",
        aspectClassName,
        className
      )}
      style={{ backgroundColor: baseColor }}
    >
      <Image
        src={slot.imageSrc}
        alt={slot.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-center transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-85 transition-opacity duration-400 group-hover:opacity-95"
      />
      <figcaption className="relative z-10 flex h-full flex-col justify-end p-4 md:p-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/90">
          {slot.shaderPreset}
        </span>
        <p className="mt-1 font-display text-sm font-bold tracking-tight text-white md:text-base">
          {slot.title}
        </p>
      </figcaption>
    </figure>
  );
}
