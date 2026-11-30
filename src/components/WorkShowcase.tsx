"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, MapPin } from "lucide-react";
import { BUSINESS, FIELD_GALLERY, PROJECT_CASES } from "@/data/valor";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function WorkShowcase() {
  return (
    <section
      id="work"
      className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-16 lg:py-32"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="fig text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent-2)]">
            Field Work &amp; Systems
          </p>
          <h2 className="type-section mt-3 text-[var(--color-ink)]">
            Real roofs across Northeast &amp; Central Arkansas.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[var(--color-muted)]">
          From IKO Cambridge architectural builds and standing-seam metal to
          $480-class repairs and Thursday community repair drives.
        </p>
      </div>

      {/* Featured 3 Case Study Cards */}
      <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
        {PROJECT_CASES.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              delay: index * 0.08,
              duration: 0.55,
              ease: EASE_EXPO,
            }}
            className="cotton-card group flex flex-col rounded-[6px] p-4 sm:p-5 border border-[oklch(32%_0.03_50_/_0.14)] transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[var(--color-rule)]">
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 440px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <span className="fig absolute top-3 left-3 rounded-full bg-[var(--color-ink)]/90 px-3 py-1 text-[11px] font-medium text-[var(--color-paper)] backdrop-blur-xs">
                {project.category}
              </span>
              <span className="fig absolute bottom-3 right-3 rounded-[4px] bg-[var(--color-cotton)]/95 px-2.5 py-1 text-xs font-semibold text-[var(--color-print)] shadow-xs">
                {project.priceTag}
              </span>
            </div>

            <div className="mt-5 flex flex-1 flex-col">
              <div className="flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--color-accent-2)]" />
                <span>{project.location}</span>
              </div>

              <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                {project.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--color-ink-2)]">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--color-rule)] pt-4">
                {project.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-md bg-[var(--color-paper-2)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-ink-2)]"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Real Facebook Field Photo Gallery */}
      <div className="mt-16 border-t border-[var(--color-rule)] pt-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="fig text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent-2)]">
              Recent Jobsite Photos
            </p>
            <h3 className="type-title mt-1.5 text-[var(--color-ink)]">
              Straight from our Arkansas jobsites.
            </h3>
          </div>
          <a
            href={`${BUSINESS.facebookUrl}&sk=photos`}
            target="_blank"
            rel="noopener noreferrer"
            className="coral-link inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink)]"
          >
            More photos on Facebook
            <ExternalLink className="h-3.5 w-3.5 text-[var(--color-accent-2)]" />
          </a>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FIELD_GALLERY.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: idx * 0.05,
                duration: 0.45,
                ease: EASE_EXPO,
              }}
              className="cotton-card group overflow-hidden rounded-[6px] p-3 border border-[oklch(32%_0.03_50_/_0.13)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[var(--color-rule)]">
                <Image
                  src={photo.imageSrc}
                  alt={photo.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="fig absolute top-2.5 left-2.5 rounded-full bg-[var(--color-ink)]/85 px-2.5 py-0.5 text-[10px] font-medium text-[var(--color-paper)] backdrop-blur-xs">
                  {photo.tag}
                </span>
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-2 px-1">
                <span className="text-sm font-semibold text-[var(--color-ink)]">
                  {photo.title}
                </span>
                <span className="fig text-[11px] text-[var(--color-muted)] shrink-0">
                  {photo.location}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs text-[var(--color-muted)]">
        *Actual completed $480 decking &amp; shingle repair project shared on Facebook; exact repair pricing varies based on damage, materials, and roof accessibility.
      </p>
    </section>
  );
}
