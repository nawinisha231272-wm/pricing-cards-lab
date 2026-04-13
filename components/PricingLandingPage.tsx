"use client";

import Link from "next/link";
import { useState } from "react";
import { BillingToggle } from "@/components/BillingToggle";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PricingCard } from "@/components/PricingCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  comparisonRows,
  faqItems,
  featuredTierKey,
  heroStats,
  pricingTiers,
  valueProps,
  workflowSteps,
  type BillingPeriod,
} from "@/data/pricing";
import { cn } from "@/lib/cn";

export function PricingLandingPage() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("annual");

  return (
    <div className="relative overflow-x-clip">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10rem] top-[-8rem] h-[26rem] w-[26rem] rounded-full bg-[rgba(75,225,255,0.18)] blur-[140px]" />
        <div className="absolute right-[-8rem] top-[18rem] h-[24rem] w-[24rem] rounded-full bg-[rgba(199,255,77,0.1)] blur-[140px]" />
        <div className="absolute bottom-[-8rem] left-1/3 h-[22rem] w-[22rem] rounded-full bg-[rgba(101,66,255,0.12)] blur-[140px]" />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-[88rem] flex-col gap-24 px-5 pb-16 pt-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="#top"
            className="inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[rgba(8,13,20,0.78)] px-4 py-2 text-sm font-semibold tracking-[0.12em] text-[var(--text-strong)] backdrop-blur"
          >
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-cyan)]" />
            Pricing Cards Lab
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-[var(--text-muted)] md:flex">
            <Link href="#pricing" className="transition duration-200 hover:text-[var(--text-strong)]">
              Pricing
            </Link>
            <Link
              href="#comparison"
              className="transition duration-200 hover:text-[var(--text-strong)]"
            >
              Matrix
            </Link>
            <Link href="#faq" className="transition duration-200 hover:text-[var(--text-strong)]">
              FAQ
            </Link>
          </nav>

          <Link
            href="#pricing"
            className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[rgba(255,255,255,0.04)] px-4 py-2 text-sm font-semibold text-[var(--text-strong)] transition duration-200 hover:bg-[rgba(255,255,255,0.08)]"
          >
            Review plans
          </Link>
        </header>

        <section
          id="top"
          className="grid gap-10 pt-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center"
        >
          <Reveal className="space-y-8">
            <div className="space-y-5">
              <span className="inline-flex rounded-full border border-[var(--border-strong)] bg-[rgba(255,255,255,0.03)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-lime)]">
                Front-end pricing research
              </span>
              <h1 className="max-w-4xl font-display text-5xl tracking-[-0.08em] text-[var(--text-strong)] sm:text-6xl lg:text-7xl">
                Dark pricing cards for a fictional fintech control room.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[var(--text-muted)]">
                This side project studies how pricing cards behave when they need to feel
                premium, data-heavy, and credible inside a darker experimental product story.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="#pricing"
                className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(75,225,255,0.92),rgba(199,255,77,0.92))] px-6 py-3 text-sm font-semibold text-slate-950 transition duration-200 hover:brightness-105"
              >
                Inspect pricing cards
              </Link>
              <Link
                href="#comparison"
                className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[rgba(255,255,255,0.04)] px-6 py-3 text-sm font-semibold text-[var(--text-strong)] transition duration-200 hover:bg-[rgba(255,255,255,0.08)]"
              >
                See comparison matrix
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat, index) => (
                <Reveal
                  key={stat.label}
                  delay={0.08 + index * 0.06}
                  className="rounded-[1.6rem] border border-[var(--border-soft)] bg-[rgba(9,14,22,0.9)] px-5 py-4 shadow-[0_24px_80px_-60px_rgba(0,0,0,0.9)]"
                >
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
                    {stat.label}
                  </p>
                  <p className="mt-3 font-display text-3xl tracking-[-0.05em] text-[var(--text-strong)]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{stat.note}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative rounded-[2.25rem] border border-[var(--border-strong)] bg-[linear-gradient(180deg,rgba(12,19,28,0.98),rgba(6,9,14,0.94))] p-6 shadow-[0_40px_120px_-55px_rgba(0,0,0,1)] sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-32 bg-[radial-gradient(circle_at_top,rgba(75,225,255,0.2),transparent_66%)] blur-3xl"
              />
              <div className="relative flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--accent-cyan)]">
                    Desk snapshot
                  </p>
                  <h2 className="mt-3 font-display text-3xl tracking-[-0.06em] text-[var(--text-strong)]">
                    A pricing page that feels like live market software.
                  </h2>
                </div>
                <span className="rounded-full border border-[var(--border-strong)] bg-[rgba(255,255,255,0.03)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-subtle)]">
                  Mock data only
                </span>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "Catalyst board",
                    value: "12 live triggers",
                    strength: "w-[84%]",
                  },
                  {
                    label: "Risk posture",
                    value: "Net exposure 0.42",
                    strength: "w-[68%]",
                  },
                  {
                    label: "Briefing readiness",
                    value: "Open + close packets queued",
                    strength: "w-[88%]",
                  },
                  {
                    label: "Replay pressure",
                    value: "31 scenarios tagged",
                    strength: "w-[74%]",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[rgba(255,255,255,0.03)] p-4"
                  >
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
                      {item.label}
                    </p>
                    <p className="mt-3 text-sm text-[var(--text-strong)]">{item.value}</p>
                    <div className="mt-4 h-2 rounded-full bg-[rgba(255,255,255,0.06)]">
                      <div
                        className={cn(
                          "h-2 rounded-full bg-[linear-gradient(90deg,rgba(75,225,255,0.95),rgba(199,255,77,0.95))]",
                          item.strength,
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section id="pricing" className="space-y-10">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Pricing architecture"
                title="Three tiers, one featured card, and a toggle designed for quick comparison."
                description="The pricing block is the center of the experiment: visual hierarchy, dense supporting data, and billing cadence all need to stay readable at the same time."
              />
              <div className="space-y-3">
                <BillingToggle value={billingPeriod} onChange={setBillingPeriod} />
                <p className="max-w-sm text-sm leading-6 text-[var(--text-muted)]">
                  Switching to annual keeps the card layout stable while testing savings copy
                  and price prominence.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 xl:grid-cols-3">
            {pricingTiers.map((tier, index) => (
              <Reveal key={tier.key} delay={index * 0.08}>
                <PricingCard
                  tier={tier}
                  billingPeriod={billingPeriod}
                  isFeatured={tier.key === featuredTierKey}
                />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="comparison" className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Comparison matrix"
              title="The summary layer stays compact so the cards do the persuasive work."
              description="A concise matrix gives enough structure for serious comparison without turning the page into a giant procurement spreadsheet."
            />
          </Reveal>

          <Reveal delay={0.06}>
            <div className="overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[linear-gradient(180deg,rgba(10,15,23,0.96),rgba(6,9,14,0.92))] shadow-[0_32px_90px_-55px_rgba(0,0,0,1)]">
              <div className="overflow-x-auto">
                <table className="min-w-[44rem] w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--border-soft)]">
                      <th className="px-5 py-5 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--text-subtle)] sm:px-6">
                        Capability
                      </th>
                      {pricingTiers.map((tier) => (
                        <th
                          key={tier.key}
                          className="px-5 py-5 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--text-subtle)] sm:px-6"
                        >
                          {tier.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row) => (
                      <tr key={row.label} className="border-b border-[var(--border-soft)] last:border-none">
                        <td className="px-5 py-5 align-top sm:px-6">
                          <div className="space-y-2">
                            <p className="font-display text-xl tracking-[-0.04em] text-[var(--text-strong)]">
                              {row.label}
                            </p>
                            <p className="max-w-sm text-sm leading-6 text-[var(--text-muted)]">
                              {row.description}
                            </p>
                          </div>
                        </td>
                        {pricingTiers.map((tier) => (
                          <td key={tier.key} className="px-5 py-5 align-top sm:px-6">
                            <span className="inline-flex rounded-full border border-[var(--border-strong)] bg-[rgba(255,255,255,0.03)] px-3 py-1.5 text-sm font-medium text-[var(--text-strong)]">
                              {row.values[tier.key]}
                            </span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Research notes"
              title="The surrounding sections make the pricing cards feel intentional instead of isolated."
              description="This page stays small, but it still gives the cards a believable world: supporting value props, operating rhythm, and a clear final CTA."
            />
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {valueProps.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="h-full rounded-[1.75rem] border border-[var(--border-soft)] bg-[rgba(9,14,22,0.9)] p-6 shadow-[0_24px_70px_-55px_rgba(0,0,0,0.95)]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--accent-lime)]">
                    Perspective {index + 1}
                  </p>
                  <h3 className="mt-4 font-display text-2xl tracking-[-0.05em] text-[var(--text-strong)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {workflowSteps.map((step, index) => (
              <Reveal key={step.title} delay={0.1 + index * 0.06}>
                <div className="rounded-[1.75rem] border border-[var(--border-soft)] bg-[linear-gradient(180deg,rgba(11,17,26,0.95),rgba(8,12,18,0.92))] p-6">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
                    Step 0{index + 1}
                  </p>
                  <h3 className="mt-4 font-display text-2xl tracking-[-0.05em] text-[var(--text-strong)]">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">{step.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="faq" className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="The answers focus on why this repo exists and how to extend it."
              description="This is still a small front-end side project, so the FAQ clarifies the research intent instead of inventing fake enterprise policy pages."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <FaqAccordion items={faqItems} />
          </Reveal>
        </section>

        <section id="final-cta">
          <Reveal>
            <div className="rounded-[2.5rem] border border-[rgba(75,225,255,0.26)] bg-[linear-gradient(135deg,rgba(10,16,24,0.96),rgba(7,10,16,0.94))] px-6 py-8 shadow-[0_40px_120px_-60px_rgba(75,225,255,0.35)] sm:px-8 sm:py-10">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-cyan)]">
                    Final CTA
                  </p>
                  <h2 className="font-display text-4xl tracking-[-0.07em] text-[var(--text-strong)] sm:text-5xl">
                    Use the page as a pricing-card test bench, then swap in your own product story.
                  </h2>
                  <p className="text-base leading-7 text-[var(--text-muted)]">
                    The app stays intentionally local and lightweight, so the next iteration can
                    focus on layout, copy, and motion rather than integration work.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="#pricing"
                    className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(75,225,255,0.92),rgba(199,255,77,0.92))] px-6 py-3 text-sm font-semibold text-slate-950 transition duration-200 hover:brightness-105"
                  >
                    Revisit pricing
                  </Link>
                  <Link
                    href="#top"
                    className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[rgba(255,255,255,0.04)] px-6 py-3 text-sm font-semibold text-[var(--text-strong)] transition duration-200 hover:bg-[rgba(255,255,255,0.08)]"
                  >
                    Back to top
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <footer className="flex flex-col gap-3 border-t border-[var(--border-soft)] py-6 text-sm text-[var(--text-subtle)] sm:flex-row sm:items-center sm:justify-between">
          <p>Pricing Cards Lab is a front-end research repo built with Next.js, React, and TypeScript.</p>
          <p>All content is fictional and meant for design exploration only.</p>
        </footer>
      </main>
    </div>
  );
}
