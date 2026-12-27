"use client";
import { useEffect, useState } from "react";
import { useLang } from "./ui";

function Handle({ pos }: { pos: string }) {
  return <span className={`pointer-events-none absolute h-[7px] w-[7px] border border-[#8f7fe0] bg-lav ${pos}`} aria-hidden />;
}

export default function PutToWork() {
  const { d } = useLang();
  const words = d.put.words;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % words.length), 2200);
    return () => window.clearInterval(id);
  }, [words.length]);

  const next = [1, 2, 3].map((k) => words[(active + k) % words.length]);

  return (
    <section className="py-20 lg:py-28">
      <div className="wrap">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          {/* Cycling headline */}
          <div aria-live="off" className="text-[clamp(34px,3.6vw,52px)]">
            <p className="font-medium leading-[1.05] tracking-[-0.04em] text-ink">
              <span className="block">{d.put.line1}</span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-[0.24em]">
                <span className="text-muted">{d.put.line2}</span>
                <span className="relative inline-block align-baseline">
                  <span
                    key={active}
                    className="relative inline-block px-[0.04em] py-[0.02em] leading-[1.05] text-ink"
                    style={{ animation: "putWord 520ms cubic-bezier(.22,.7,.2,1) both" }}
                  >
                    <span className="absolute inset-y-0 left-0 w-[0.11em] bg-lav" aria-hidden />
                    <span className="absolute inset-y-0 right-0 left-[0.11em] bg-lav/45" aria-hidden />
                    <span className="relative">{words[active]}</span>
                  </span>
                  <span
                    key={`next-${active}`}
                    className="pointer-events-none absolute left-[0.1em] top-full flex w-max flex-col text-[0.56em]"
                    style={{ animation: "putNext 520ms cubic-bezier(.22,.7,.2,1) both" }}
                    aria-hidden
                  >
                    {next.map((w, k) => (
                      <span key={w} className="font-medium leading-[1.08] tracking-[-0.035em] text-ink" style={{ opacity: [0.36, 0.2, 0.09][k] }}>
                        {w}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </p>
            {/* Reserve room for the fading words stacked under the active one */}
            <div className="h-[1.85em]" aria-hidden />
          </div>

          {/* Framed copy */}
          <div className="relative border border-ink/12 px-6 py-8 sm:px-9 sm:py-10">
            <Handle pos="-left-[4px] -top-[4px]" />
            <Handle pos="-right-[4px] -top-[4px]" />
            <Handle pos="-bottom-[4px] -left-[4px]" />
            <Handle pos="-bottom-[4px] -right-[4px]" />
            <p className="max-w-[420px] text-[17px] leading-[1.6] text-muted">
              <span className="text-ink">{d.put.p1a}</span>
              {d.put.p1b}
            </p>
            <p className="mt-5 max-w-[420px] text-[15px] leading-[1.65] text-muted">
              {d.put.p2a}{" "}
              <span className="border-b border-lav bg-lav/35 px-[2px] text-ink">{d.put.p2b}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
