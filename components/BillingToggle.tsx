"use client";

import type { BillingPeriod } from "@/data/pricing";
import { cn } from "@/lib/cn";

export interface BillingToggleProps {
  value: BillingPeriod;
  onChange: (value: BillingPeriod) => void;
}

const billingOptions: BillingPeriod[] = ["monthly", "annual"];

export function BillingToggle({ value, onChange }: BillingToggleProps) {
  return (
    <div
      className="inline-flex rounded-full border border-[var(--border-strong)] bg-[rgba(8,13,20,0.92)] p-1 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.85)]"
      role="group"
      aria-label="Billing period"
    >
      {billingOptions.map((option) => {
        const active = option === value;

        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold capitalize tracking-[0.02em] transition duration-200",
              active
                ? "bg-[linear-gradient(135deg,rgba(75,225,255,0.18),rgba(199,255,77,0.18))] text-[var(--text-strong)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-strong)]",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
