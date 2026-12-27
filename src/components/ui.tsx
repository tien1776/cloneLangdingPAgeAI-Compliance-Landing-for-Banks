"use client";
import { createContext, useContext } from "react";
import { dicts, type Dict, type Lang } from "@/i18n";

export type LangCtxType = { lang: Lang; d: Dict };
export const LangCtx = createContext<LangCtxType>({ lang: "en", d: dicts.en });
export const useLang = () => useContext(LangCtx);

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 12" className={`inline-block h-[10px] w-[14px] shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M1 6h13M9.5 1.5 14 6l-4.5 4.5" />
    </svg>
  );
}

/** Tree-in-circle emblem used in the logo, footer seal. */
export function TreeMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="20" cy="20" r="17.4" />
      <path d="M20 32.5V15" />
      <path d="M20 24.5 14 20M20 24.5l6-4.5M20 20l-5.2-5M20 20l5.2-5M20 17v-5" />
      <path d="M13.5 12.6c1.8-2.7 4.2-4 6.5-4s4.7 1.3 6.5 4" />
      <path d="M11.2 18.6c1.9.8 3.6.6 4.6-.2M28.8 18.6c-1.9.8-3.6.6-4.6-.2M15.5 29.4c1.3-.8 2.7-1.8 4.5-2.6M24.5 29.4c-1.3-.8-2.7-1.8-4.5-2.6" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-ink ${className}`}>
      <TreeMark className="h-[30px] w-[30px]" />
      <span className="font-serif text-[27px] font-semibold leading-none tracking-[-0.02em]">Hickory</span>
    </span>
  );
}

const ICONS: Record<string, string[]> = {
  badge: [
    "..#.#.#.#.#..", ".###########.", ".#.........#.", "#.....#.....#", "#....#.#....#", "#...#####...#", "#..#..#..#..#",
    "#.....#.....#", "#...........#", ".#.........#.", ".#.........#.", "..#.......#..", "...#######...",
  ],
  cloud: [
    ".............", ".....####....", "...##....##..", "..#........#.", ".#..........#", "#...........#", "#...........#",
    "#...........#", ".#.........#.", "..#########..", ".............", ".............", ".............",
  ],
  clipboard: [
    "..#########..", "..#.......#..", "###.......###", "#...........#", "#..#######..#", "#..#.....#..#", "#..#.#.#.#..#",
    "#..#.....#..#", "#..#.#.#.#..#", "#..#######..#", "#...........#", "#...........#", ".###########.",
  ],
  lock: [
    "....#####....", "...#.....#...", "...#.....#...", "...#.....#...", "...#######...", "..#########..", "..#.......#..",
    "..#...#...#..", "..#...#...#..", "..#...#...#..", "..#.......#..", "..#########..", ".............",
  ],
  card: [
    ".............", ".###########.", ".#.........#.", ".#.........#.", ".###########.", ".#.........#.", ".#..##.....#.",
    ".#.........#.", ".#..####...#.", ".#.........#.", ".###########.", ".............", ".............",
  ],
  shield: [
    ".###########.", "#...........#", "#...........#", "#...........#", "#...........#", ".#.........#.", ".#.........#.",
    "..#.......#..", "...#.....#...", "....#...#....", ".....#.#.....", "......#......", ".............",
  ],
};

/** Pixel-dot icon from a 13x13 bitmap. */
export function PixelIcon({ name, className = "" }: { name: string; className?: string }) {
  const rows = ICONS[name] ?? ICONS.shield;
  const dots: { x: number; y: number }[] = [];
  rows.forEach((r, y) => [...r].forEach((ch, x) => ch === "#" && dots.push({ x, y })));
  return (
    <svg viewBox="0 0 13 13" className={className} aria-hidden>
      {dots.map((p, i) => (
        <circle key={i} cx={p.x + 0.5} cy={p.y + 0.5} r="0.37" fill="currentColor" opacity={Math.round((0.62 + 0.38 * Math.abs(Math.sin(p.x * 1.7 + p.y * 0.9))) * 1000) / 1000} />
      ))}
    </svg>
  );
}

const RULER_POS = [10, 37, 59, 86];
/** Vertical progress ruler with four stage labels (top = Your approval). */
export function Ruler({ labels, active, onPick, className = "" }: { labels: string[]; active: number; onPick?: (i: number) => void; className?: string }) {
  const tickCount = 37;
  return (
    <div className={`pointer-events-none absolute inset-y-0 right-0 w-[172px] select-none sm:w-[200px] lg:-right-14 ${className}`}>
      <div className="absolute bottom-[9%] left-[40px] top-[9%] w-px bg-[#c9c1ee]">
        {Array.from({ length: tickCount }).map((_, i) => (
          <span key={i} className={`absolute left-0 h-px -translate-x-1/2 bg-[#c9c1ee] ${i % 4 === 0 ? "w-2.5" : "w-1.5"}`} style={{ top: `${(i / (tickCount - 1)) * 100}%` }} />
        ))}
        {labels.map((l, i) => {
          const on = i === active;
          // Before the tour starts the top stage stays unlabelled, as in the reference hero.
          if (i === 0 && active < 0) return null;
          return (
            <div key={l} className="absolute left-0 flex -translate-y-1/2 items-center" style={{ top: `${RULER_POS[i]}%` }}>
              <span className={`absolute right-full mr-1.5 h-px transition-all duration-500 ${on ? "w-[72px] bg-[#a99ce4]" : "w-[40px] bg-[#d6d0f1] opacity-70"}`} />
              {on && <span className="absolute right-full mr-[72px] h-[5px] w-[5px] rounded-full bg-[#8f83df]" />}
              {on && <span className="absolute -left-[2.5px] top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8f83df]" />}
              <button
                type="button"
                tabIndex={onPick ? 0 : -1}
                aria-current={on ? "step" : undefined}
                onClick={() => onPick?.(i)}
                className={`relative ml-2 whitespace-nowrap transition-colors ${onPick ? "pointer-events-auto cursor-pointer" : "pointer-events-none"} ${
                  on
                    ? "rounded-[2px] bg-lav px-1.5 py-[5px] text-[10px] font-semibold uppercase leading-none tracking-[0.12em] text-ink"
                    : "ml-3.5 text-[10px] font-medium uppercase leading-none tracking-[0.14em] text-[#9b9891] hover:text-ink"
                }`}
              >
                {on && l.length <= 11 && (
                  <span className="pointer-events-none absolute left-1/2 top-1/2 h-[42px] w-[calc(100%+32px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c2b6ef]" />
                )}
                {on && (
                  <svg viewBox="0 0 14 18" className="pointer-events-none absolute -bottom-3.5 left-[58%] h-[15px] w-[12px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]" aria-hidden>
                    <path d="M1 1l10 9-4.6.9 2.4 5-2.3 1-2.4-5L1 15z" fill="#141414" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                )}
                {l}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Halftone dot-matrix tree for the footer. */
export function DotTree({ className = "" }: { className?: string }) {
  const cells: { x: number; y: number; r: number; o: number }[] = [];
  const cols = 30, rows = 34, step = 9;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = i * step, y = j * step;
      const cx = 135, cy = 118;
      const d = Math.hypot((x - cx) * 0.94, y - cy);
      const edge = 108 + 14 * Math.sin(i * 0.7) * Math.cos(j * 0.5) + 8 * Math.sin((i + j) * 0.4);
      const inCanopy = d < edge;
      const trunk = Math.abs(x - cx) < 7 && y > 170 && y < 300;
      if (!inCanopy && !trunk) continue;
      const fall = inCanopy ? 1 - Math.max(0, d - 46) / (edge - 46 + 1) : 0.55;
      const r = inCanopy ? 1.2 + 2.9 * fall : 1.6 + 1.1 * Math.sin(j * 1.3);
      const r3 = +r.toFixed(3);
      cells.push({ x, y, r: r3, o: +(0.34 + 0.56 * fall).toFixed(3) });
    }
  }
  return (
    <svg viewBox="0 0 262 300" className={className} aria-hidden preserveAspectRatio="xMidYMid slice">
      {cells.map((c, i) => <circle key={i} cx={c.x + 4} cy={c.y + 4} r={c.r} fill="#b9b7a0" opacity={c.o} />)}
    </svg>
  );
}

/** Halftone dot-matrix foliage for the footer right column. */
export function DotLeaves({ className = "" }: { className?: string }) {
  const cells: { x: number; y: number; r: number; o: number }[] = [];
  const step = 9;
  const leaf = (px: number, py: number, rx: number, ry: number, rot: number) =>
    ((x: number, y: number) => {
      const dx = x - px, dy = y - py, a = (rot * Math.PI) / 180;
      const u = (dx * Math.cos(a) + dy * Math.sin(a)) / rx, v = (-dx * Math.sin(a) + dy * Math.cos(a)) / ry;
      return u * u + v * v;
    });
  const shapes = [leaf(150, 92, 74, 34, -24), leaf(88, 190, 70, 30, 18), leaf(190, 220, 64, 30, -38), leaf(120, 275, 84, 34, 8)];
  for (let j = 0; j < 34; j++) {
    for (let i = 0; i < 30; i++) {
      const x = i * step, y = j * step;
      let best = 1;
      for (const s of shapes) best = Math.min(best, s(x, y));
      const inStem = Math.abs(x - 140) < 47 && y > 250 && y < 306;
      if (best > 1 && !inStem) continue;
      const fall = best > 1 ? 0.3 : 1 - Math.min(1, best);
      cells.push({ x, y, r: +(1.1 + 2.7 * fall).toFixed(3), o: +(0.3 + 0.5 * fall).toFixed(3) });
    }
  }
  return (
    <svg viewBox="0 0 262 300" className={className} aria-hidden preserveAspectRatio="xMidYMid slice">
      {cells.map((c, i) => <circle key={i} cx={c.x + 4} cy={c.y + 4} r={c.r} fill="#b9b7a0" opacity={c.o} />)}
    </svg>
  );
}

/** Small bordered square with two-digit index, as used on cards. */
export function NumTag({ n, light = false }: { n: string; light?: boolean }) {
  return (
    <span className={`inline-grid h-[18px] w-[22px] place-items-center border text-[9px] font-semibold leading-none ${light ? "border-white/45 text-white" : "border-ink/25 text-ink"}`}>{n}</span>
  );
}
