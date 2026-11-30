"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Star } from "lucide-react";
import { BUSINESS } from "@/data/valor";
import { HeroScene } from "./HeroScene";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection() {
  return (
    <section className="desk-surface relative flex min-h-[100svh] items-center border-b border-[oklch(32%_0.03_50_/_0.1)] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-24 lg:pb-16">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-16">
        {/* Left Column: Editorial Headline & Direct Action */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE_EXPO }}
          className="lg:col-span-5"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl sm:rounded-full border border-[oklch(32%_0.03_50_/_0.14)] bg-[var(--color-cotton)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-ink-2)] shadow-xs">
            <span className="inline-flex items-center gap-1 text-[var(--color-accent-2)] whitespace-nowrap">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              NE &amp; Central Arkansas
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[var(--color-rule-2)]">
              •
            </span>
            <span className="inline-flex items-center gap-1 fig whitespace-nowrap">
              <Star className="h-3.5 w-3.5 shrink-0 fill-[var(--color-accent)] text-[var(--color-accent-2)]" />
              {BUSINESS.ratingText}
            </span>
          </div>

          <h1 className="type-display text-[var(--color-ink)]">
            Repair when possible.{" "}
            <span className="block text-[var(--color-ink-2)]">
              Replace when necessary.
            </span>
          </h1>

          <p className="type-lead mt-6 max-w-[44ch]">
            {BUSINESS.name} serves Paragould, Jonesboro, and surrounding Arkansas
            communities with{" "}
            <strong className="font-semibold text-[var(--color-ink)]">
              honest roof inspections
            </strong>
            , targeted repairs, storm claim advocacy, and 1-day replacements.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#book" className="btn-coral-ink">
              Book Free Inspection
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href={BUSINESS.phoneHref} className="btn-coral-card fig">
              <Phone className="h-4 w-4 text-[var(--color-accent-2)]" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>

          <p className="mt-4 text-sm font-medium text-[var(--color-muted)]">
            Free exterior photo report • Pipe boots &amp; exposed nails sealed • Zero obligation
          </p>
        </motion.div>

        {/* Right Column: Choreographed Tactile Stationery Scene */}
        <div className="lg:col-span-7">
          <HeroScene />
        </div>
      </div>
    </section>
  );
}
