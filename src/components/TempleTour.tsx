"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/i18n";
import { Ruler, useLang } from "./ui";

const TONES: Record<string, { dot: string; frame: string; tag: string; tagText: string }> = {
  mint: { dot: "#86c596", frame: "#d7ecdd", tag: "#d3ebd8", tagText: "#2f6b3e" },
  aqua: { dot: "#7fc3cd", frame: "#d3e8ed", tag: "#d0e8ec", tagText: "#255c66" },
  lav: { dot: "#9a8ce6", frame: "#d3c9f6", tag: "#e2dbf9", tagText: "#4a3f8f" },
};

// Per-step 3D composites rendered in Blender (blender/build_temple.py): real Cycles
// occlusion between layers, true per-layer opacity and lifted slab/roof poses.
// Stacking separate PNG layers over the web could not hide back parts behind front
// columns or fade a layer without washing out whatever sat behind it.
const TOUR_IMAGES = ["/tour-1.png", "/tour-2.png", "/tour-3.png", "/tour-4.png"] as const;

/** Exploded temple: one rendered composite per step, crossfaded; `assembled` (after
 *  confirming the decision) merges every layer back into one solid temple. */
export function LayerStack({ step, assembled = false }: { step: number; assembled?: boolean }) {
  return (
    <div className="relative h-full w-full" aria-hidden>
      {TOUR_IMAGES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-500 ease-out"
          style={{ opacity: !assembled && i === step ? 1 : 0 }}
        />
      ))}
      <img
        src="/layers-assembled.png"
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-500"
        style={{ opacity: assembled ? 1 : 0, transitionDelay: assembled ? "250ms" : "0ms" }}
      />
    </div>
  );
}

/** One step's mock UI card, tinted with the step's accent. */
function StepCard({ step, onConfirm }: { step: Dict["tour"][number]; onConfirm?: () => void }) {
  const t = TONES[step.tone] ?? TONES.mint;
  return (
    <div className="mt-7 w-full max-w-[344px] rounded-[14px] p-[6px] transition-colors duration-500" style={{ background: t.frame }}>
      <div className="rounded-[10px] bg-white p-4">
        {step.label && <p className="eyebrow text-[9.5px] tracking-[0.16em] text-muted">{step.label}</p>}
        {step.kind === "rows" && (
          <ul className={step.label ? "mt-2" : ""}>
            {step.rows.map(([k, v]) => (
              <li key={k} className="flex items-center justify-between border-b border-line py-[7px] text-[12px] last:border-b-0">
                <span className="font-medium text-ink">{k}</span>
                <span className="text-muted">{v}</span>
              </li>
            ))}
          </ul>
        )}
        {step.kind === "quote" && (
          <p className="rounded-[8px] border border-line bg-[#fbfaf6] px-3 py-2.5 text-[13px] font-medium leading-snug tracking-[-0.01em] text-ink">
            {step.quote}
          </p>
        )}
        {step.kind === "decision" && (
          <button
            type="button"
            onClick={onConfirm}
            className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[3px] bg-ink px-4 py-[11px] text-[12.5px] font-medium text-white transition-colors hover:bg-[#2d2d29] active:bg-black"
          >
            {step.action}
            <svg viewBox="0 0 16 12" className="h-[10px] w-[14px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M1 6h13M9.5 1.5 14 6l-4.5 4.5" />
            </svg>
          </button>
        )}
        {step.tags.length > 0 && (
          <div className={`flex flex-col items-start gap-1.5 ${step.kind === "rows" && step.label ? "mt-2.5" : "mt-3"}`}>
            {step.tags.map((tag) => (
              <span key={tag} className="px-2 py-[3px] text-[10px] font-medium" style={{ background: t.tag, color: t.tagText }}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function TempleTour() {
  const { d } = useLang();
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const mid = window.innerHeight * 0.55;
      let best = 0;
      let bestD = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - mid);
        if (dist < bestD) {
          bestD = dist;
          best = i;
        }
      });
      setStep(best);
      if (best !== 3) setConfirmed(false);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const pick = (rulerIndex: number) => {
    const target = refs.current[3 - rulerIndex];
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="how" className="relative">
      <div className="wrap">
        <div className="grid lg:grid-cols-2">
          {/* Sticky visual (desktop) */}
          <div className="order-1 lg:order-2">
            <div className="sticky top-[72px] z-20 hidden h-[calc(100svh-168px)] min-h-[440px] max-h-[860px] items-center lg:flex">
              <div className="relative h-full w-full" aria-hidden={false}>
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 lg:-ml-[65px] lg:w-[381px] xl:-ml-[72px] xl:w-[564px]">
                  <LayerStack step={step} assembled={step === 3 && confirmed} />
                </div>
                <Ruler labels={d.ruler} active={3 - step} onPick={pick} />
              </div>
            </div>
          </div>

          {/* Story steps */}
          <div className="order-2 lg:order-1">
            {d.tour.map((s, i) => {
              const t = TONES[s.tone] ?? TONES.mint;
              return (
                <article
                  key={s.no}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  className="flex min-h-[82svh] flex-col justify-center py-10 lg:min-h-[88svh] lg:py-16"
                >
                  {/* Mobile visual: same Blender layers, inline per step */}
                  <div className="mb-7 lg:hidden" aria-hidden>
                    <div className="relative mx-auto h-[42svh] max-h-[420px] min-h-[280px] w-full max-w-[420px]">
                      <LayerStack step={i} assembled={i === 3 && confirmed} />
                    </div>
                    <div className="mt-3 flex items-center justify-center gap-1.5">
                      {d.tour.map((x, j) => (
                        <span
                          key={x.no}
                          className="h-[3px] rounded-full transition-all duration-500"
                          style={{ width: j === i ? 22 : 10, background: TONES[x.tone]?.dot ?? "#86c596", opacity: j === i ? 1 : 0.35 }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="max-w-[440px]">
                    <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] text-muted">
                      <span className="inline-block h-[7px] w-[7px]" style={{ background: t.dot }} />
                      {s.no}
                    </div>
                    <h2 className="mt-4 text-[34px] font-medium leading-[1.04] tracking-[-0.035em] text-ink sm:text-[42px] lg:text-[46px]">
                      {s.title}
                    </h2>
                    <p className="mt-4 max-w-[400px] text-[14.5px] leading-[1.55] text-muted">{s.sub}</p>
                    <StepCard step={s} onConfirm={i === 3 ? () => setConfirmed(true) : undefined} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
