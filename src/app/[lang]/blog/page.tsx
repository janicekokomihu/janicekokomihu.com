import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageIntro from "@/components/PageIntro";
import { blogText, books, categories } from "@/data/blog";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: (await getDictionary(lang)).blog.metaTitle };
}

export default async function BlogPage({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { blog } = await getDictionary(lang);
  const text = blogText[lang];

  return (
    <div className="flex flex-col gap-12">
      <PageIntro title={blog.title} description={blog.description} />
      <p className="-mt-8 text-sm text-foreground/50">{text.sample}</p>

      {/* 大主題 → 書（子主題）→ 篇章（文章），就像一本書的目錄 */}
      {categories[lang].map((cat) => (
        <section key={cat.id}>
          <h2 className="border-b border-foreground/10 pb-2 text-xl font-semibold tracking-tight">
            {cat.name}
          </h2>

          <div className="mt-4 flex flex-col gap-8">
            {books[lang]
              .filter((b) => b.category === cat.id)
              .map((book) => (
                <article key={book.id}>
                  <h3 className="text-lg font-medium">{book.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-foreground/70">{book.preface}</p>
                  <ol className="mt-3 divide-y divide-foreground/5">
                    {book.chapters.map((ch) => (
                      <li key={ch.id}>
                        <Link
                          href={`/${lang}/blog/${book.id}/${ch.id}`}
                          className="flex items-baseline justify-between gap-4 py-2 hover:text-foreground/70"
                        >
                          <span className="underline-offset-4 hover:underline">{ch.title}</span>
                          <span className="font-mono text-sm text-foreground/50">
                            {text.page}
                            {ch.page}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
