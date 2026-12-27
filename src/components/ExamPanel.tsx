"use client";
import { Arrow, PixelIcon, useLang } from "./ui";

export default function ExamPanel() {
  const { d } = useLang();
  const p = d.panel;
  return (
    <section className="pb-20 pt-16 lg:pb-24 lg:pt-20">
      <div className="wrap">
        <div className="relative bg-dark text-white">
          {/* Notched tab */}
          <div
            className="absolute bottom-full left-0 flex h-[34px] w-[244px] items-center bg-dark pl-7 text-[10px] font-medium text-white/85"
            style={{ clipPath: "polygon(0 0, 80% 0, 100% 100%, 0 100%)" }}
          >
            {p.tab}
          </div>

          <div className="grid lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
            {/* Copy */}
            <div className="flex flex-col justify-center px-7 pb-10 pt-12 sm:px-10 lg:pb-16 lg:pl-10 lg:pt-20 lg:pr-4">
              <h2 className="text-[34px] font-medium leading-[1.08] tracking-[-0.035em] sm:text-[42px]">
                <span className="block text-white">{p.title1}</span>
                <span className="block text-[#9c9a91]">{p.title2}</span>
              </h2>
              <p className="mt-5 max-w-[330px] text-[14px] leading-[1.6] text-[#b8b6ad]">{p.body}</p>
              <a href="#cta" className="mt-7 inline-flex w-fit items-center gap-3 rounded-[2px] bg-[#cfe2e5] px-4 py-[11px] text-[12.5px] font-medium text-[#14140f] transition-colors hover:bg-[#e0eef0]">
                {p.cta}
                <Arrow />
              </a>
            </div>

            {/* 3 × 2 assurance grid */}
            <div className="px-5 pb-8 sm:px-8 lg:py-8 lg:pl-0 lg:pr-6">
              <div className="grid grid-cols-2 gap-px border border-[#3a3a34] bg-[#3a3a34] sm:grid-cols-3">
                {p.cells.map((c) => (
                  <div key={c.no} className="flex h-[186px] flex-col justify-between bg-dark p-4 lg:h-[206px]">
                    <span className="text-[9px] font-medium leading-none tracking-[0.06em] text-[#8c8a82]">{c.no}</span>
                    <PixelIcon name={c.icon} className="h-[52px] w-[52px] self-center text-[#e2dfd4] lg:h-[58px] lg:w-[58px]" />
                    <span className="max-w-[150px] text-[12.5px] leading-[1.3] text-white">{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
