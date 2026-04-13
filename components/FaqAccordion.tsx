import type { FaqItem } from "@/data/pricing";

export interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="grid gap-4">
      {items.map((item, index) => (
        <details
          key={item.question}
          className="group rounded-[1.5rem] border border-[var(--border-soft)] bg-[linear-gradient(180deg,rgba(9,14,22,0.94),rgba(6,9,14,0.9))] px-5 py-4 shadow-[0_24px_70px_-50px_rgba(0,0,0,0.95)]"
          open={index === 0}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
            <span className="font-display text-xl tracking-[-0.04em] text-[var(--text-strong)]">
              {item.question}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent-cyan)] transition duration-200 group-open:rotate-45">
              Plus
            </span>
          </summary>
          <p className="pt-4 text-sm leading-7 text-[var(--text-muted)]">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
