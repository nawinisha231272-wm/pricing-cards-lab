import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl space-y-4", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--accent-cyan)]">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl tracking-[-0.06em] text-[var(--text-strong)] sm:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-7 text-[var(--text-muted)] sm:text-lg">
        {description}
      </p>
    </div>
  );
}
