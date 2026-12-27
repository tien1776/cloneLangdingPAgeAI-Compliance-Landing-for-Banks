"use client";
/* eslint-disable @next/next/no-img-element, @typescript-eslint/no-explicit-any */
import type { Dict } from "@/i18n";
import { useLang } from "./ui";

const HT: Record<string, string> = { teal: "ht-teal", purple: "ht-purple", green: "ht-green" };

function UiFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute bottom-[10%] left-[4%] right-[10%] top-[19%] z-10 rounded-[18px] border border-[#d9d7d0] bg-white p-4 shadow-[0_0_0_5px_rgba(255,255,255,0.32),0_20px_34px_-14px_rgba(0,0,0,0.45)]">
      {children}
    </div>
  );
}

function UpArrow() {
  return (
    <span className="grid h-[24px] w-[24px] place-items-center rounded-[2px] bg-ink text-white">
      <svg viewBox="0 0 12 12" className="h-[11px] w-[11px]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" />
      </svg>
    </span>
  );
}

function AnalystUI({ ui }: { ui: any }) {
  return (
    <UiFrame>
      <div className="flex h-full flex-col">
        <p className="text-[8.5px] font-semibold uppercase leading-none tracking-[0.16em] text-muted">{ui.label}</p>
        <p className="mt-3 text-[17px] font-medium leading-[1.22] tracking-[-0.02em] text-ink">{ui.question}</p>
        <div className="mt-3.5 grid grid-cols-2 gap-1.5">
          {ui.stats.map(([k, v]: string[], i: number) => (
            <div key={k} className={`px-2.5 py-2 ${i === 1 ? "bg-[#d4cbf7]" : "bg-[#f4f2ec]"}`}>
              <p className="text-[8px] font-semibold uppercase leading-none tracking-[0.14em] text-muted">{k}</p>
              <p className="mt-1.5 text-[27px] font-medium leading-none tracking-[-0.03em] text-ink">{v}</p>
            </div>
          ))}
        </div>
        <span className="mt-2.5 w-fit bg-[#d6eedb] px-1.5 py-[3px] text-[9px] font-medium leading-none text-[#2f6b3e]">{ui.note}</span>
        <div className="mt-auto flex h-[31px] items-center justify-between border border-[#c9c7bf] bg-white pl-2.5 pr-[3px]">
          <span className="text-[10.5px] text-[#5b5953]">
            {ui.input}
            <span className="ml-[1px] inline-block h-[11px] w-px translate-y-[2px] bg-[#8f7fe0]" />
          </span>
          <UpArrow />
        </div>
      </div>
    </UiFrame>
  );
}

function WorkflowUI({ ui }: { ui: any }) {
  return (
    <UiFrame>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <p className="text-[8.5px] font-semibold uppercase leading-none tracking-[0.16em] text-muted">{ui.label}</p>
          <span className="border border-[#dcdad2] bg-[#faf9f6] px-2 py-[3px] text-[9px] leading-none text-ink/80">{ui.chip}</span>
        </div>
        <div className="mt-2.5 border border-[#d6d4cc] px-2.5 py-[9px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-ink">{ui.row1}</span>
            <span className="bg-[#f6e8bd] px-1.5 py-[2px] text-[8.5px] font-medium leading-none text-[#7a6020]">{ui.tag1}</span>
          </div>
        </div>
        <span className="ml-[26px] h-[11px] border-l border-dashed border-[#a9a7a0]" aria-hidden />
        <div className="border border-[#d6d4cc] px-2.5 py-[9px]">
          <p className="text-[10.5px] font-medium leading-snug text-ink">{ui.row2}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {ui.tags.map((t: string) => (
              <span key={t} className="bg-[#d6eedb] px-1.5 py-[2px] text-[8.5px] font-medium leading-none text-[#2f6b3e]">
                {t}
              </span>
            ))}
          </div>
        </div>
        <span className="ml-[26px] h-[12px] border-l border-dashed border-[#a9a7a0]" aria-hidden />
        <span className="flex w-fit items-center gap-2 rounded-[3px] bg-[#b9b6af] px-3 py-[8px] text-[10.5px] font-medium leading-none text-white">
          {ui.action}
          <svg viewBox="0 0 16 12" className="h-[8px] w-[11px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M1 6h13M9.5 1.5 14 6l-4.5 4.5" />
          </svg>
        </span>
        <p className="mt-auto text-[9.5px] leading-tight text-muted">{ui.foot}</p>
      </div>
    </UiFrame>
  );
}

function KnowledgeUI({ ui }: { ui: any }) {
  return (
    <UiFrame>
      <div className="flex h-full flex-col">
        <p className="text-[8.5px] font-semibold uppercase leading-none tracking-[0.16em] text-muted">{ui.label}</p>
        <div className="mt-3 grid grid-cols-[1fr_1fr_1fr_1.22fr] gap-1.5">
          {ui.sources.map((s: string, i: number) => (
            <div key={s} className={`grid h-[56px] place-items-center px-1 text-center text-[10px] font-medium leading-[1.2] ${i === 3 ? "bg-[#d6eedb] text-[#2f6b3e]" : "bg-[#f4f2ec] text-ink/75"}`}>
              {s}
            </div>
          ))}
        </div>
        <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="h-[28px] w-full" fill="none" stroke="#bdb9b0" strokeWidth="0.7" strokeDasharray="1.6 1.4" aria-hidden>
          <path d="M11.8 0V10M35.4 0V10M59 0V10M85 0V10M11.8 10H85M49 10V28" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="-mt-1 inline-flex w-fit items-center gap-1.5 self-center bg-ink px-3 py-[7px] text-[10px] font-medium leading-none text-white">
          <svg viewBox="0 0 12 14" className="h-[11px] w-[9px]" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
            <rect x="1.5" y="2" width="9" height="11" rx="1" />
            <path d="M4 0h4M4 5h4M4 8h4" />
          </svg>
          {ui.chip}
        </span>
        <p className="mt-auto text-[9.5px] leading-tight text-muted">{ui.foot}</p>
      </div>
    </UiFrame>
  );
}

export default function WhatHickory() {
  const { d } = useLang();
  return (
    <section id="what" className="py-16 lg:py-24">
      <div className="wrap">
        <h2 className="text-[30px] font-medium leading-none tracking-[-0.035em] text-ink sm:text-[34px]">{d.hickory.title}</h2>
        <div className="mt-8 grid gap-9 md:grid-cols-3 md:gap-3 lg:gap-4">
          {d.hickory.cards.map((card) => (
            <article key={card.no} className="flex flex-col">
              <div className={`ht ${HT[card.tone] ?? "ht-teal"} relative aspect-[344/402]`}>
                {/* Notched tab */}
                <div
                  className="absolute left-0 top-0 z-10 flex h-[52px] w-[76%] items-center gap-2.5 bg-black/80 pl-4 pr-10 text-white"
                  style={{ clipPath: "polygon(0 0, 86% 0, 100% 100%, 0 100%)" }}
                >
                  <span className="inline-grid h-[18px] w-[22px] place-items-center border border-white/45 text-[8.5px] font-semibold leading-none">{card.no}</span>
                  <span className="text-[12.5px] font-medium tracking-[-0.005em]">{card.name}</span>
                </div>

                {card.no === "01" && <AnalystUI ui={card.ui} />}
                {card.no === "02" && <WorkflowUI ui={card.ui} />}
                {card.no === "03" && <KnowledgeUI ui={card.ui} />}
              </div>
              <h3 className="mt-4 max-w-[330px] text-[16.5px] font-medium leading-[1.3] tracking-[-0.015em] text-ink">{card.title}</h3>
              <p className="mt-2 max-w-[335px] text-[13px] leading-[1.5] text-muted">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
