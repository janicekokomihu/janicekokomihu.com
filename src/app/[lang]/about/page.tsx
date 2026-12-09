import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirrorRoom from "@/components/about/MirrorRoom";
import { contactLinks } from "@/data/contact";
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

  return <MirrorRoom lang={lang} about={about} spotifyHref={contactLinks.spotify.href} />;
}
