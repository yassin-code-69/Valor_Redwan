"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Quote, Star } from "lucide-react";
import { BUSINESS, REVIEWS, type ReviewItem } from "@/data/valor";

type FilterCategory = "all" | ReviewItem["category"];

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "All Neighbors" },
  { id: "repair", label: "Honest Repairs" },
  { id: "insurance", label: "Insurance Claims" },
  { id: "replacement", label: "Full Roofs" },
];

export function ReviewsSection() {
  const [filter, setFilter] = useState<FilterCategory>("all");

  const visibleReviews =
    filter === "all"
      ? REVIEWS
      : REVIEWS.filter((r) => r.category === filter);

  return (
    <section
      id="reviews"
      className="well-band py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent-2)]">
              <span className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-[var(--color-accent)] text-[var(--color-accent-2)]"
                  />
                ))}
              </span>
              <span className="fig">{BUSINESS.ratingText}</span>
            </div>
            <h2 className="type-section mt-3 text-[var(--color-ink)]">
              Word around Northeast Arkansas.
            </h2>
            <p className="type-lead mt-3 max-w-[48ch]">
              Real words from homeowners who trusted Nik and the Valor Roofing
              crew with repairs, insurance claims, and full builds.
            </p>
          </div>

          {/* Filter Pills — Single Line */}
          <div className="flex flex-nowrap items-center gap-2 shrink-0 overflow-x-auto max-w-full pb-1 sm:pb-0">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                      : "border-[var(--color-rule-2)] bg-[var(--color-cotton)] text-[var(--color-ink-2)] hover:border-[var(--color-ink)]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <motion.blockquote
              layout
              key={review.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="cotton-card flex flex-col justify-between rounded-[6px] p-6 border border-[oklch(32%_0.03_50_/_0.13)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--color-paper-2)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-accent-2)]">
                    {review.highlight}
                  </span>
                  <Quote className="h-4 w-4 text-[var(--color-rule-2)]" />
                </div>

                <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-print)]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-6 flex items-center justify-between border-t border-[var(--color-rule)] pt-4 text-xs">
                <div>
                  <cite className="not-italic font-semibold text-[var(--color-ink)]">
                    {review.author}
                  </cite>
                  <p className="text-[11px] text-[var(--color-muted)]">
                    {review.location}
                  </p>
                </div>
                <span className="fig text-[11px] text-[var(--color-muted)]">
                  {review.source} • {review.date}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        <div className="mt-10 flex justify-start">
          <a
            href={BUSINESS.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="coral-link inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink)]"
          >
            Read all recommendations on Valor Roofing&apos;s Facebook page
            <ExternalLink className="h-4 w-4 text-[var(--color-accent-2)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
