"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Camera, Check, FileCheck2, Hammer, ShieldAlert } from "lucide-react";
import { PROCESS_STEPS } from "@/data/valor";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((el, index) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveStep(index + 1);
            }
          });
        },
        { rootMargin: "-42% 0px -42% 0px", threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      id="process"
      className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-16 lg:py-36"
    >
      {/* Section Header */}
      <div className="max-w-3xl">
        <p className="fig text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent-2)]">
          Built with Honor
        </p>
        <h2 className="type-section mt-3 text-[var(--color-ink)]">
          Do I really need a whole new roof?
        </h2>
        <p className="type-lead mt-4 max-w-[52ch]">
          Most roofing companies treat every water spot like a full tear-off.
          We climb up, document everything honestly, and tell you what your roof
          actually needs.
        </p>
      </div>

      {/* 12-Column Sticky Folio Layout (Matching Coral's #chase timeline) */}
      <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8">
        {/* Left Sticky Field Folio (7 cols) */}
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-[max(68px,calc(50vh-260px))]">
            {/* Step Quick Selector for Tablet/Mobile or Direct Click */}
            <div className="mb-4 flex flex-wrap gap-2">
              {PROCESS_STEPS.map((s) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveStep(s.step)}
                  className={`fig rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                    activeStep === s.step
                      ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                      : "border-[var(--color-rule-2)] bg-[var(--color-cotton)] text-[var(--color-muted)] hover:border-[var(--color-ink-2)]"
                  }`}
                >
                  Step 0{s.step}
                </button>
              ))}
            </div>

            <div className="relative rounded-[6px] cotton-card p-6 sm:p-8 border border-[oklch(32%_0.03_50_/_0.14)] overflow-hidden">
              {/* Top Folio Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-rule)] pb-4">
                <div>
                  <span className="fig text-[11px] uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Valor Field Folio • NEA &amp; Central AR
                  </span>
                  <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-[var(--color-print)]">
                    Property Inspection Record
                  </h3>
                </div>
                <span className="fig rounded-full border border-[var(--color-print)] px-3 py-1 text-xs font-medium text-[var(--color-print)]">
                  {activeStep === 1 && "Step 1: Inspecting"}
                  {activeStep === 2 && "Step 2: Repair Option"}
                  {activeStep === 3 && "Step 3: Dry & Verified"}
                </span>
              </div>

              {/* Timeline Progress Rows (Dim future steps just like Coral!) */}
              <div className="mt-6 space-y-4">
                {/* Row 1 */}
                <div
                  className={`flex items-start gap-3.5 rounded-lg border p-3.5 transition-all duration-300 ${
                    activeStep >= 1
                      ? "border-[var(--color-rule-2)] bg-[var(--color-paper)] opacity-100"
                      : "border-transparent opacity-30"
                  }`}
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--color-ink)] text-[var(--color-paper)]">
                    <Camera className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[var(--color-print)]">
                        Exterior Photo &amp; Condition Report
                      </p>
                      <span className="fig text-xs font-medium text-[var(--color-success)]">
                        $0.00
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                      Shingles, decking, flashing, pipe boots, and exposed nails sealed.
                    </p>
                  </div>
                </div>

                {/* Row 2 (Slides into focus on Step >= 2) */}
                <motion.div
                  animate={{
                    opacity: activeStep >= 2 ? 1 : 0.28,
                    y: activeStep >= 2 ? 0 : 8,
                  }}
                  transition={{ duration: 0.42, ease: EASE_EXPO }}
                  className="flex items-start gap-3.5 rounded-lg border border-[var(--color-rule-2)] bg-[var(--color-paper)] p-3.5"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--color-accent-2)] text-[var(--color-paper)]">
                    <Hammer className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[var(--color-print)]">
                        Honest Fork: Repair vs. Full System
                      </p>
                      <span className="fig text-xs font-semibold text-[var(--color-print)]">
                        e.g. $480 Repair
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                      Damaged decking, missing shingles &amp; siding fixed without forcing a tear-off.
                    </p>
                  </div>
                </motion.div>

                {/* Row 3 (Active on Step 3) */}
                <motion.div
                  animate={{
                    opacity: activeStep >= 3 ? 1 : 0.28,
                    y: activeStep >= 3 ? 0 : 8,
                  }}
                  transition={{ duration: 0.42, ease: EASE_EXPO }}
                  className="flex items-start gap-3.5 rounded-lg border border-[var(--color-rule-2)] bg-[var(--color-paper)] p-3.5"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--color-ink)] text-[var(--color-paper)]">
                    <FileCheck2 className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[var(--color-print)]">
                        Adjuster Walkthrough &amp; 1-Day Build
                      </p>
                      <span className="fig text-xs font-medium text-[var(--color-accent-2)]">
                        IKO / Metal
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                      Chalked hail documentation, weather-safe scheduling &amp; full yard cleanup.
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Sliding Front Cotton Card + Final Debossed Stamp */}
              <motion.div
                animate={{
                  y: activeStep >= 2 ? 0 : 12,
                  opacity: activeStep >= 2 ? 1 : 0.55,
                }}
                transition={{ duration: 0.42, ease: EASE_EXPO }}
                className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-3.5"
              >
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--color-ink-2)]">
                  {activeStep < 3 ? (
                    <ShieldAlert className="h-4 w-4 text-[var(--color-accent-2)] shrink-0" />
                  ) : (
                    <Check className="h-4 w-4 text-[var(--color-success)] shrink-0" />
                  )}
                  <span>
                    {activeStep === 1 &&
                      "Zero-pressure exterior check before any recommendation."}
                    {activeStep === 2 &&
                      "Real Paragould case: $480 decking + shingle patch kept the roof dry."}
                    {activeStep === 3 &&
                      "100% Recommended across Paragould & Jonesboro homeowners."}
                  </span>
                </div>

                {/* Coral Stamp activates at Step 3 */}
                <motion.span
                  animate={{
                    scale: activeStep === 3 ? 1 : 0.9,
                    opacity: activeStep === 3 ? 1 : 0.2,
                  }}
                  transition={{ duration: 0.35, ease: EASE_EXPO }}
                  style={{ filter: "url(#deboss-stamp)" }}
                  className="stamp-paid -rotate-3 rounded px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
                >
                  No Leaks • Honor
                </motion.span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right Scroll Panels (col 9 / span 4) */}
        <div className="lg:col-start-9 lg:col-span-4 space-y-8 lg:space-y-0">
          {PROCESS_STEPS.map((item, idx) => {
            const isOn = activeStep === item.step;
            return (
              <div
                key={item.step}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                onClick={() => setActiveStep(item.step)}
                className={`cursor-pointer border-l-2 pl-6 py-4 lg:min-h-[54vh] lg:flex lg:flex-col lg:justify-center transition-all duration-300 ${
                  isOn
                    ? "border-[var(--color-ink)] opacity-100"
                    : "border-[var(--color-rule)] opacity-55 hover:opacity-85"
                }`}
              >
                <span className="fig text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-accent-2)]">
                  {item.tag}
                </span>
                <h3 className="type-title mt-2.5 text-[var(--color-ink)]">
                  {item.title}
                </h3>

                {/* Crossed-out Industry Friction (.pin__hand) */}
                <p className="mt-4 text-sm text-[var(--color-muted)] line-through decoration-[var(--color-accent-2)]/60">
                  {item.myth}
                </p>

                {/* Bold Valor Truth (.pin__tilly) */}
                <p className="mt-2.5 text-lg font-medium leading-[1.4] text-[var(--color-ink)]">
                  {item.truth}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
