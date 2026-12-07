import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageIntro from "@/components/PageIntro";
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
  const items = getContactItems(lang);

  return (
    <div className="flex flex-col gap-10">
      <div className="animate-fade-up motion-reduce:animate-none">
        <PageIntro title={contact.title} description={contact.description} />
      </div>

      <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
        {items.map((item, i) => (
          <li
            key={item.label}
            style={{ animationDelay: `${150 + i * 100}ms` }}
            className="animate-fade-up motion-reduce:animate-none"
          >
            <a
              href={item.href}
              // 只有網站連結開新分頁；mailto:/tel: 交給信箱或撥號程式處理
              {...(item.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-foreground/70"
            >
              <span>
                <span className="block text-sm text-foreground/60">
                  {item.label}
                  {item.note && ` · ${item.note}`}
                </span>
                <span className="mt-0.5 block text-xl font-semibold">
                  {item.value}
                </span>
              </span>
              <span
                aria-hidden
                className="text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
