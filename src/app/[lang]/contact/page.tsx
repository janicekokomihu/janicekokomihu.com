import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RadioTuner from "@/components/contact/RadioTuner";
import { getContactItems } from "@/data/contact";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: (await getDictionary(lang)).contact.metaTitle };
}

export default async function ContactPage({
  params,
}: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { contact } = await getDictionary(lang);

  return (
    <RadioTuner
      title={contact.title}
      description={contact.description}
      items={getContactItems(lang)}
      text={contact.radio}
    />
  );
}
