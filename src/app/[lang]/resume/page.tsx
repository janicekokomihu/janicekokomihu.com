import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageIntro from "@/components/PageIntro";
import { resumeSections } from "@/data/resume";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/resume">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: (await getDictionary(lang)).resume.metaTitle };
}

export default async function ResumePage({
  params,
}: PageProps<"/[lang]/resume">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { resume } = await getDictionary(lang);
  const sections = resumeSections[lang];

  return (
    <div className="flex flex-col gap-12">
      <div className="animate-fade-up motion-reduce:animate-none">
        <PageIntro title={resume.title} description={resume.description} />
      </div>

      {sections.map((section, i) => (
        <section
          key={section.heading}
          // 每個區塊依序進場
          style={{ animationDelay: `${150 + i * 100}ms` }}
          className="animate-fade-up motion-reduce:animate-none"
        >
          <h2 className="border-b border-foreground/10 pb-2 text-xl font-semibold tracking-tight">
            {section.heading}
          </h2>
          <ul className="mt-2 divide-y divide-foreground/5">
            {section.items.map((item) => (
              // 手機上時間在上、內容在下；寬螢幕改成左右兩欄
              <li
                key={`${item.period}-${item.title}`}
                className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
              >
                <span className="text-sm text-foreground/60">
                  {item.period}
                </span>
                <div>
                  <p className="font-medium">{item.title}</p>
                  {item.role && (
                    <p className="mt-0.5 text-foreground/70">{item.role}</p>
                  )}
                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm underline underline-offset-4 hover:text-foreground/70"
                    >
                      {item.linkLabel} ↗
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
