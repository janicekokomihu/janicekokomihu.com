"use client";

import { useState } from "react";
import type { Post } from "@/data/blog";
import { DocIcon, FolderIcon } from "./Icons";

type Props = {
  categories: { id: string; name: string }[];
  posts: Post[];
  body: string;
  text: {
    sidebar: string;
    name: string;
    date: string;
    items: string; // 樣板，例如「{n} 個項目」，{n} 由這裡換成數字
    empty: string;
    pick: string;
  };
};

// 模仿 macOS Finder：左邊 sidebar（主題）、中間檔案列表、右邊預覽
export default function BlogFinder({
  categories,
  posts,
  body,
  text,
}: Props) {
  // useState：記住「目前選的主題」和「目前選的文章」，改變時畫面會重新渲染
  const [catId, setCatId] = useState(categories[0].id);
  const [postId, setPostId] = useState<string | null>(null);

  const cat = categories.find((c) => c.id === catId) ?? categories[0];
  const files = posts.filter((p) => p.category === cat.id);
  const selected = files.find((p) => p.id === postId) ?? null;

  return (
    <div className="relative z-10 mx-auto my-4 flex w-[min(94%,56rem)] flex-1 flex-col overflow-hidden rounded-xl bg-white/90 shadow-2xl ring-1 ring-black/10 backdrop-blur-xl">
      {/* 標題列 */}
      <div className="relative flex items-center gap-2 border-b border-black/10 bg-neutral-200/80 px-4 py-2.5">
        <span aria-hidden className="h-3 w-3 rounded-full bg-red-500" />
        <span aria-hidden className="h-3 w-3 rounded-full bg-yellow-400" />
        <span aria-hidden className="h-3 w-3 rounded-full bg-green-500" />
        <span className="pointer-events-none absolute inset-x-0 text-center text-sm font-medium text-neutral-700">
          {cat.name}
        </span>
        <span className="ml-auto text-xs text-neutral-500">
          {text.items.replace("{n}", String(files.length))}
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
        {/* Sidebar：主題選單 */}
        <nav
          aria-label={text.sidebar}
          className="shrink-0 bg-neutral-200/60 p-3 sm:w-48"
        >
          <p className="px-2 pb-1 text-[11px] font-semibold text-neutral-500">
            {text.sidebar}
          </p>
          <ul className="flex gap-1 sm:flex-col">
            {categories.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => {
                    setCatId(c.id);
                    setPostId(null);
                  }}
                  aria-current={c.id === cat.id ? "page" : undefined}
                  className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-neutral-800 ${
                    c.id === cat.id ? "bg-black/10 font-medium" : "hover:bg-black/5"
                  }`}
                >
                  <FolderIcon className="h-4 w-5 shrink-0" />
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* 檔案列表 */}
        <div className="min-w-0 flex-1 bg-white/70">
          <div className="grid grid-cols-[1fr_7rem] border-b border-black/10 px-4 py-1.5 text-xs text-neutral-500">
            <span>{text.name}</span>
            <span>{text.date}</span>
          </div>
          {files.length === 0 ? (
            <p className="p-6 text-sm text-neutral-500">{text.empty}</p>
          ) : (
            <ul>
              {files.map((p, i) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setPostId(p.id)}
                    className={`grid w-full grid-cols-[1fr_7rem] items-center px-4 py-1.5 text-left text-sm ${
                      p.id === postId
                        ? "bg-blue-600 text-white"
                        : i % 2
                          ? "bg-black/[0.03] text-neutral-900"
                          : "text-neutral-900"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <DocIcon className="h-5 w-4 shrink-0" />
                      {p.title}
                    </span>
                    <span className={p.id === postId ? "text-white/80" : "text-neutral-500"}>
                      {p.date}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* 預覽窗格 */}
        <aside className="max-h-96 overflow-y-auto border-t border-black/10 bg-white/60 p-5 sm:max-h-none sm:w-72 sm:border-t-0 sm:border-l">
          {selected ? (
            <div className="text-neutral-900">
              <DocIcon className="mx-auto h-16 w-14" />
              <p className="mt-3 font-mono text-xs text-neutral-500">
                {selected.id} · {selected.date}
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight">
                {selected.title}
              </h2>
              <p className="mt-3 text-sm leading-6">{selected.excerpt}</p>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{body}</p>
            </div>
          ) : (
            <p className="mt-10 text-center text-sm text-neutral-400">
              {text.pick}
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
