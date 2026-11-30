import React from "react";
import Image from "next/image";

interface ValorLogoProps {
  className?: string;
  inverted?: boolean;
  showSubtitle?: boolean;
}

export function ValorLogo({
  className = "",
  inverted = false,
  showSubtitle = false,
}: ValorLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-lg border border-[oklch(32%_0.03_50_/_0.16)] bg-[#ede6d8] shadow-xs">
        <Image
          src="/images/valor-logo.jpg"
          alt="Valor Roofing LLC Logo"
          fill
          sizes="48px"
          priority
          className="object-cover"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.2rem] sm:text-[1.4rem] font-semibold tracking-[-0.03em] ${
            inverted ? "text-[var(--color-paper)]" : "text-[var(--color-ink)]"
          }`}
        >
          Valor Roofing
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[11px] font-medium uppercase tracking-[0.14em] ${
              inverted ? "text-[var(--color-paper-3)]" : "text-[var(--color-muted)]"
            }`}
          >
            Built with Honor • NEA &amp; Central AR
          </span>
        )}
      </span>
    </span>
  );
}
