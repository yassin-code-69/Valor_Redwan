import React from "react";
import { BUSINESS } from "@/data/valor";
import { ValorLogo } from "./ValorLogo";

export function Footer() {
  return (
    <footer className="bg-[var(--color-paper)] text-[var(--color-ink)] pt-20 pb-12 sm:pt-28 sm:pb-14">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        {/* Signature Coral Close Statement (.close__line) */}
        <p className="type-display max-w-[18ch] text-[var(--color-ink)]">
          Built with Honor.{" "}
          <span className="text-[var(--color-muted)]">
            Serving North East &amp; Central Arkansas.
          </span>
        </p>

        {/* Ruled Footer Row (.close__row) */}
        <div className="mt-14 flex flex-col items-start justify-between gap-8 border-t border-[var(--color-ink)] pt-8 md:flex-row md:items-center">
          <ValorLogo showSubtitle />

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-[var(--color-ink-2)]">
            <a href={BUSINESS.phoneHref} className="coral-link fig">
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="coral-link"
            >
              Facebook Page
            </a>
            <a
              href={BUSINESS.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="coral-link"
            >
              Messenger
            </a>
            <a href="#process" className="coral-link">
              How we work
            </a>
            <a href="#book" className="coral-link">
              Free Inspection
            </a>
          </div>

          <p className="fig text-xs text-[var(--color-muted)]">
            © 2026 {BUSINESS.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
