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
      className="inline-flex rounded-full border border-[var(--border-strong)] bg-bg-white border border-gray-200 shadow-md p-1 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.85)]"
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
                ? "bg- text-black hover:bg-[#C19A2B]"
                : "bg-gradient-to-r from-indigo-500 to-blue-500 text-white"
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
