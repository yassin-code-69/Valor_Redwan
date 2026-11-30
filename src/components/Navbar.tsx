"use client";

import React, { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/data/valor";
import { ValorLogo } from "./ValorLogo";

const NAV_LINKS = [
  { href: "#process", label: "How we work" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Field work" },
  { href: "#reviews", label: "Reviews" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[var(--color-ink)] focus:px-4 focus:py-2 focus:text-[var(--color-paper)]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex min-h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-16">
        <a href="#" aria-label="Valor Roofing LLC Home" className="group">
          <ValorLogo />
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="coral-link text-[0.9375rem] font-medium text-[var(--color-ink-2)]"
            >
              {link.label}
            </a>
          ))}

          <div className="flex items-center gap-3 pl-2">
            <a
              href={BUSINESS.phoneHref}
              className="coral-link fig hidden lg:inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-[var(--color-ink)]"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--color-accent-2)]" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href="#book"
              className="btn-coral-card btn-coral-sm"
            >
              Free Inspection
            </a>
          </div>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={BUSINESS.phoneHref}
            className="btn-coral-card btn-coral-sm fig"
            aria-label={`Call ${BUSINESS.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5 text-[var(--color-accent-2)]" />
            Call
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-rule-2)] bg-[var(--color-cotton)] text-[var(--color-ink)] shadow-sm"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {open && (
        <div className="mx-4 mt-2 rounded-xl cotton-card p-5 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-[var(--color-rule)] pb-2.5 text-base font-medium text-[var(--color-ink)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="btn-coral-ink mt-2 w-full"
            >
              Book Free Inspection
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
