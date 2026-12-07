"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

// 為什麼是 Client Component（上面的 "use client"）：
// 要用 usePathname() 知道「現在在哪一頁」，才能切換語言後留在同一頁，
// 例如 /zh/resume 按 EN 會去 /en/resume，而不是跳回首頁。
// 這個 hook 只能在 Client Component 使用。
const labels: Record<Locale, string> = { zh: "中文", en: "EN" };

export default function LanguageSwitcher({
  current,
  ariaLabel,
}: {
  current: Locale;
  ariaLabel: string;
}) {
  const pathname = usePathname(); // 例如 "/zh/resume"
  // 去掉開頭的語系，剩下 "/resume"（首頁就是空字串）
  const rest = pathname.replace(/^\/(zh|en)/, "");

  return (
    <div role="group" aria-label={ariaLabel} className="flex gap-2 text-sm">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}${rest}`}
          aria-current={locale === current ? "true" : undefined}
          className={
            locale === current
              ? "font-semibold underline underline-offset-4"
              : "text-foreground/60 transition-colors hover:text-foreground"
          }
        >
          {labels[locale]}
        </Link>
      ))}
    </div>
  );
}
