import type { Metadata } from "next";
import { Inter_Tight, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const sans = Inter_Tight({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter-tight",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin", "vietnamese"],
  variable: "--font-source-serif",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hickory — Give your Compliance, BSA, and Ops teams superpowers",
  description:
    "Hickory agents gather evidence, do the first pass on reviews, and draft the write-up — your team makes every decision. Built for banks, fintechs, credit unions and programs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Start at the top on load/reload; keep normal anchor behaviour when the URL has a hash. */}
        <script dangerouslySetInnerHTML={{ __html: 'if(!location.hash)history.scrollRestoration="manual"' }} />
      </head>
      <body className={`${sans.variable} ${serif.variable} font-sans`}>{children}</body>
    </html>
  );
}
