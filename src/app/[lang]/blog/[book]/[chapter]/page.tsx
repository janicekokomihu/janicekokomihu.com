import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogText, books, categories } from "@/data/blog";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n";

// 建置時，把每個語言的每一篇文章都預先產生成靜態頁面
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    books[lang].flatMap((b) =>
      b.chapters.map((c) => ({ lang, book: b.id, chapter: c.id })),
    ),
  );
}

// 依網址找出這篇文章；找不到就回傳 null（呼叫的地方再顯示 404）
function find(lang: "zh" | "en", bookId: string, chapterId: string) {
  const book = books[lang].find((b) => b.id === bookId);
  const index = book ? book.chapters.findIndex((c) => c.id === chapterId) : -1;
  if (!book || index < 0) return null;
  return { book, index, chapter: book.chapters[index] };
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/blog/[book]/[chapter]">): Promise<Metadata> {
  const { lang, book, chapter } = await params;
  if (!hasLocale(lang)) notFound();
  const found = find(lang, book, chapter);
  if (!found) notFound();
  return { title: found.chapter.title };
}

export default async function ChapterPage({
  params,
}: PageProps<"/[lang]/blog/[book]/[chapter]">) {
  const { lang, book: bookId, chapter: chapterId } = await params;
  if (!hasLocale(lang)) notFound();
  const found = find(lang, bookId, chapterId);
  if (!found) notFound();
  const { book, index, chapter } = found;

  const { blog } = await getDictionary(lang);
  const text = blogText[lang];
  const category = categories[lang].find((c) => c.id === book.category);
  const prev = book.chapters[index - 1];
  const next = book.chapters[index + 1];

  return (
    <article className="flex flex-col gap-8">
      {/* 麵包屑：部落格 › 大主題 › 書 */}
      <nav aria-label="breadcrumb" className="text-sm text-foreground/60">
        <Link href={`/${lang}/blog`} className="hover:underline">
          {blog.title}
        </Link>
        {category && <span> › {category.name}</span>}
        <span> › {book.title}</span>
      </nav>

      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">{chapter.title}</h1>
        <p className="font-mono text-sm text-foreground/50">
          {text.page}
          {chapter.page}
        </p>
      </header>

      <div className="flex flex-col gap-4 leading-8 text-foreground/85">
        {chapter.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
        <p className="text-sm text-foreground/50">{text.sample}</p>
      </div>

      {/* 上一篇 / 目錄 / 下一篇 */}
      <nav
        aria-label="chapters"
        className="flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-4 text-sm"
      >
        {prev ? (
          <Link href={`/${lang}/blog/${book.id}/${prev.id}`} className="hover:underline">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        <Link href={`/${lang}/blog`} className="text-foreground/60 hover:underline">
          {text.toc}
        </Link>
        {next ? (
          <Link href={`/${lang}/blog/${book.id}/${next.id}`} className="hover:underline">
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
