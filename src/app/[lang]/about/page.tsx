import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: (await getDictionary(lang)).about.metaTitle };
}

export default async function AboutPage({
  params,
}: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { about } = await getDictionary(lang);

  return (
    // @container：讓裡面的 cqw 單位以這張卡片的寬度為準，超大字才會剛好貼滿
    <div className="@container relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-[#4a4639] p-6 text-white sm:p-8">
      {/* 頂部三個小標籤 */}
      <div className="animate-fade-up flex justify-between gap-4 text-xs text-white/70 motion-reduce:animate-none sm:text-sm">
        <span className="max-w-[30%]">{about.labels[0]}</span>
        <span className="max-w-[35%] text-right">{about.labels[1]}</span>
        <span className="max-w-[25%] text-right">{about.labels[2]}</span>
      </div>

      {/* 超大名字：字級用 cqw（容器寬度的百分比），逐字遮罩升起 */}
      <h1 className="-mx-2 overflow-hidden pb-[2cqw] text-[21cqw] font-medium leading-[0.9] tracking-[-0.05em] whitespace-nowrap">
        <span className="animate-reveal-up block motion-reduce:animate-none">
          {about.bigName}
        </span>
      </h1>

      {/* 圓角圖框：還沒有照片，先用會流動的漸層佔位；之後可換成 next/image */}
      <div className="animate-fade-up relative overflow-hidden rounded-[1.75rem] border-4 border-[#f4efe2] motion-reduce:animate-none [animation-delay:300ms]">
        <div className="animate-gradient min-h-80 bg-linear-to-br from-sky-900 via-indigo-800 to-emerald-700 bg-[length:200%_200%] motion-reduce:animate-none" />
        <div className="absolute inset-0 flex flex-col justify-between p-6">
          <h2 className="max-w-md text-2xl leading-tight font-medium sm:text-3xl">
            {about.headline}
          </h2>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/${lang}/resume`}
                className="group flex items-center gap-2 rounded-full bg-[#f4efe2] py-1.5 pr-1.5 pl-5 text-sm font-medium text-neutral-900"
              >
                {about.ctaResume}
                <span
                  aria-hidden
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
              <Link
                href={`/${lang}/photography`}
                className="rounded-full border border-white/50 px-5 py-2.5 text-sm transition-colors hover:bg-white/15"
              >
                {about.ctaPhotography}
              </Link>
            </div>
            <p className="max-w-xs text-xs leading-5 text-white/90 sm:text-sm">
              {about.blurb}
            </p>
          </div>
        </div>
      </div>

      {/* 底部：左小字、右膠囊標籤 */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-white/70">
        <span>{about.footnote}</span>
        <ul className="flex gap-2">
          {about.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/25 px-4 py-1.5 text-white"
            >
              • {tag}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
