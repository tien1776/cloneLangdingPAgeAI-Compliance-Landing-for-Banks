"use client";
import { useLang } from "./ui";

export default function Timeline() {
  const { d } = useLang();
  const t = d.timeline;
  return (
    <section className="py-16 lg:py-24">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div className="max-w-[430px]">
            <p className="eyebrow text-muted">{t.eyebrow}</p>
            <h2 className="mt-5 text-[clamp(30px,3vw,40px)] font-medium leading-[1.1] tracking-[-0.035em]">
              <span className="text-muted">{t.a}</span>
              <span className="text-ink">{t.b}</span>
            </h2>
            <p className="mt-4 text-[14.5px] text-muted">{t.sub}</p>
          </div>

          <div className="w-full lg:ml-auto lg:max-w-[600px]">
            {/* Legend */}
            <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-ink/85">
              <span className="inline-flex items-center gap-2">
                <span className="h-[9px] w-[9px] bg-[#d5d1c6]" />
                {t.legend[0]}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-[9px] w-[9px] bg-[#a493ee]" />
                {t.legend[1]}
              </span>
            </div>

            {/* Hours × minutes grid */}
            <div className="grid grid-cols-[52px_repeat(6,minmax(0,1fr))] gap-x-[7px] gap-y-[7px]">
              {t.hours.map((hour, r) => (
                <div key={hour} className="contents">
                  <span className="self-center whitespace-nowrap pr-1 text-right text-[8.5px] font-medium uppercase tracking-[0.12em] text-muted">{hour}</span>
                  {t.mins.map((_, c) => (
                    <div
                      key={c}
                      className={`relative h-[54px] sm:h-[62px] ${
                        r === 0 && c === 0
                          ? "bg-lav"
                          : "tile-dots bg-[#efede4]"
                      }`}
                    >
                      {r === 0 && c === 0 && (
                        <span className="absolute bottom-[6px] left-[7px] text-[7.5px] font-medium uppercase leading-none tracking-[0.08em] text-ink/80">{t.tile}</span>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Minute axis */}
            <div className="mt-[7px] grid grid-cols-[52px_repeat(6,minmax(0,1fr))] gap-x-[7px] border-t border-line pt-2">
              <span />
              {t.mins.map((m) => (
                <span key={m} className="text-[8.5px] font-medium uppercase leading-none tracking-[0.1em] text-muted">{m}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
