import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BookTable from "@/components/BookTable";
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

  return (
    <BookTable
      title={blog.title}
      description={blog.description}
      categories={categories[lang]}
      books={books[lang]}
      text={blogText[lang]}
    />
  );
}
