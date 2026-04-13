import Link from "next/link";
import type { BillingPeriod, PricingTier } from "@/data/pricing";
import { cn } from "@/lib/cn";

export interface PricingCardProps {
  tier: PricingTier;
  billingPeriod: BillingPeriod;
  isFeatured?: boolean;
}

export function PricingCard({
  tier,
  billingPeriod,
  isFeatured = false,
}: PricingCardProps) {
  const currentPrice = tier.price[billingPeriod];

  return (
    <article
      className={cn(
        "relative h-full overflow-hidden rounded-[2rem] border p-6 sm:p-7",
        isFeatured
          ? "border-[rgba(75,225,255,0.45)] bg-[linear-gradient(180deg,rgba(12,19,28,0.98),rgba(8,13,20,0.96))] shadow-[0_40px_120px_-50px_rgba(75,225,255,0.6)]"
          : "border-[var(--border-soft)] bg-[linear-gradient(180deg,rgba(8,13,20,0.94),rgba(6,9,14,0.92))] shadow-[0_24px_90px_-60px_rgba(0,0,0,0.9)]",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-40 blur-3xl",
          isFeatured
            ? "bg-[radial-gradient(circle_at_top,rgba(75,225,255,0.25),transparent_62%)]"
            : "bg-[radial-gradient(circle_at_top,rgba(199,255,77,0.08),transparent_58%)]",
        )}
      />

      <div className="relative flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[var(--border-strong)] bg-[rgba(255,255,255,0.03)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-lime)]">
            {tier.eyebrow}
          </span>
          {tier.badge ? (
            <span className="rounded-full border border-[rgba(75,225,255,0.28)] bg-[rgba(75,225,255,0.08)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-cyan)]">
              {tier.badge}
            </span>
          ) : null}
        </div>

        <div className="mt-6 space-y-3">
          <h3 className="font-display text-3xl tracking-[-0.05em] text-[var(--text-strong)]">
            {tier.name}
          </h3>
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-subtle)]">
            {tier.tagline}
          </p>
          <p className="max-w-md text-sm leading-6 text-[var(--text-muted)]">
            {tier.description}
          </p>
        </div>

        <div className="mt-8 grid gap-3 rounded-[1.5rem] border border-[var(--border-strong)] bg-[rgba(255,255,255,0.03)] p-5">
          <div className="flex items-end gap-3">
            <span className="font-display text-5xl tracking-[-0.08em] text-[var(--text-strong)]">
              {currentPrice.amount}
            </span>
            <span className="pb-1 text-sm text-[var(--text-muted)]">
              {currentPrice.cadence}
            </span>
          </div>
          <p className="text-sm leading-6 text-[var(--text-muted)]">{currentPrice.caption}</p>
          <p className="text-sm font-medium text-[var(--accent-cyan)]">
            {currentPrice.savingsLabel}
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {tier.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[1.25rem] border border-[var(--border-soft)] bg-[rgba(255,255,255,0.02)] px-4 py-3"
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--text-subtle)]">
                {metric.label}
              </p>
              <p className="mt-2 font-display text-xl text-[var(--text-strong)]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <ul className="mt-6 grid gap-3 text-sm leading-6 text-[var(--text-muted)]">
          {tier.featureList.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "mt-2 h-2.5 w-2.5 rounded-full",
                  isFeatured ? "bg-[var(--accent-cyan)]" : "bg-[var(--accent-lime)]",
                )}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 pt-2">
          <Link
            href="#final-cta"
            className={cn(
              "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-[0.02em] transition duration-200",
              isFeatured
                ? "bg-[linear-gradient(135deg,rgba(75,225,255,0.92),rgba(199,255,77,0.92))] text-slate-950 hover:brightness-105"
                : "border border-[var(--border-strong)] bg-[rgba(255,255,255,0.04)] text-[var(--text-strong)] hover:bg-[rgba(255,255,255,0.08)]",
            )}
          >
            {tier.ctaLabel}
          </Link>
          <p className="text-xs leading-5 text-[var(--text-subtle)]">{tier.footnote}</p>
        </div>
      </div>
    </article>
  );
}
