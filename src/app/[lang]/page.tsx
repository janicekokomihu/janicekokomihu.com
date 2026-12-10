import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const { home, nav } = dict;

  // 站內導覽：每一頁的名稱 + 一行說明（說明沿用各頁自己的 description，不用另外寫）
  const pages = [
    { href: "/about", name: nav.about, desc: dict.about.blurb },
    { href: "/resume", name: nav.resume, desc: dict.resume.description },
    { href: "/photography", name: nav.photography, desc: dict.photography.description },
    { href: "/blog", name: nav.blog, desc: dict.blog.description },
    { href: "/contact", name: nav.contact, desc: dict.contact.description },
  ];

  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-6">
        <p className="text-sm text-foreground/60">{home.greeting}</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          {home.name}
          <span className="mt-2 block text-2xl font-normal text-foreground/70 sm:text-3xl">
            {home.nativeName}
          </span>
        </h1>
        <p className="max-w-xl text-lg leading-8 text-foreground/80">{home.intro}</p>
        <ul className="flex flex-col gap-1 text-foreground/70">
          <li>{home.location}</li>
          <li>{home.learning}</li>
        </ul>
      </section>

      <nav aria-label="Pages">
        <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
          {pages.map((p) => (
            <li key={p.href}>
              <Link
                href={`/${lang}${p.href}`}
                className="group flex items-baseline justify-between gap-6 py-4 hover:text-foreground/70"
              >
                <span className="text-lg font-semibold">{p.name}</span>
                <span className="hidden flex-1 text-sm text-foreground/60 sm:block">
                  {p.desc}
                </span>
                <span aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
