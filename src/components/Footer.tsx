"use client";
import { Arrow, DotLeaves, DotTree, TreeMark, useLang } from "./ui";

function Social() {
  return (
    <div className="flex items-center gap-3 text-[#96948b]">
      <a href="#" aria-label="LinkedIn" className="grid h-[26px] w-[26px] place-items-center transition-colors hover:text-white">
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
          <path d="M4.5 3h15A1.5 1.5 0 0 1 21 4.5v15a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-15A1.5 1.5 0 0 1 4.5 3Zm2.6 6.2h2.6V18H7.1V9.2Zm1.3-1.2a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3.3 1.2h2.5v1.2c.5-.9 1.5-1.4 2.7-1.4 2.2 0 3 1.4 3 3.8V18h-2.6v-4.7c0-1.2-.4-1.9-1.4-1.9-1.1 0-1.7.8-1.7 2.2V18h-2.5V9.2Z" />
        </svg>
      </a>
      <a href="#" aria-label="X" className="grid h-[26px] w-[26px] place-items-center transition-colors hover:text-white">
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden>
          <path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
        </svg>
      </a>
      <a href="#" aria-label="YouTube" className="grid h-[26px] w-[26px] place-items-center transition-colors hover:text-white">
        <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="currentColor" aria-hidden>
          <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      </a>
    </div>
  );
}

function Seal({ text }: { text: string }) {
  return (
    <svg viewBox="0 0 100 100" className="h-[88px] w-[88px] shrink-0 text-[#a8a69c]" aria-hidden>
      <defs>
        <path id="seal-ring" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
      </defs>
      <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <text fill="currentColor" fontSize="8" fontWeight="600" letterSpacing="1.5">
        <textPath href="#seal-ring">{text}{text}</textPath>
      </text>
      <text x="50" y="54" textAnchor="middle" fill="currentColor" fontSize="17" fontFamily="var(--font-serif)" fontWeight="700">
        H
      </text>
    </svg>
  );
}

export default function Footer() {
  const { d } = useLang();
  const f = d.footer;
  return (
    <footer id="contact" className="relative overflow-hidden bg-dark text-white">
      {/* CTA row flanked by dot-matrix foliage */}
      <div className="relative grid lg:grid-cols-[23%_1fr_25%]">
        <div className="relative hidden h-[470px] overflow-hidden border-r border-[#34342f] lg:block" aria-hidden>
          <DotTree className="absolute inset-0 h-full w-full opacity-80" />
        </div>

        <div id="cta" className="relative flex scroll-mt-24 flex-col items-center justify-center px-6 py-20 text-center lg:py-16">
          <h2 className="text-[36px] font-medium leading-[1.06] tracking-[-0.04em] sm:text-[46px]">
            <span className="block text-white">{f.title1}</span>
            <span className="block text-[#9c9a91]">{f.title2}</span>
          </h2>
          <p className="mt-4 max-w-[400px] text-[13.5px] leading-[1.5] text-[#b8b6ad]">{f.sub}</p>
          <a href="mailto:hello@hickory.example" className="mt-6 inline-flex items-center gap-3 rounded-[2px] bg-white px-5 py-[13px] text-[12.5px] font-medium text-ink transition-colors hover:bg-[#ece9e1]">
            {f.cta}
            <Arrow />
          </a>
        </div>

        <div className="relative hidden h-[470px] overflow-hidden border-l border-[#34342f] lg:block" aria-hidden>
          <DotLeaves className="absolute inset-0 h-full w-full opacity-80" />
        </div>
      </div>

      {/* Links + wordmark */}
      <div className="wrap relative">
        <div className="grid gap-9 border-t border-[#34342f] pb-10 pt-9 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:gap-6 lg:pr-[10%]">
          {f.cols.map((col) => (
            <div key={col.title}>
              <p className="text-[12px] font-medium leading-none text-white">{col.title}</p>
              <ul className="mt-4 space-y-3 text-[12px] leading-none text-[#8a887f]">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#solutions" className="transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex items-start gap-5 sm:items-center lg:flex-col lg:items-end xl:flex-row xl:items-center">
            <Social />
            <Seal text={f.seal} />
          </div>
        </div>

        <p className="relative pb-4 text-[10.5px] text-[#77756d]">{f.legal}</p>

        <div className="pointer-events-none relative flex select-none items-end justify-center pb-2" aria-hidden>
          <span className="thin-stroke mb-[0.12em] text-white/15">
            <TreeMark className="h-[0.5em] w-[0.5em] text-[clamp(88px,21vw,300px)]" />
          </span>
          <span className="wordmark-outline mb-[0.06em] whitespace-nowrap font-serif text-[clamp(84px,20vw,286px)] font-bold leading-[0.88] tracking-[-0.045em]">
            Hickory
          </span>
        </div>
      </div>
    </footer>
  );
}
