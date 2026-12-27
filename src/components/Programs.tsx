"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useLang } from "./ui";
import { Arrow } from "./ui";

const PANEL: Record<string, string> = { lav: "#d3c8f6", aqua: "#d2e7ec", mint: "#d2e9d7", butter: "#f5e8c1" };

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[8px] font-semibold uppercase leading-none tracking-[0.16em] text-muted ${className}`}>{children}</p>;
}

function Tag({ children, tone }: { children: React.ReactNode; tone: "green" | "butter" | "lav" }) {
  const cls = tone === "green" ? "bg-[#d6eedb] text-[#2f6b3e]" : tone === "lav" ? "bg-[#dcd4f9] text-[#4a3f8f]" : "bg-[#f6e8bd] text-[#7a6020]";
  return <span className={`inline-block whitespace-nowrap px-1.5 py-[3px] text-[8.5px] font-medium leading-none ${cls}`}>{children}</span>;
}

function Evidence({ p }: { p: any }) {
  return (
    <div>
      <Eyebrow>{p.label}</Eyebrow>
      <ul className="mt-1.5">
        {p.rows.map(([k, v]: string[]) => (
          <li key={k} className="flex items-center justify-between gap-2 border-b border-line py-[7px] text-[10px]">
            <span className="font-medium text-ink">{k}</span>
            <span className="text-[9.5px] text-muted">{v}</span>
          </li>
        ))}
      </ul>
      <span className="mt-2.5 inline-block bg-[#d6eedb] px-1.5 py-[3px] text-[8.5px] font-medium leading-none text-[#2f6b3e]">{p.tag}</span>
      <Eyebrow className="mt-4">{p.decision}</Eyebrow>
      <span className="mt-2 inline-flex items-center gap-2.5 bg-ink px-3 py-[9px] text-[10.5px] font-medium leading-none text-white">
        {p.action}
        <svg viewBox="0 0 16 12" className="h-[8px] w-[11px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M1 6h13M9.5 1.5 14 6l-4.5 4.5" />
        </svg>
      </span>
    </div>
  );
}

function Request({ p }: { p: any }) {
  return (
    <div>
      <Eyebrow>{p.label}</Eyebrow>
      <p className="mt-2 text-[20px] font-medium leading-none tracking-[-0.025em] text-ink">{p.big}</p>
      <p className="mt-1.5 text-[10px] text-muted">{p.sub}</p>
      {/* 34 of 41 segments ready */}
      <div className="mt-3 flex h-[6px] gap-[2px]" aria-hidden>
        {Array.from({ length: 41 }).map((_, i) => (
          <span key={i} className={`h-full flex-1 ${i < 34 ? "bg-[#9bccd4]" : "bg-[#e6e3db]"}`} />
        ))}
      </div>
      <ul className="mt-2">
        {p.rows.map(([k]: string[], i: number) => (
          <li key={k} className="flex items-center justify-between gap-2 border-b border-line py-[7px] text-[10px]">
            <span className="font-medium text-ink">{k}</span>
            <Tag tone={i === 0 ? "green" : "butter"}>{p.tags[i][1]}</Tag>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[9px] leading-tight text-muted">{p.foot}</p>
    </div>
  );
}

function Readiness({ p }: { p: any }) {
  const tones: ("green" | "lav" | "butter")[] = ["green", "green", "lav", "lav", "butter"];
  return (
    <div>
      <Eyebrow>{p.label}</Eyebrow>
      <p className="mt-2 text-[10.5px] font-semibold leading-none text-ink">{p.big}</p>
      <ul className="mt-2">
        {p.rows.map(([k]: string[], i: number) => (
          <li key={k} className="flex items-center justify-between gap-2 border-b border-line py-[7px] text-[10px]">
            <span className="font-medium text-ink">{k}</span>
            <Tag tone={tones[i]}>{p.tags[i][1]}</Tag>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[9px] leading-[1.45] text-muted">{p.foot}</p>
    </div>
  );
}

function Decision({ p }: { p: any }) {
  return (
    <div>
      <div className="bg-[#f4e6bd] px-2.5 py-2.5">
        <Eyebrow>{p.label}</Eyebrow>
        <p className="mt-2 text-[11px] font-semibold leading-[1.4] text-ink">{p.ask}</p>
      </div>
      <div className="mt-2 flex h-[34px] items-center border border-[#cfcdc5] bg-white px-2.5 text-[10.5px] text-[#5b5953]">
        {p.input}
        <span className="ml-[1px] inline-block h-[11px] w-px translate-y-[1px] bg-[#8f7fe0]" />
      </div>
      <p className="mt-2 text-[9px] leading-tight text-muted">{p.note}</p>
      <span className="mt-2.5 inline-flex items-center gap-2.5 bg-ink px-3 py-[9px] text-[10.5px] font-medium leading-none text-white">
        {p.action}
        <svg viewBox="0 0 16 12" className="h-[8px] w-[11px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M1 6h13M9.5 1.5 14 6l-4.5 4.5" />
        </svg>
      </span>
    </div>
  );
}

function PanelBody({ ui, p }: { ui: string; p: any }) {
  if (ui === "evidence") return <Evidence p={p} />;
  if (ui === "request") return <Request p={p} />;
  if (ui === "readiness") return <Readiness p={p} />;
  return <Decision p={p} />;
}

export default function Programs() {
  const { d } = useLang();
  const pr = d.programs;
  const { evidence, request, readiness, credit } = pr;
  const tone = { evidence: "lav", request: "aqua", readiness: "mint", decision: "butter" } as const;
  const payload = { evidence, request, readiness, decision: credit } as const;

  const Card = ({ c }: { c: (typeof pr.cards)[number] }) => {
    const ui = c.ui as keyof typeof payload;
    return (
      <article className="grid grid-cols-1 bg-white p-[5px] sm:grid-cols-[0.92fr_1.08fr]">
        <div className="flex flex-col justify-between px-3 pb-4 pt-2 sm:pb-1.5 sm:pt-2.5">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-[7px] w-[7px]" style={{ background: PANEL[tone[ui]] }} />
            <span className="text-[9px] font-semibold leading-none tracking-[0.1em] text-ink/70">{c.no}</span>
          </div>
          <div className="mt-8 sm:mt-0">
            <h3 className="text-[19px] font-medium leading-none tracking-[-0.025em] text-ink">{c.title}</h3>
            <p className="mt-3 text-[12px] leading-[1.55] text-muted">{c.body}</p>
          </div>
        </div>
        <div className="flex items-center rounded-[3px] p-[17px]" style={{ background: PANEL[tone[ui]] }}>
          <div className="w-full rounded-[13px] bg-white p-4 shadow-[0_0_0_6px_rgba(255,255,255,0.3),0_10px_22px_-12px_rgba(0,0,0,0.25)]">
            <PanelBody ui={ui} p={payload[ui]} />
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="solutions" className="bg-paper-2 py-20 lg:py-24">
      <div className="wrap">
        <h2 className="text-center text-[30px] font-medium leading-[1.14] tracking-[-0.035em] sm:text-[38px]">
          <span className="block text-muted">{pr.title1}</span>
          <span className="block text-ink">{pr.title2}</span>
        </h2>

        <div className="mt-11 grid gap-[7px] md:grid-cols-2">
          {pr.cards.slice(0, 2).map((c) => (
            <Card key={c.no} c={c} />
          ))}
        </div>
        <div className="mt-[7px] grid gap-[7px] md:grid-cols-2 md:px-[12%]">
          {pr.cards.slice(2).map((c) => (
            <Card key={c.no} c={c} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a href="#cta" className="inline-flex items-center gap-3 rounded-[3px] bg-ink px-5 py-[13px] text-[13px] font-medium text-white transition-colors hover:bg-[#2d2d29]">
            {pr.cta}
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
