import { cn } from "@/lib/cn";

interface HairlineDividerProps {
  tone?: "dark" | "light";
  className?: string;
}

export function HairlineDivider({
  tone = "dark",
  className,
}: HairlineDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-px w-full",
        tone === "dark" ? "bg-white/15" : "bg-ink-dark/15",
        className
      )}
    />
  );
}
