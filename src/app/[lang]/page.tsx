import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { home } = await getDictionary(lang);

  return (
    <section className="flex flex-col gap-6">
      <p className="text-sm text-foreground/60">{home.greeting}</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        {home.name}
        <span className="mt-2 block text-2xl font-normal text-foreground/70 sm:text-3xl">
          {home.nativeName}
        </span>
      </h1>
      <p className="max-w-xl text-lg leading-8 text-foreground/80">
        {home.intro}
      </p>
      <ul className="flex flex-col gap-1 text-foreground/70">
        <li>{home.location}</li>
        <li>{home.learning}</li>
      </ul>
    </section>
  );
}
