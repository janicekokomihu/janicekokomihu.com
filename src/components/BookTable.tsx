"use client";

import { useEffect, useRef, useState } from "react";
import type { Book } from "@/data/blog";

type Category = { id: string; name: string };
type Props = {
  title: string;
  description: string;
  categories: Category[];
  books: Book[];
  text: {
    hint: string;
    close: string;
    back: string;
    preface: string;
    toc: string;
    pickBook: string;
    chapterUnit: string;
    page: string;
    prev: string;
    next: string;
    sample: string;
  };
};

// ───────────── 夢核房間的設計常數 ─────────────

// 柔軟的襯線體當內文，圓體當標題
const serif =
  "font-[family-name:'Iowan_Old_Style','Palatino','Noto_Serif_TC',Georgia,serif]";
const rounded =
  "font-[family-name:ui-rounded,'Hiragino_Maru_Gothic_ProN','Noto_Sans_TC',system-ui,sans-serif]";
const rose = "text-[#f9b9ad]";
const glowText = "[text-shadow:0_0_22px_rgb(255_150_130/0.55)]";

// 每個大主題的布面封面顏色（完整 class 名稱，Tailwind 才抓得到）
const covers: Record<string, string> = {
  personal: "from-[#d79aab] to-[#b0708a]",
  research: "from-[#93b09e] to-[#5f7a69]",
  travel: "from-[#dfbc7d] to-[#b38b4a]",
  movie: "from-[#a897cd] to-[#76679f]",
};
const defaultCover = covers.personal;

// 桌布：奶油底 + 彩色紙屑（多層圓點，間距不同看起來像隨機撒的）
const confettiBg = [
  "radial-gradient(circle at 20% 30%, #f29bb4 0 3px, transparent 3.5px)",
  "radial-gradient(circle at 70% 60%, #9fd8c4 0 2.5px, transparent 3px)",
  "radial-gradient(circle at 40% 80%, #f6d36b 0 3px, transparent 3.5px)",
  "radial-gradient(circle at 85% 20%, #9ab8ee 0 2.5px, transparent 3px)",
  "linear-gradient(135deg, #f5ecdc, #eadfc9)",
].join(",");
const confettiSize = "53px 47px,61px 43px,71px 59px,37px 67px,100% 100%";
// 桌布的皺褶：幾道很淡的明暗直條
const folds =
  "repeating-linear-gradient(100deg, transparent 0 90px, rgb(110 80 60/0.07) 90px 94px, rgb(255 255 255/0.16) 94px 120px, transparent 120px 190px)";

// 背景柔焦光斑
const bokeh = [
  { l: 4, t: 14, s: 130, c: "rgb(255 190 110/0.35)", d: 0 },
  { l: 78, t: 10, s: 160, c: "rgb(255 150 170/0.28)", d: 2 },
  { l: 58, t: 50, s: 100, c: "rgb(255 220 150/0.22)", d: 4 },
  { l: 0, t: 60, s: 150, c: "rgb(190 150 255/0.22)", d: 1 },
  { l: 88, t: 62, s: 110, c: "rgb(255 190 110/0.3)", d: 3 },
];

// 空氣中飄浮的塵埃光點（位置用公式算，不用隨機數，避免伺服器與瀏覽器畫面不一致）
const motes = Array.from({ length: 22 }, (_, i) => ({
  l: (i * 37 + 11) % 100,
  t: 30 + ((i * 53) % 60),
  s: 2 + (i % 3),
  d: (i * 0.9) % 11,
  dur: 9 + (i % 5) * 2,
}));

// 牆上的一串小燈：5 段下垂的弧線，每段 3 顆燈泡
const bulbs = Array.from({ length: 5 }, (_, a) =>
  [
    [50, 32.5],
    [100, 40],
    [150, 32.5],
  ].map(([x, y]) => [a * 200 + x, y]),
).flat();

// 膠片顆粒（內嵌 SVG 當背景）
const grain =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")";

// 每疊書在桌面上的位置（百分比）與標籤位置；popup 是浮窗出現的一側（放在書堆的反方向）
const stackSpots: Record<
  string,
  {
    left: number;
    top: number;
    rotate: string;
    label: { left: number; top: number };
    popup: "left" | "right";
  }
> = {
  movie: { left: 24, top: 8, rotate: "-3deg", label: { left: 25, top: -2 }, popup: "right" },
  research: { left: 58, top: 8, rotate: "2deg", label: { left: 77, top: 28 }, popup: "left" },
  personal: { left: 6, top: 54, rotate: "-2deg", label: { left: 2, top: 42 }, popup: "right" },
  travel: { left: 54, top: 56, rotate: "3deg", label: { left: 68, top: 96 }, popup: "left" },
};
const defaultSpot = stackSpots.research;

// 書堆裡每本書的小偏移與旋轉，讓它看起來是隨手疊的
const jitter = [
  { x: 0, y: 0, r: 0 },
  { x: 4, y: -3, r: 3 },
  { x: -3, y: -5, r: -2 },
  { x: 3, y: -8, r: 2 },
  { x: -2, y: -10, r: -3 },
];

// 攤開時每本書的傾斜角
const spreadRotate = ["-4deg", "3deg", "-2deg", "4deg", "-3deg", "2deg"];

// 桌上站立的蠟燭：用 rotateX(-90deg) 從桌面「立起來」
function Candle({ left, bottom, delay }: { left: number; bottom: number; delay: number }) {
  return (
    <div
      aria-hidden
      style={{ left: `${left}%`, bottom: `${bottom}%` }}
      className="pointer-events-none absolute h-[26%] w-[2.2%] origin-bottom [transform:rotateX(-90deg)]"
    >
      <span className="absolute inset-0 rounded-sm bg-gradient-to-r from-[#e6d8bd] via-[#fbf3e1] to-[#d6c4a2]" />
      <span
        style={{ animationDelay: `${delay}ms` }}
        className="absolute -top-[46%] left-1/2 h-[50%] w-[120%] -translate-x-1/2 animate-[flame_1.6s_ease-in-out_infinite] rounded-full bg-[radial-gradient(ellipse_at_50%_72%,#fffbe0_0_18%,#ffd36b_40%,#ff9a3c_62%,transparent_76%)] blur-[0.5px] motion-reduce:animate-none"
      />
      <span
        style={{ animationDelay: `${delay}ms` }}
        className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 animate-[glow_2.4s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgb(255_190_110/0.6),transparent_62%)] mix-blend-screen motion-reduce:animate-none"
      />
    </div>
  );
}

// 桌上平放的圓形小物（盤子、水果）
function Disc({
  left,
  top,
  size,
  bg,
}: {
  left: number;
  top: number;
  size: number;
  bg: string;
}) {
  return (
    <span
      aria-hidden
      style={{ left: `${left}%`, top: `${top}%`, width: `${size}%`, aspectRatio: "1", background: bg }}
      className="pointer-events-none absolute rounded-full shadow-[2px_5px_7px_rgb(0_0_0/0.4)]"
    />
  );
}

export default function BookTable({
  title,
  description,
  categories,
  books,
  text,
}: Props) {
  const [hoverCat, setHoverCat] = useState<string | null>(null);
  // 每疊書在「卡片」裡的實際位置（量出來的），用來放 2D 透明按鈕
  const cardRef = useRef<HTMLDivElement>(null);
  const stackRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const triggerRef = useRef<HTMLElement | null>(null); // 開彈窗的按鈕，關閉後把焦點還給它
  const [rects, setRects] = useState<
    Record<string, { x: number; y: number; w: number; h: number }>
  >({});
  // 三層：打開的書堆（大主題）→ 翻開的書 → 正在讀的篇章
  const [openCat, setOpenCat] = useState<string | null>(null);
  const [openBook, setOpenBook] = useState<string | null>(null);
  const [openChapter, setOpenChapter] = useState<string | null>(null);

  const cat = categories.find((c) => c.id === openCat) ?? null;
  const catBooks = books.filter((b) => b.category === openCat);
  const book = catBooks.find((b) => b.id === openBook) ?? null;
  const chIndex = book ? book.chapters.findIndex((c) => c.id === openChapter) : -1;
  const chapter = book && chIndex >= 0 ? book.chapters[chIndex] : null;

  const openStack = (id: string, el: HTMLElement) => {
    triggerRef.current = el;
    setOpenCat(id);
  };
  const close = () => {
    setOpenCat(null);
    setOpenBook(null);
    setOpenChapter(null);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  };
  // 返回上一層：篇章 → 目錄 → 這個主題的書 → 關閉
  const back = () => {
    if (openChapter) setOpenChapter(null);
    else if (openBook) setOpenBook(null);
    else close();
  };

  // 量測：3D 傾斜後的書堆在畫面上的位置。掉落動畫結束後量，視窗大小改變時重量
  useEffect(() => {
    const measure = () => {
      const card = cardRef.current?.getBoundingClientRect();
      if (!card) return;
      const next: typeof rects = {};
      for (const [id, el] of Object.entries(stackRefs.current)) {
        if (!el) continue;
        const r = el.getBoundingClientRect();
        next[id] = { x: r.x - card.x, y: r.y - card.y, w: r.width, h: r.height };
      }
      setRects(next);
    };
    const t = window.setTimeout(measure, 1500);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // 彈窗開著時：鎖住背景捲動
  useEffect(() => {
    if (!openCat) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [openCat]);

  // 鍵盤：Esc 關閉；讀篇章時 ← → 換篇（沒有依賴陣列＝每次畫面更新都重新綁定，永遠拿到最新狀態）
  useEffect(() => {
    if (!openCat) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (!book || !chapter) return;
      if (e.key === "ArrowLeft" && chIndex > 0)
        setOpenChapter(book.chapters[chIndex - 1].id);
      if (e.key === "ArrowRight" && chIndex < book.chapters.length - 1)
        setOpenChapter(book.chapters[chIndex + 1].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // 滑鼠移動：更新「跟著游標的柔光」與背景視差（直接改 CSS 變數，不重新渲染）
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    e.currentTarget.style.setProperty("--px", x.toFixed(3));
    e.currentTarget.style.setProperty("--py", y.toFixed(3));
    e.currentTarget.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  };

  const countOf = (id: string) => books.filter((b) => b.category === id).length;
  // 讓卡片比文字欄寬（接近滿版），但不用 transform，才不會影響彈窗的 fixed 定位
  const wide = "min(calc(100vw - 2rem), 68rem)";

  return (
    <div
      ref={cardRef}
      data-dream-page
      onPointerMove={onPointerMove}
      style={
        {
          width: wide,
          marginLeft: `calc(50% - ${wide} / 2)`,
          "--px": 0.5,
          "--py": 0.4,
          "--mx": "50%",
          "--my": "40%",
        } as React.CSSProperties
      }
      className={`relative overflow-hidden rounded-3xl bg-[#1a1210] px-4 pt-6 pb-14 text-[#f7e9dc] sm:px-8 ${serif}`}
    >
      {/* ── 背景層（隨滑鼠做微小視差）：燭光暖色、粉紫霧氣、光斑、塵埃 ── */}
      <div
        aria-hidden
        style={{ translate: "calc((var(--px) - 0.5) * -34px) calc((var(--py) - 0.5) * -22px)" }}
        className="pointer-events-none absolute -inset-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_25%,rgb(255_170_90/0.30),transparent_45%),radial-gradient(ellipse_at_80%_20%,rgb(255_150_170/0.22),transparent_45%),radial-gradient(ellipse_at_50%_100%,rgb(120_80_160/0.35),transparent_55%),linear-gradient(180deg,#261813,#120c0b)]" />
        {/* 木牆直紋 */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgb(0_0_0/0.12)_0_2px,transparent_2px_46px)] opacity-60" />
        {bokeh.map((b, i) => (
          <span
            key={i}
            style={{ left: `${b.l}%`, top: `${b.t}%`, width: b.s, height: b.s, background: b.c, animationDelay: `${b.d}s` }}
            className="absolute animate-[bokeh-drift_9s_ease-in-out_infinite_alternate] rounded-full blur-2xl motion-reduce:animate-none"
          />
        ))}
        {motes.map((m, i) => (
          <span
            key={i}
            style={{ left: `${m.l}%`, top: `${m.t}%`, width: m.s, height: m.s, animationDelay: `${m.d}s`, animationDuration: `${m.dur}s` }}
            className="absolute animate-[mote_12s_linear_infinite] rounded-full bg-[#ffe6b8] blur-[0.5px] motion-reduce:hidden"
          />
        ))}
      </div>

      {/* 牆上的一串小燈 */}
      <svg
        aria-hidden
        viewBox="0 0 1000 80"
        className="pointer-events-none absolute inset-x-0 top-0 w-full"
      >
        <defs>
          <radialGradient id="bulb">
            <stop offset="0" stopColor="#fff3d0" />
            <stop offset="0.35" stopColor="#ffc46b" stopOpacity="0.8" />
            <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M0 10 Q100 70 200 10 Q300 70 400 10 Q500 70 600 10 Q700 70 800 10 Q900 70 1000 10"
          fill="none"
          stroke="#3a2a22"
          strokeWidth="1.5"
        />
        {bulbs.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y + 4}
            r="11"
            fill="url(#bulb)"
            style={{ animationDelay: `${(i * 0.37) % 3}s` }}
            className="animate-[twinkle_3s_ease-in-out_infinite] motion-reduce:animate-none"
          />
        ))}
      </svg>

      {/* ── 標題 ── */}
      <h1 className="sr-only">{title}</h1>
      <div className="relative z-[1] pt-8 text-center">
        <p className="text-xs tracking-[0.35em] text-[#f9b9ad]/70 uppercase">{title}</p>
        <p
          className={`mx-auto mt-2 max-w-lg text-2xl leading-snug font-bold sm:text-4xl ${rose} ${rounded} ${glowText}`}
        >
          {description}
        </p>
      </div>

      {/* ── 桌子 ── */}
      <div className="relative z-[1] mx-auto mt-4 w-full max-w-4xl [perspective:1500px] sm:w-[82%]">
        {/* 蠟燭在整個畫面上的暖光（2D，疊在桌面上） */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[6%] left-[47%] z-[2] h-96 w-96 -translate-x-1/2 animate-[glow_2.6s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgb(255_190_110/0.4),transparent_62%)] mix-blend-screen motion-reduce:animate-none"
        />
        <div className="relative aspect-[16/10] w-full [transform:rotateX(48deg)] transform-3d">
          {/* 桌布：奶油色 + 紙屑 + 皺褶 + 布紋，再疊暖光與邊緣暗角 */}
          <div
            style={{ backgroundImage: confettiBg, backgroundSize: confettiSize }}
            className="pointer-events-none absolute inset-0 rounded-md shadow-[0_40px_70px_rgb(0_0_0/0.65)]"
          >
            <div style={{ backgroundImage: folds }} className="absolute inset-0 rounded-md" />
            <div
              style={{ backgroundImage: grain }}
              className="absolute inset-0 rounded-md opacity-[0.12] mix-blend-multiply"
            />
            <div className="absolute inset-0 rounded-md bg-[radial-gradient(circle_at_46%_44%,rgb(255_196_110/0.5),transparent_40%),radial-gradient(ellipse_at_center,transparent_40%,rgb(50_25_20/0.6)_100%)]" />
          </div>
          {/* 垂下來的桌布前緣 */}
          <div className="pointer-events-none absolute top-full left-0 h-[10%] w-full origin-top rounded-b-3xl bg-gradient-to-b from-[#e3d6bd] to-[#a99877] [transform:rotateX(-90deg)]" />

          {/* 桌上的小物 */}
          <Disc left={34} top={60} size={13} bg="radial-gradient(circle,#fffaf0 52%,#e4d8c2 58%,#fffaf0 68%)" />
          <Disc left={28} top={46} size={3.4} bg="radial-gradient(circle at 35% 30%,#a66fb0,#4a2a58 75%)" />
          <Disc left={47} top={72} size={3.6} bg="radial-gradient(circle at 35% 30%,#d6e08a,#7f8f3c 75%)" />
          <Disc left={80} top={64} size={4} bg="radial-gradient(circle at 35% 30%,#ffc08a,#e0703c 75%)" />
          <Disc left={82} top={26} size={3} bg="radial-gradient(circle at 35% 30%,#8a5a6a,#2c1520 75%)" />
          <Candle left={44} bottom={52} delay={0} />
          <Candle left={50.5} bottom={58} delay={500} />

          {categories.map((c, ci) => {
            const spot = stackSpots[c.id] ?? defaultSpot;
            const stack = books.filter((b) => b.category === c.id);
            const cover = covers[c.id] ?? defaultCover;
            return (
              <div key={c.id}>
                <div
                  style={{
                    left: `${spot.left}%`,
                    top: `${spot.top}%`,
                    animationDelay: `${200 + ci * 150}ms`,
                  }}
                  className="absolute aspect-[3/4] w-[17%] animate-[book-drop_700ms_cubic-bezier(.2,.8,.2,1)_both] transform-3d motion-reduce:animate-none"
                >
                  {/* 貼在桌面的接觸陰影（滑過時書浮起，陰影會擴散） */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute -inset-1 rounded-md bg-black/55 blur-md transition-transform duration-300 ${
                      hoverCat === c.id ? "scale-110" : ""
                    }`}
                  />
                  {/* 視覺上的書堆：不接收滑鼠，由外面的 2D 按鈕負責互動 */}
                  <div
                    aria-hidden
                    ref={(el) => {
                      stackRefs.current[c.id] = el;
                    }}
                    style={{ rotate: spot.rotate }}
                    className={`pointer-events-none absolute inset-0 transition-[translate] duration-300 transform-3d motion-reduce:transition-none ${
                      hoverCat === c.id ? "translate-z-6" : ""
                    }`}
                  >
                    {stack.slice(0, 5).map((b, bi) => {
                      const j = jitter[bi];
                      return (
                        <span
                          key={b.id}
                          style={{
                            translate: `${j.x}px ${j.y}px ${bi * 14}px`,
                            rotate: `${j.r}deg`,
                          }}
                          className={`absolute inset-0 block overflow-hidden rounded-[3px] bg-gradient-to-br ${cover} shadow-[3px_3px_0_0_#f1e7d3,6px_8px_12px_rgb(0_0_0/0.55)] ring-1 ring-black/20 ring-inset ${
                            bi % 2 ? "brightness-90" : ""
                          }`}
                        >
                          {/* 布面光澤與布紋 */}
                          <span className="absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.22),transparent_45%)]" />
                          <span
                            style={{ backgroundImage: grain }}
                            className="absolute inset-0 opacity-25 mix-blend-multiply"
                          />
                          {/* 書背與燙金框 */}
                          <span className="absolute inset-y-0 left-0 w-[11%] border-r border-[#f4e3b5]/60 bg-black/15" />
                          <span className="absolute inset-[8%] left-[19%] rounded-[2px] border border-[#f4e3b5]/55" />
                          {/* 書名標籤 */}
                          <span className="absolute inset-x-[27%] top-[18%] flex h-[24%] items-center justify-center rounded-[2px] bg-[#f6ecd6]/90 px-0.5 text-center text-[9px] leading-tight text-[#5a3b2e]">
                            {b.title}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{ left: `${spot.label.left}%`, top: `${spot.label.top}%` }}
                  className={`pointer-events-none absolute flex animate-fade-up items-center gap-2 rounded-full bg-[#2a1b18]/80 px-3 py-0.5 whitespace-nowrap ${rose} ${rounded} [text-shadow:0_0_14px_rgb(255_150_130/0.7)] [animation-delay:1000ms] motion-reduce:animate-none`}
                >
                  <span className="text-xl font-bold tracking-wide sm:text-2xl">{c.name}</span>
                  <span className="text-sm opacity-70">{stack.length}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2D 透明按鈕：蓋在每疊書的實際位置上，負責 hover、點擊與鍵盤 */}
      {categories.map((c) => {
        const r = rects[c.id];
        if (!r) return null;
        return (
          <button
            key={c.id}
            type="button"
            onClick={(e) => openStack(c.id, e.currentTarget)}
            onMouseEnter={() => setHoverCat(c.id)}
            onMouseLeave={() => setHoverCat(null)}
            onFocus={() => setHoverCat(c.id)}
            onBlur={() => setHoverCat(null)}
            aria-label={`${c.name} (${countOf(c.id)})`}
            style={{ left: r.x - 6, top: r.y - 14, width: r.w + 12, height: r.h + 20 }}
            className="absolute z-10 cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-[#f9b9ad]"
          />
        );
      })}

      {/* 滑鼠移到書堆上時自動出現的浮窗：列出這個大主題的子主題 */}
      {categories.map((c) => {
        const side = (stackSpots[c.id] ?? defaultSpot).popup;
        const subs = books.filter((b) => b.category === c.id);
        return (
          <div
            key={c.id}
            aria-hidden
            className={`pointer-events-none absolute top-1/3 z-20 hidden w-44 rounded-2xl border border-[#f9b9ad]/50 bg-[#2a1b18]/80 p-4 text-[#f9d5c8] shadow-[0_0_40px_rgb(255_150_120/0.25)] backdrop-blur-md transition-all duration-300 sm:block sm:w-52 ${
              side === "left" ? "left-6" : "right-6"
            } ${hoverCat === c.id ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"} motion-reduce:transition-none`}
          >
            <p className={`text-xl font-bold ${rose} ${rounded}`}>{c.name}</p>
            <ul className="mt-2 space-y-1 text-base">
              {subs.map((b) => (
                <li key={b.id}>· {b.title}</li>
              ))}
            </ul>
          </div>
        );
      })}

      {/* 主題快捷鈕：手機、觸控、鍵盤都能直接選，不必瞄準桌上的書堆 */}
      <div className="relative z-[6] mt-6 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={(e) => openStack(c.id, e.currentTarget)}
            onMouseEnter={() => setHoverCat(c.id)}
            onMouseLeave={() => setHoverCat(null)}
            className={`cursor-pointer rounded-full border border-[#f9b9ad]/40 bg-[#2a1b18]/60 px-4 py-1.5 text-sm backdrop-blur-sm transition-colors hover:bg-[#f9b9ad]/20 focus-visible:outline-2 focus-visible:outline-[#f9b9ad] ${rose} ${rounded}`}
          >
            {c.name} <span className="opacity-60">{countOf(c.id)}</span>
          </button>
        ))}
      </div>
      <p className="relative z-[6] mt-4 text-center text-xs text-[#f7e9dc]/55">
        ✦ {text.hint}
      </p>
      <p className="relative z-[6] mt-1 text-center text-[11px] text-[#f7e9dc]/35">
        {text.sample}
      </p>

      {/* ── 最上層：跟著游標的柔光、暗角、膠片顆粒（都不擋滑鼠） ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(circle_240px_at_var(--mx)_var(--my),rgb(255_226_180/0.16),transparent)] mix-blend-screen"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(10_5_5/0.6)_100%)]"
      />
      <div
        aria-hidden
        style={{ backgroundImage: grain }}
        className="pointer-events-none absolute inset-0 z-[5] opacity-[0.16] mix-blend-overlay"
      />

      {/* ── 彈窗：大主題的書 → 翻開的書 → 篇章 ── */}
      {cat && (
        <div
          className="fixed inset-0 z-50 flex animate-fade-up items-center justify-center bg-[radial-gradient(ellipse_at_center,rgb(60_30_25/0.85),rgb(12_8_7/0.95))] p-3 backdrop-blur-sm motion-reduce:animate-none sm:p-6"
          onClick={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={cat.name}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[1.75rem] border border-[#f9b9ad]/30 bg-gradient-to-b from-[#2e1d19] to-[#1d1210] text-[#f7e9dc] shadow-[0_0_90px_rgb(255_150_120/0.22)] ${serif}`}
          >
            <div
              aria-hidden
              style={{ backgroundImage: grain }}
              className="pointer-events-none absolute inset-0 opacity-[0.1] mix-blend-overlay"
            />

            {/* 頂部：返回 + 麵包屑（每一層都能點回去）+ 關閉 */}
            <div className="relative flex items-center gap-3 border-b border-[#f9b9ad]/20 px-4 py-3">
              {(book || chapter) && (
                <button
                  type="button"
                  onClick={back}
                  aria-label={text.back}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#f9b9ad]/30 text-[#f9b9ad] transition-colors hover:bg-[#f9b9ad]/15"
                >
                  ←
                </button>
              )}
              <nav
                aria-label="breadcrumb"
                className={`flex min-w-0 flex-1 items-center gap-2 overflow-hidden text-base ${rose} ${rounded}`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpenBook(null);
                    setOpenChapter(null);
                  }}
                  className={`shrink-0 font-bold hover:underline ${!book ? "" : "opacity-70"}`}
                >
                  {cat.name}
                </button>
                {book && (
                  <>
                    <span aria-hidden className="opacity-40">›</span>
                    <button
                      type="button"
                      onClick={() => setOpenChapter(null)}
                      className={`truncate hover:underline ${chapter ? "opacity-70" : "font-bold"}`}
                    >
                      {book.title}
                    </button>
                  </>
                )}
                {chapter && (
                  <>
                    <span aria-hidden className="opacity-40">›</span>
                    <span className="truncate font-bold">{chapter.title}</span>
                  </>
                )}
              </nav>
              <button
                type="button"
                onClick={close}
                aria-label={text.close}
                autoFocus
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#f9b9ad]/30 text-lg text-[#f9b9ad] transition-colors hover:bg-[#f9b9ad]/15"
              >
                ×
              </button>
            </div>

            {!book && (
              /* 第一層：這個大主題的書（子主題）攤開 */
              <div className="relative overflow-y-auto">
                <div className="flex flex-wrap items-center justify-center gap-7 p-8">
                  {catBooks.map((b, i) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setOpenBook(b.id)}
                      style={{
                        rotate: spreadRotate[i % spreadRotate.length],
                        animationDelay: `${i * 90}ms`,
                      }}
                      className={`group relative flex aspect-[3/4] w-40 animate-[book-spread_500ms_cubic-bezier(.2,.8,.2,1)_both] cursor-pointer flex-col justify-between overflow-hidden rounded-[3px] bg-gradient-to-br ${covers[cat.id] ?? defaultCover} p-3 pl-9 text-left text-[#fff4e0] shadow-[4px_4px_0_0_#f1e7d3,8px_10px_16px_rgb(0_0_0/0.5)] ring-1 ring-black/20 ring-inset transition-[translate,box-shadow] duration-200 hover:-translate-y-2 focus-visible:-translate-y-2 motion-reduce:animate-none`}
                    >
                      <span className="absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.22),transparent_45%)]" />
                      <span className="absolute inset-y-0 left-0 w-[11%] border-r border-[#f4e3b5]/60 bg-black/15" />
                      <span className="absolute inset-[7%] left-[19%] rounded-[2px] border border-[#f4e3b5]/45" />
                      <span className="relative block w-full text-xl leading-snug">{b.title}</span>
                      <span className="relative block w-full font-mono text-[10px] text-white/70">
                        {b.chapters.length} {text.chapterUnit}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="pb-6 text-center text-sm text-[#f7e9dc]/50">{text.pickBook}</p>
              </div>
            )}

            {book && (
              /* 第二、三層：翻開的書。左頁 / 右頁，perspective 讓翻頁有立體感 */
              <div className="relative overflow-y-auto bg-[#1b110f] p-3 sm:p-8 [perspective:1800px]">
                <div className="mx-auto grid max-w-3xl overflow-hidden rounded-md shadow-[0_14px_0_0_rgb(255_255_255/0.08),0_30px_60px_rgb(0_0_0/0.6)] sm:grid-cols-2">
                  {/* 左頁（書脊處加陰影、紙面加紙紋） */}
                  <div
                    key={`l-${book.id}-${openChapter}`}
                    className="relative min-h-72 origin-right animate-[page-open-left_600ms_ease-out_both] bg-[#f4efe2] bg-[linear-gradient(to_left,rgb(90_60_40/0.22),transparent_16%)] p-7 text-neutral-900 motion-reduce:animate-none sm:min-h-[26rem]"
                  >
                    <span
                      aria-hidden
                      style={{ backgroundImage: grain }}
                      className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply"
                    />
                    <div className="relative">
                      {chapter ? (
                        <>
                          <p className="font-mono text-xs text-neutral-500">
                            {book.title} · {text.page}
                            {chapter.page}
                          </p>
                          <h2 className="mt-6 text-4xl leading-tight italic">{chapter.title}</h2>
                        </>
                      ) : (
                        <>
                          <p className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
                            {text.preface}
                          </p>
                          <h2 className="mt-3 text-4xl italic">{book.title}</h2>
                          <p className="mt-5 leading-8">{book.preface}</p>
                        </>
                      )}
                    </div>
                    <span className="absolute bottom-3 left-4 font-mono text-[11px] text-neutral-500">
                      {chapter ? chapter.page : "i"}
                    </span>
                  </div>

                  {/* 右頁：目錄 或 篇章內容 */}
                  <div
                    key={`r-${book.id}-${openChapter}`}
                    className="relative min-h-72 origin-left animate-[page-turn-right_600ms_ease-out_both] bg-[#f7f3e8] bg-[linear-gradient(to_right,rgb(90_60_40/0.22),transparent_16%)] p-7 text-neutral-900 motion-reduce:animate-none sm:min-h-[26rem]"
                  >
                    <span
                      aria-hidden
                      style={{ backgroundImage: grain }}
                      className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply"
                    />
                    <div className="relative">
                      {chapter ? (
                        <>
                          {chapter.body.map((para, i) => (
                            <p key={i} className="mb-4 leading-8">
                              {para}
                            </p>
                          ))}
                          <p className="text-xs text-neutral-400">{text.sample}</p>
                          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
                            <button
                              type="button"
                              onClick={() => setOpenChapter(null)}
                              className="rounded-full border border-neutral-500 px-3 py-1 hover:bg-neutral-900 hover:text-white"
                            >
                              {text.toc}
                            </button>
                            {chIndex > 0 && (
                              <button
                                type="button"
                                onClick={() => setOpenChapter(book.chapters[chIndex - 1].id)}
                                className="rounded-full border border-neutral-500 px-3 py-1 hover:bg-neutral-900 hover:text-white"
                              >
                                ← {text.prev}
                              </button>
                            )}
                            {chIndex < book.chapters.length - 1 && (
                              <button
                                type="button"
                                onClick={() => setOpenChapter(book.chapters[chIndex + 1].id)}
                                className="rounded-full border border-neutral-500 px-3 py-1 hover:bg-neutral-900 hover:text-white"
                              >
                                {text.next} →
                              </button>
                            )}
                          </div>
                          {/* 篇章進度點 */}
                          <div className="mt-6 flex items-center gap-1.5" aria-hidden>
                            {book.chapters.map((c, i) => (
                              <span
                                key={c.id}
                                className={`h-1.5 rounded-full transition-all ${
                                  i === chIndex ? "w-6 bg-neutral-700" : "w-1.5 bg-neutral-400/60"
                                }`}
                              />
                            ))}
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
                            {text.toc}
                          </p>
                          <ul className="mt-6 space-y-4">
                            {book.chapters.map((c) => (
                              <li key={c.id}>
                                <button
                                  type="button"
                                  onClick={() => setOpenChapter(c.id)}
                                  className="group flex w-full cursor-pointer items-baseline gap-2 text-left text-xl transition-colors hover:text-rose-700"
                                >
                                  <span className="group-hover:underline">{c.title}</span>
                                  <span
                                    aria-hidden
                                    className="flex-1 translate-y-[-4px] border-b-2 border-dotted border-neutral-400"
                                  />
                                  <span className="font-mono text-sm">
                                    {text.page}
                                    {c.page}
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </div>
                    <span className="absolute right-4 bottom-3 font-mono text-[11px] text-neutral-500">
                      {chapter ? chapter.page + 1 : "ii"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
