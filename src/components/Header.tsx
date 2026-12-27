"use client";
import { Arrow, Logo, useLang } from "./ui";
import type { Lang } from "@/i18n";

function Chevron() {
  return (
    <svg viewBox="0 0 10 6" className="h-[5px] w-[9px] opacity-60" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="m1 1 4 4 4-4" />
    </svg>
  );
}

export default function Header({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const { d } = useLang();
  const links: [string, string, boolean][] = [
    [d.nav.solutions, "#solutions", true],
    [d.nav.company, "#contact", true],
    [d.nav.resources, "#what", false],
    [d.nav.contact, "#cta", false],
  ];
  return (
    <header className="sticky top-0 z-50 bg-paper/92 backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between">
        <div className="flex items-center gap-10">
          <a href="#top" aria-label="Hickory home"><Logo /></a>
          <nav aria-label="Primary" className="hidden items-center gap-8 text-[13.5px] text-ink/85 lg:flex">
            {links.map(([label, href, chev]) => (
              <a key={label} href={href} className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
                {label}
                {chev && <Chevron />}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center rounded-[3px] border border-ink/15 p-[2px] text-[10.5px] font-semibold tracking-[0.08em]" role="group" aria-label="Language">
            {(["en", "vi"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-[2px] px-2 py-[5px] uppercase leading-none transition-colors ${lang === l ? "bg-ink text-white" : "text-muted hover:text-ink"}`}
              >
                {l}
              </button>
            ))}
          </div>
          <a href="#cta" className="inline-flex items-center gap-2.5 rounded-[3px] bg-ink px-4 py-[10px] text-[12.5px] font-medium text-white transition-colors hover:bg-[#2d2d29]">
            {d.demo}
            <Arrow />
          </a>
        </div>
      </div>
    </header>
  );
}
