"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICE_MODES, type ServiceMode } from "@/data/valor";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ServicesShowcase() {
  const [selectedId, setSelectedId] = useState<ServiceMode["id"]>("repair");
  const current =
    SERVICE_MODES.find((m) => m.id === selectedId) ?? SERVICE_MODES[0];

  return (
    <section
      id="services"
      className="well-band py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        {/* Split Header (Matching Coral's .q__head--split) */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="fig text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent-2)]">
              Transparent Scope
            </p>
            <h2 className="type-section mt-3 text-[var(--color-ink)]">
              What does Valor actually deliver?
            </h2>
            <p className="type-lead mt-4 max-w-[50ch]">
              Switch between our three core commitments to inspect the real
              deliverables, materials, and pricing honesty we bring to your roof.
            </p>
          </div>

          {/* Grooved Tactile Segmented Control (.tone) */}
          <div className="lg:col-start-9 lg:col-span-4 w-full max-w-[400px]">
            <div
              role="tablist"
              aria-label="Service commitment view"
              className="tone-track relative grid grid-cols-3 h-14"
            >
              {SERVICE_MODES.map((mode) => {
                const active = mode.id === selectedId;
                return (
                  <button
                    key={mode.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedId(mode.id)}
                    className={`relative z-10 flex items-center justify-center rounded-[8px] text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "text-[var(--color-ink)]"
                        : "text-[var(--color-muted)] hover:text-[var(--color-ink-2)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="tone-thumb"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="tone-thumb absolute inset-0 -z-10"
                      />
                    )}
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Overlapping .doc + .sheet.bill Showcase Figure */}
        <div
          aria-live="polite"
          className="mt-12 lg:mt-16 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-0"
        >
          {/* Primary White Editorial Document (.doc) — spans cols 1..8 */}
          <div className="lg:col-start-1 lg:col-end-9 lg:row-start-1 rounded-[10px] bg-[var(--color-paper)] p-6 sm:p-10 lg:pr-36 xl:pr-40 border border-[var(--color-rule)] shadow-[var(--shadow-lift)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EASE_EXPO }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-rule)] pb-4">
                  <span className="fig text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-accent-2)]">
                    {current.eyebrow}
                  </span>
                  <span className="fig text-xs text-[var(--color-muted)]">
                    {current.docId}
                  </span>
                </div>

                <h3 className="type-title mt-6 text-[var(--color-ink)]">
                  {current.headline}
                </h3>
                <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-2)]">
                  {current.summary}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {current.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[var(--color-ink)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-2)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-3.5 text-sm text-[var(--color-ink-2)]">
                  <span className="font-semibold text-[var(--color-ink)]">
                    Field Note:{" "}
                  </span>
                  {current.fieldNote}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Overlapping Cotton Sheet & Project Image (.sheet.bill) — overlaps across col 8..12 */}
          <div className="lg:col-start-8 lg:col-end-13 lg:row-start-1 lg:mt-14 relative z-10">
            <div className="cotton-card rounded-[4px] p-5 sm:p-7 border border-[oklch(32%_0.03_50_/_0.14)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EXPO }}
                >
                  {/* Project Photo Preview */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[3px] border border-[var(--color-rule)]">
                    <Image
                      src={current.imageSrc}
                      alt={current.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-5 flex items-center justify-between border-b border-[var(--color-rule)] pb-3">
                    <div>
                      <p className="fig text-[10px] uppercase tracking-[0.12em] text-[var(--color-muted)]">
                        {current.docId}
                      </p>
                      <h4 className="text-base font-semibold text-[var(--color-print)]">
                        {current.docTitle}
                      </h4>
                    </div>
                    <span
                      style={{ filter: "url(#deboss-stamp)" }}
                      className="stamp-paid -rotate-3 rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]"
                    >
                      {current.stampText}
                    </span>
                  </div>

                  {/* Itemized Spec Ledger */}
                  <div className="mt-3 divide-y divide-[var(--color-rule)] text-xs sm:text-[13px]">
                    {current.lineItems.map((line) => (
                      <div
                        key={line.item}
                        className="flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <div>
                          <p className="font-medium text-[var(--color-print)]">
                            {line.item}
                          </p>
                          <p className="text-[11px] text-[var(--color-muted)]">
                            {line.detail}
                          </p>
                        </div>
                        <span className="fig font-semibold text-[var(--color-print)] shrink-0">
                          {line.figure}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--color-ink)] pt-3.5">
                    <span className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      {current.totalLabel}
                    </span>
                    <span className="fig text-lg font-semibold text-[var(--color-ink)]">
                      {current.totalFigure}
                    </span>
                  </div>

                  <a
                    href="#book"
                    className="btn-coral-ink mt-5 w-full"
                  >
                    Schedule {current.label} Check
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
