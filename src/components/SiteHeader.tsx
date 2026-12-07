import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/zh";
import LanguageSwitcher from "./LanguageSwitcher";

// 導覽列的項目都集中在這個陣列。
// 之後新增頁面（例如 /about），在這裡加一行，再到字典補上對應的名稱。
const navItems = [
  { href: "", key: "home" },
  { href: "/about", key: "about" },
  { href: "/resume", key: "resume" },
  { href: "/photography", key: "photography" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

export default function SiteHeader({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  return (
    <header className="border-b border-foreground/10">
      <nav className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
        <Link href={`/${lang}`} className="font-semibold tracking-tight">
          Janice Kokomi Hu
        </Link>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={`/${lang}${item.href}`}
                  className="text-foreground/70 transition-colors hover:text-foreground"
                >
                  {dict.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
          <LanguageSwitcher
            current={lang}
            ariaLabel={dict.languageSwitcher.label}
          />
        </div>
      </nav>
    </header>
  );
}
