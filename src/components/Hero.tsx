"use client";
import dynamic from "next/dynamic";
import { Arrow, Ruler, useLang } from "./ui";

const TempleVisual = dynamic(() => import("./TempleVisual"), {
  ssr: false,
  loading: () => (
    <div className="relative aspect-[13/12] w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/temple-hero.png" alt="" className="absolute inset-0 h-full w-full object-contain" />
    </div>
  ),
});

export default function Hero() {
  const { d } = useLang();
  return (
    <section className="flex min-h-[calc(100svh-72px)] flex-col justify-center pb-28 pt-4 lg:pb-32">
      <div className="wrap w-full">
        <div className="grid items-center gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-2">
          <div className="relative z-10 max-w-[500px]">
            <h1 className="text-[clamp(34px,3.2vw,46px)] font-medium leading-[1.05] tracking-[-0.038em] text-ink">
              {d.hero.h1}
            </h1>
            <p className="mt-5 max-w-[410px] text-[14.5px] leading-[1.6] text-muted">{d.hero.sub}</p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a href="#cta" className="inline-flex items-center gap-2.5 rounded-[3px] bg-ink px-4 py-[10px] text-[12.5px] font-medium text-white transition-colors hover:bg-[#2d2d29]">
                {d.hero.cta1}
                <Arrow />
              </a>
              <a href="#what" className="inline-flex items-center gap-2.5 rounded-[3px] border border-ink/20 bg-white/60 px-4 py-[10px] text-[12.5px] font-medium text-ink transition-colors hover:border-ink/60">
                {d.hero.cta2}
                <Arrow />
              </a>
            </div>
          </div>
          <div className="relative lg:pr-[120px] xl:pr-[140px]">
            <TempleVisual />
            <Ruler labels={d.ruler} active={-1} className="hidden sm:block" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Sticky bottom strip: "Built for ..." + "Built with your exam in mind ...". */
export function BuiltFor() {
  const { d } = useLang();
  return (
    <div className="sticky bottom-0 z-30 border-t border-line bg-paper/95 backdrop-blur-md">
      <div className="wrap flex items-center gap-3 py-2.5 lg:items-stretch lg:gap-0 lg:py-0">
        <div className="flex min-w-0 flex-1 items-center gap-3 lg:block lg:border-r lg:border-line lg:py-4 lg:pr-9">
          <p className="eyebrow shrink-0 text-faint lg:block">{d.builtFor.label}</p>
          <ul className="no-scrollbar flex flex-1 gap-2 overflow-x-auto lg:mt-3 lg:flex-wrap lg:gap-2.5 lg:overflow-visible">
            {d.builtFor.items.map((it) => (
              <li key={it} className="shrink-0 whitespace-nowrap rounded-[3px] border border-dashed border-dash px-3 py-[7px] text-center text-[11.5px] text-ink/85 lg:min-w-[104px] lg:flex-1 lg:py-[9px] lg:text-[12.5px]">
                {it}
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden lg:block lg:w-[292px] lg:py-4 lg:pl-8">
          <p className="eyebrow text-faint">{d.exam.label}</p>
          <ul className="mt-3 flex gap-2.5">
            {d.exam.items.map((it) => (
              <li key={it} className="flex-1 rounded-[3px] border border-dashed border-dash px-3 py-[9px] text-center text-[12.5px] text-ink/85">
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
