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

const hand =
  "font-[family-name:'Bradley_Hand','Segoe_Print','Marker_Felt','Comic_Sans_MS',cursive]";

// 每疊書在桌面上的位置（百分比）與標籤位置
// popup：浮窗出現在桌子的哪一側（放在書堆的反方向，才不會蓋住它）
const stackSpots: Record<
  string,
  { left: number; top: number; rotate: string; label: { left: number; top: number }; popup: "left" | "right" }
> = {
  movie: { left: 24, top: 8, rotate: "-3deg", label: { left: 43, top: 18 }, popup: "right" },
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

// 攤開視窗裡每本書的傾斜角
const spreadRotate = ["-4deg", "3deg", "-2deg", "4deg", "-3deg", "2deg"];

export default function BookTable({
  title,
  description,
  categories,
  books,
  text,
}: Props) {
  // 三層：打開的書堆（大主題）→ 翻開的書 → 正在讀的篇章
  const [hoverCat, setHoverCat] = useState<string | null>(null);
  // 每疊書在「卡片」裡的實際位置（量出來的），用來放 2D 透明按鈕
  const cardRef = useRef<HTMLDivElement>(null);
  const stackRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [rects, setRects] = useState<
    Record<string, { x: number; y: number; w: number; h: number }>
  >({});
  const [openCat, setOpenCat] = useState<string | null>(null);
  const [openBook, setOpenBook] = useState<string | null>(null);
  const [openChapter, setOpenChapter] = useState<string | null>(null);

  const cat = categories.find((c) => c.id === openCat) ?? null;
  const catBooks = books.filter((b) => b.category === openCat);
  const book = catBooks.find((b) => b.id === openBook) ?? null;
  const chIndex = book ? book.chapters.findIndex((c) => c.id === openChapter) : -1;
  const chapter = book && chIndex >= 0 ? book.chapters[chIndex] : null;

  const close = () => {
    setOpenCat(null);
    setOpenBook(null);
    setOpenChapter(null);
  };
  // 返回上一層：篇章 → 目錄 → 這個主題的書 → 關閉
  const back = () => {
    if (openChapter) setOpenChapter(null);
    else if (openBook) setOpenBook(null);
    else close();
  };

  // 量測：3D 傾斜後的書堆在畫面上的位置。等掉落動畫結束再量，視窗大小改變時重量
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
    const t = window.setTimeout(measure, 1800);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // 按 Esc 關閉視窗
  useEffect(() => {
    if (!openCat) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenCat(null);
        setOpenBook(null);
        setOpenChapter(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openCat]);

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden rounded-3xl bg-[#2f2f2f] bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[length:28px_28px] px-4 pt-6 pb-20 text-white sm:px-8 ${hand}`}
    >
      <h1 className="sr-only">{title}</h1>
      <p className="text-center text-sm text-white/50">{description}</p>

      <div className="mx-auto -mt-4 w-[86%] max-w-3xl [perspective:1400px]">
        <div className="relative aspect-[16/10] w-full [transform:rotateX(48deg)] transform-3d">
          <div className="pointer-events-none absolute inset-0 rounded-md border-2 border-white/90" />
          <div className="pointer-events-none absolute top-full left-0 h-[7%] w-full origin-top [transform:rotateX(-90deg)] border-2 border-t-0 border-white/90" />
          {["left-[3%]", "right-[3%]"].map((pos) => (
            <div
              key={pos}
              className={`pointer-events-none absolute top-full ${pos} h-[34%] w-[4%] origin-top [transform:rotateX(-90deg)] border-2 border-t-0 border-white/90`}
            />
          ))}

          {categories.map((c, ci) => {
            const spot = stackSpots[c.id] ?? defaultSpot;
            const stack = books.filter((b) => b.category === c.id);
            return (
              <div key={c.id}>
                <div
                  style={{
                    left: `${spot.left}%`,
                    top: `${spot.top}%`,
                    animationDelay: `${300 + ci * 250}ms`,
                  }}
                  className="absolute aspect-[3/4] w-[17%] animate-[book-drop_700ms_cubic-bezier(.2,.8,.2,1)_both] transform-3d motion-reduce:animate-none"
                >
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
                          className={`absolute inset-0 block border-2 border-white shadow-[4px_4px_0_0_rgb(255_255_255/0.4)] ${
                            bi % 2 ? "bg-[#262626]" : "bg-[#1b1b1b]"
                          }`}
                        >
                          <span className="absolute inset-y-0 left-0 w-[14%] border-r-2 border-white bg-[repeating-linear-gradient(115deg,transparent_0_5px,rgb(255_255_255/0.7)_5px_6px)]" />
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{ left: `${spot.label.left}%`, top: `${spot.label.top}%` }}
                  className="pointer-events-none absolute flex animate-fade-up items-center gap-2 text-blue-400 [animation-delay:1400ms] motion-reduce:animate-none"
                >
                  <span className="text-2xl tracking-wider uppercase sm:text-3xl">
                    {c.name}
                  </span>
                  <span className="text-sm text-blue-300/70">{stack.length}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2D 透明按鈕：蓋在每疊書的實際位置上，負責 hover 與點擊 */}
      {categories.map((c) => {
        const r = rects[c.id];
        if (!r) return null;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => setOpenCat(c.id)}
            onMouseEnter={() => setHoverCat(c.id)}
            onMouseLeave={() => setHoverCat(null)}
            onFocus={() => setHoverCat(c.id)}
            onBlur={() => setHoverCat(null)}
            aria-label={`${c.name} (${books.filter((b) => b.category === c.id).length})`}
            style={{ left: r.x - 6, top: r.y - 14, width: r.w + 12, height: r.h + 20 }}
            className="absolute z-10 cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-yellow-300"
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
            className={`pointer-events-none absolute top-1/3 z-20 hidden w-44 rounded-sm border-2 border-yellow-300 bg-[#2f2f2f]/95 p-4 text-yellow-300 transition-all duration-300 sm:block sm:w-52 ${
              side === "left" ? "left-3" : "right-3"
            } ${hoverCat === c.id ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"} motion-reduce:transition-none`}
          >
            <p className="text-2xl tracking-wider uppercase">{c.name}</p>
            <ul className="mt-2 space-y-1 text-lg">
              {subs.map((b) => (
                <li key={b.id}>· {b.title}</li>
              ))}
            </ul>
          </div>
        );
      })}

      <p className="mt-6 text-center text-xs text-white/40">{text.hint}</p>

      {/* 彈窗：大主題的書 → 翻開的書 → 篇章 */}
      {cat && (
        <div
          className="fixed inset-0 z-50 flex animate-fade-up items-center justify-center bg-black/70 p-4 motion-reduce:animate-none"
          onClick={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={cat.name}
            onClick={(e) => e.stopPropagation()}
            className={`flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-white/80 bg-[#2f2f2f] text-white shadow-2xl ${hand}`}
          >
            <div className="relative flex items-center gap-2 border-b-2 border-white/30 px-4 py-3">
              <button
                type="button"
                onClick={close}
                aria-label={text.close}
                autoFocus
                className="relative z-10 h-3.5 w-3.5 rounded-full bg-red-500 hover:bg-red-400"
              />
              <span aria-hidden className="h-3.5 w-3.5 rounded-full bg-yellow-400" />
              <span aria-hidden className="h-3.5 w-3.5 rounded-full bg-green-500" />
              {(book || chapter) && (
                <button
                  type="button"
                  onClick={back}
                  className="relative z-10 ml-3 text-sm text-white/70 hover:text-white"
                >
                  ← {text.back}
                </button>
              )}
              <span className="pointer-events-none absolute inset-x-0 text-center text-xl tracking-wider text-blue-400 uppercase">
                {cat.name}
                {book && ` › ${book.title}`}
              </span>
            </div>

            {!book && (
              /* 第一層：這個大主題的書（子主題）攤開 */
              <div className="overflow-y-auto">
                <div className="flex flex-wrap items-center justify-center gap-6 p-8">
                  {catBooks.map((b, i) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setOpenBook(b.id)}
                      style={{
                        rotate: spreadRotate[i % spreadRotate.length],
                        animationDelay: `${i * 90}ms`,
                      }}
                      className="relative flex aspect-[3/4] w-40 animate-[book-spread_500ms_cubic-bezier(.2,.8,.2,1)_both] flex-col justify-between border-2 border-white bg-[#1b1b1b] p-3 pl-9 text-left shadow-[5px_5px_0_0_rgb(255_255_255/0.4)] transition-[translate,box-shadow] duration-200 hover:-translate-y-2 hover:shadow-[8px_8px_0_0_rgb(255_255_255/0.4)] motion-reduce:animate-none"
                    >
                      <span className="absolute inset-y-0 left-0 w-[14%] border-r-2 border-white bg-[repeating-linear-gradient(115deg,transparent_0_5px,rgb(255_255_255/0.7)_5px_6px)]" />
                      <span className="block w-full text-xl leading-snug">{b.title}</span>
                      <span className="block w-full font-mono text-[10px] text-white/50">
                        {b.chapters.length} {text.chapterUnit}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="pb-5 text-center text-sm text-white/40">{text.pickBook}</p>
              </div>
            )}

            {book && (
              /* 第二、三層：翻開的書。左頁 / 右頁，perspective 讓翻頁有立體感 */
              <div className="overflow-y-auto bg-[#242424] p-4 sm:p-8 [perspective:1800px]">
                <div className="mx-auto grid max-w-3xl overflow-hidden rounded-md shadow-[0_10px_0_0_rgb(255_255_255/0.15)] sm:grid-cols-2">
                  {/* 左頁 */}
                  <div
                    key={`l-${book.id}-${openChapter}`}
                    className="relative min-h-72 origin-right animate-[page-open-left_600ms_ease-out_both] bg-[#f4efe2] p-7 text-neutral-900 motion-reduce:animate-none sm:min-h-96 sm:border-r sm:border-neutral-400/60"
                  >
                    {chapter ? (
                      <>
                        <p className="font-mono text-xs text-neutral-500">
                          {book.title} · {text.page}
                          {chapter.page}
                        </p>
                        <h2 className="mt-6 text-4xl leading-tight italic">
                          {chapter.title}
                        </h2>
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
                    <span className="absolute bottom-3 left-4 font-mono text-[11px] text-neutral-500">
                      {chapter ? chapter.page : "i"}
                    </span>
                  </div>

                  {/* 右頁：目錄 或 篇章內容 */}
                  <div
                    key={`r-${book.id}-${openChapter}`}
                    className="relative min-h-72 origin-left animate-[page-turn-right_600ms_ease-out_both] bg-[#f7f3e8] p-7 text-neutral-900 motion-reduce:animate-none sm:min-h-96"
                  >
                    {chapter ? (
                      <>
                        {chapter.body.map((para, i) => (
                          <p key={i} className="mb-4 leading-8">
                            {para}
                          </p>
                        ))}
                        <p className="text-xs text-neutral-400">{text.sample}</p>
                        <div className="mt-6 flex flex-wrap gap-3 text-sm">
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
                                className="group flex w-full items-baseline gap-2 text-left text-xl hover:text-blue-700"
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
