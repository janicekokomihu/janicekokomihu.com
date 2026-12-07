import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PhotoGallery from "@/components/photography/PhotoGallery";
import { getRooms, photoText } from "@/data/photography";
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
    <PhotoGallery
      title={photography.title}
      description={photography.description}
      rooms={getRooms(lang)}
      text={photoText[lang]}
    />
  );
}
