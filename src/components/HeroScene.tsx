"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, RotateCcw, ShieldCheck } from "lucide-react";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroScene() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="relative w-full max-w-[620px] mx-auto lg:max-w-none select-none">
      {/* Subtle Replay Trigger for Coral's choreographed stationery animation */}
      <div className="mb-3 flex items-center justify-between gap-3 text-xs text-[var(--color-muted)]">
        <span className="fig uppercase tracking-[0.11em]">
          Field Packet • Paragould &amp; Jonesboro, AR
        </span>
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--color-rule-2)] bg-[var(--color-cotton)] px-3 py-1 text-[11px] font-medium text-[var(--color-ink-2)] transition-colors hover:border-[var(--color-accent-2)] hover:text-[var(--color-ink)] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3 shrink-0" />
          Replay packet
        </button>
      </div>

      {/* Tactile Stationery Composition: Stacks cleanly on mobile (<sm), layered desk composition on sm+ */}
      <motion.div
        key={replayKey}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_EXPO }}
        className="relative flex flex-col gap-4 sm:block sm:min-h-[645px] lg:min-h-[670px] w-full"
      >
        {/* 1. Back Layer: Cotton Window Envelope + Sliding Adjuster/Inspection Sheet */}
        <div className="relative sm:absolute sm:left-[2%] sm:top-[0%] w-full sm:w-[66%] z-10">
          {/* Open Envelope Flap */}
          <div
            className="mx-auto h-9 sm:h-11 w-[94%] rounded-t-md border border-b-0 border-[oklch(32%_0.03_50_/_0.14)]"
            style={{
              backgroundColor: "var(--color-env-inside)",
              clipPath: "polygon(0 100%, 50% 0%, 100% 100%)",
            }}
          />

          {/* Sliding Letter settling into the envelope */}
          <motion.div
            initial={{ y: -32, rotate: -2, opacity: 0.75 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.35, duration: 1.25, ease: EASE_EXPO }}
            className="relative z-10 -mt-3 mx-3 rounded-[2px] cotton-card px-4 pt-3 pb-5 border border-[oklch(32%_0.03_50_/_0.12)]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--color-rule)] pb-2">
              <span className="fig text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-[var(--color-muted)]">
                Claim &amp; Photo Packet
              </span>
              <span className="fig rounded-full border border-[var(--color-print)] px-2 py-0.5 text-[10px] font-medium text-[var(--color-print)]">
                Verified
              </span>
            </div>
            <div className="mt-2.5 space-y-1">
              <p className="text-xs sm:text-sm font-semibold text-[var(--color-print)]">
                IKO Cambridge • Charcoal Build
              </p>
              <p className="text-[11px] sm:text-xs text-[var(--color-muted)]">
                Chalked hail hits logged, boots sealed, adjuster walk complete.
              </p>
            </div>
          </motion.div>

          {/* Envelope Front Body with Glassine Window & PPI Stamp */}
          <div className="cotton-envelope relative z-20 -mt-3 rounded-[3px] p-3.5 sm:p-4 border border-[oklch(32%_0.03_50_/_0.14)]">
            <div className="flex items-start justify-between gap-2">
              <div
                className="w-[62%] rounded-[2px] border border-[oklch(32%_0.03_50_/_0.12)] px-3 py-2"
                style={{ backgroundColor: "var(--color-glassine)" }}
              >
                <p className="fig text-[9px] sm:text-[10px] uppercase tracking-[0.08em] text-[var(--color-muted)]">
                  Service Region
                </p>
                <p className="text-xs sm:text-sm font-medium text-[var(--color-print)] leading-tight mt-0.5">
                  Paragould &amp; Jonesboro, AR
                </p>
                <p className="text-[10px] sm:text-[11px] text-[var(--color-muted)]">
                  NE &amp; Central Arkansas
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.15, duration: 0.45, ease: EASE_EXPO }}
                className="flex flex-col items-end border border-[var(--color-ppi)] px-2 py-1.5 text-right shrink-0"
              >
                <span className="fig text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.12em] text-[var(--color-ppi)]">
                  Inspected By
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-tight text-[var(--color-print)] whitespace-nowrap">
                  VALOR LLC
                </span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* 2. Primary Cotton Sheet: Field Inspection & $480 Repair Sheet */}
        <motion.div
          initial={{ y: 18, opacity: 0 }}
          animate={{
            y: [18, 0, 0, 1.5, 0],
            opacity: [0, 1, 1, 1, 1],
          }}
          transition={{
            duration: 2.2,
            times: [0, 0.35, 0.78, 0.86, 1],
            ease: EASE_EXPO,
          }}
          className="cotton-card relative sm:absolute sm:right-[1%] sm:top-[225px] z-30 w-full sm:w-[74%] rounded-[2px] p-5 sm:p-6 border border-[oklch(32%_0.03_50_/_0.15)]"
        >
          {/* Embossed VR Monogram Watermark */}
          <div
            aria-hidden="true"
            className="emboss-mono pointer-events-none absolute right-5 top-4 text-4xl sm:text-5xl font-semibold tracking-tighter select-none"
          >
            VR
          </div>

          <div className="relative">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--color-muted)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-accent-2)]" />
              <span className="fig">Field Report #VR-0480</span>
            </div>

            <h2 className="mt-1.5 text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[var(--color-print)]">
              Repair-First Roof Assessment
            </h2>

            {/* Itemized Tabular Ledger */}
            <div className="mt-4 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] text-xs sm:text-[13px]">
              <div className="flex items-center justify-between gap-3 py-2">
                <span className="text-[var(--color-ink-2)]">
                  Exterior Photo Report
                </span>
                <span className="fig font-medium text-[var(--color-success)] whitespace-nowrap">
                  $0.00 (Free)
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 py-2">
                <span className="text-[var(--color-ink-2)]">
                  Pipe Boots &amp; Exposed Nails
                </span>
                <span className="fig font-medium text-[var(--color-print)] whitespace-nowrap">
                  Sealed
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 py-2">
                <span className="text-[var(--color-ink-2)]">
                  Decking &amp; Shingle Repair*
                </span>
                <span className="fig font-semibold text-[var(--color-print)] whitespace-nowrap">
                  $480.00
                </span>
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap items-end justify-between gap-3">
              <p className="max-w-[30ch] text-[11px] leading-snug text-[var(--color-muted)]">
                *Actual completed repair example. No unnecessary replacement upsell.
              </p>

              {/* Choreographed Coral Debossed Stamp */}
              <motion.div
                initial={{ scale: 1.35, opacity: 0, rotate: -9 }}
                animate={{
                  scale: [1.35, 0.96, 1],
                  opacity: [0, 1, 1],
                  rotate: [-9, -3, -3],
                }}
                transition={{ delay: 1.65, duration: 0.48, ease: EASE_EXPO }}
                style={{ filter: "url(#deboss-stamp)" }}
                className="stamp-paid shrink-0 whitespace-nowrap rounded-[4px] px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.13em]"
              >
                Built With Honor
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* 3. Tucked Neighbor Review Card positioned cleanly below the report text */}
        <motion.div
          initial={{ x: 56, y: 16, rotate: 10, opacity: 0 }}
          animate={{ x: 0, y: 0, rotate: 2.5, opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.95, ease: EASE_EXPO }}
          className="cotton-card relative sm:absolute sm:left-[2%] sm:bottom-[0%] z-40 w-full sm:w-[54%] rounded-[3px] p-4 border border-[oklch(32%_0.03_50_/_0.14)]"
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-accent-2)]">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            <span>100% Recommend (9 Reviews)</span>
          </div>
          <p className="mt-1.5 text-xs sm:text-[13px] font-medium leading-snug text-[var(--color-print)]">
            &ldquo;NO LEAKS AT ALL!!!! My heart will be forever grateful.&rdquo;
          </p>
          <p className="fig mt-1.5 text-[10px] text-[var(--color-muted)]">
            Velina C. • Paragould, AR
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
