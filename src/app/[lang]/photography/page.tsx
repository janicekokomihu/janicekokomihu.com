import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageIntro from "@/components/PageIntro";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/photography">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: (await getDictionary(lang)).photography.metaTitle };
}

export default async function PhotographyPage({
  params,
}: PageProps<"/[lang]/photography">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { photography } = await getDictionary(lang);

  return (
    <PageIntro title={photography.title} description={photography.description} />
  );
}
