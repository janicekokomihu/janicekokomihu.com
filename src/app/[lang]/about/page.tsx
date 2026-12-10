import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageIntro from "@/components/PageIntro";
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
  const { scan } = about;

  // 基本資料：左邊是項目、右邊是內容
  const facts = [
    { label: lang === "zh" ? "姓名" : "Name", value: `${about.bigName} · ${scan.nativeName}` },
    { label: scan.role, value: about.labels[1] },
    { label: scan.base, value: about.labels[2] },
    { label: scan.learning, value: scan.learningValue },
  ];
  // 延伸閱讀：連到站內其他頁，或外部的 Podcast
  const links = [
    { text: about.ctaResume, href: `/${lang}/resume`, external: false },
    { text: scan.camera.action, href: `/${lang}/photography`, external: false },
    { text: scan.mic.action, href: contactLinks.spotify.href, external: true },
  ];

  return (
    <div className="flex flex-col gap-10">
      <PageIntro title={about.metaTitle} description={about.headline} />

      <p className="max-w-xl leading-8 text-foreground/80">{about.blurb}</p>

      <dl className="divide-y divide-foreground/10 border-y border-foreground/10">
        {facts.map((f) => (
          <div key={f.label} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <dt className="text-sm text-foreground/60">{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="flex flex-col gap-2">
        {links.map((l) => (
          <li key={l.href}>
            {l.external ? (
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-foreground/70"
              >
                {l.text} ↗
              </a>
            ) : (
              <Link href={l.href} className="underline underline-offset-4 hover:text-foreground/70">
                {l.text} →
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
