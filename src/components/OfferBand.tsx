"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageSquare, Phone, Send } from "lucide-react";
import { BUSINESS } from "@/data/valor";

const INCLUSIONS = [
  "Full exterior photo report & documented roof condition summary",
  "Pipe boots & exposed nails sealed during your inspection",
  "Honest repair-first breakdown before recommending replacement",
  "On-site insurance adjuster walkthrough if storm-damaged",
];

export function OfferBand() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Paragould, AR");
  const [serviceType, setServiceType] = useState("Free Roof Inspection");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  }

  return (
    <section
      id="book"
      className="bg-[var(--color-ink)] text-[var(--color-paper)] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-16">
        {/* Left Column (5 cols): Oversized Coral Display Price + Ruled Inclusions */}
        <div className="lg:col-span-5">
          <p className="fig text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]">
            Complimentary Inspection
          </p>
          <h2 className="type-section mt-3 text-[var(--color-paper)]">
            What does an inspection cost?
          </h2>

          {/* Signature Coral Oversized Price Figure */}
          <div className="mt-6 flex items-baseline gap-4">
            <span className="fig text-[clamp(5.5rem,11vw,10rem)] font-semibold leading-[0.85] tracking-[-0.05em] text-[var(--color-paper)]">
              $0
            </span>
            <span className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[var(--color-paper-3)]">
              no obligation
            </span>
          </div>

          {/* Ruled Inclusion List (.inc) */}
          <ul className="mt-10 border-t border-[var(--color-paper)]">
            {INCLUSIONS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-b border-[oklch(97%_0.006_55_/_0.22)] py-4 text-[15px] leading-snug text-[var(--color-paper-3)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm">
            <a
              href={BUSINESS.phoneHref}
              className="fig inline-flex items-center gap-2 font-medium text-[var(--color-paper)] hover:text-[var(--color-accent)] transition-colors"
            >
              <Phone className="h-4 w-4 text-[var(--color-accent)]" />
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-[var(--color-paper-3)] hover:text-[var(--color-accent)] transition-colors"
            >
              <MessageSquare className="h-4 w-4 text-[var(--color-accent)]" />
              Message on Facebook
            </a>
          </div>
        </div>

        {/* Right Column (col 7 / span 6): Folded Cotton Envelope Back (.post) */}
        <div className="lg:col-start-7 lg:col-span-6">
          <div className="envelope-back-card overflow-hidden p-6 sm:p-10 text-[var(--color-print)]">
            {/* Subtle Envelope Flap V-Fold Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 border-b border-[oklch(32%_0.03_50_/_0.1)]"
              style={{
                background:
                  "linear-gradient(180deg, oklch(32% 0.03 50 / 0.04) 0%, transparent 100%)",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
            />

            {!submitted ? (
              <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-rule)] pb-4">
                  <div>
                    <p className="fig text-[11px] uppercase tracking-[0.12em] text-[var(--color-muted)]">
                      Direct Dispatch • Nik &amp; Crew
                    </p>
                    <h3 className="mt-1 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                      Request Your Free Roof Check
                    </h3>
                  </div>
                  <span
                    style={{ filter: "url(#deboss-stamp)" }}
                    className="stamp-paid -rotate-2 rounded px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]"
                  >
                    NEA &amp; Central AR
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="valor-name"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-muted)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="valor-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Jordan Miller"
                      className="mt-1.5 w-full rounded-[6px] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="valor-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-muted)]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="valor-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(870) 555-0192"
                      className="fig mt-1.5 w-full rounded-[6px] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="valor-city"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-muted)]"
                    >
                      City / Area
                    </label>
                    <select
                      id="valor-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="mt-1.5 w-full rounded-[6px] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
                    >
                      {BUSINESS.cities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                      <option value="Surrounding Arkansas Town">
                        Other Surrounding Arkansas Town
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="valor-service"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-muted)]"
                    >
                      What do you need?
                    </label>
                    <select
                      id="valor-service"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="mt-1.5 w-full rounded-[6px] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
                    >
                      <option>Free Roof Inspection</option>
                      <option>Roof / Leak Repair</option>
                      <option>Storm / Hail Insurance Check</option>
                      <option>Full Shingle or Metal Replacement</option>
                      <option>Siding / Addition / Outbuilding</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="valor-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-muted)]"
                  >
                    Brief Notes (Optional)
                  </label>
                  <textarea
                    id="valor-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Active leak near chimney, missing shingles, storm date, etc."
                    className="mt-1.5 w-full rounded-[6px] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/60"
                  />
                </div>

                <button type="submit" className="btn-coral-ink w-full">
                  <Send className="h-4 w-4" />
                  Request Free Inspection
                </button>

                <p className="text-center text-xs text-[var(--color-muted)]">
                  Need immediate help with a leak? Call Nik directly at{" "}
                  <a
                    href={BUSINESS.phoneHref}
                    className="fig font-semibold text-[var(--color-accent-2)] underline underline-offset-2"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  .
                </p>
              </form>
            ) : (
              <div className="relative z-10 py-6 text-center">
                <span
                  style={{ filter: "url(#deboss-stamp)" }}
                  className="stamp-paid inline-block -rotate-3 rounded px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.16em]"
                >
                  Request Logged
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                  Thank you, {name}.
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--color-ink-2)]">
                  We&apos;ve prepared your{" "}
                  <strong className="font-semibold">{serviceType}</strong>{" "}
                  summary for <strong className="font-semibold">{city}</strong>.
                  To reach Nik right away or send roof photos directly, call or
                  message on Facebook Messenger below.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a href={BUSINESS.phoneHref} className="btn-coral-ink fig">
                    <Phone className="h-4 w-4" />
                    Call {BUSINESS.phoneDisplay}
                  </a>
                  <a
                    href={BUSINESS.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-coral-card"
                  >
                    <MessageSquare className="h-4 w-4 text-[var(--color-accent-2)]" />
                    Send Photos on Messenger
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setNotes("");
                  }}
                  className="mt-6 text-xs font-medium text-[var(--color-muted)] underline underline-offset-4 hover:text-[var(--color-ink)]"
                >
                  Submit another property request
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
