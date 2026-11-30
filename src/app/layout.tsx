import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Valor Roofing LLC — Built with Honor | NE & Central Arkansas",
  description:
    "Repair when possible. Replace when necessary. Serving Paragould, Jonesboro, and North East & Central Arkansas with honest roof inspections, targeted repairs, insurance claim advocacy, and full roof replacements. Call (870) 316-8800.",
  keywords: [
    "Valor Roofing LLC",
    "Paragould AR roofer",
    "Jonesboro AR roofing",
    "Northeast Arkansas roof repair",
    "Central Arkansas roofing contractor",
    "free roof inspection Arkansas",
    "insurance roof claim Arkansas",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} ${jakartaSans.variable} scroll-smooth antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
        {/* Global SVG Deboss Filter matching Hallmark Coral stamp texture */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        >
          <defs>
            <filter id="deboss-stamp" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.65"
                numOctaves="2"
                seed="8"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="1.15"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        {children}
      </body>
    </html>
  );
}
