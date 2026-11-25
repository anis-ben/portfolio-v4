import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface ArrowIndicatorProps {
  direction?: "right" | "up-right";
  size?: number;
  framed?: boolean;
  className?: string;
}

export function ArrowIndicator({
  direction = "up-right",
  size = 16,
  framed = false,
  className,
}: ArrowIndicatorProps) {
  const Icon = direction === "right" ? ArrowRight : ArrowUpRight;

  if (framed) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-8 items-center justify-center rounded-full border border-current/25",
          "transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
          className
        )}
      >
        <Icon size={size} strokeWidth={1.75} />
      </span>
    );
  }

  return (
    <Icon
      aria-hidden="true"
      size={size}
      strokeWidth={1.75}
      className={cn(
        "transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
        direction === "right"
          ? "group-hover:translate-x-1"
          : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
        className
      )}
    />
  );
}
