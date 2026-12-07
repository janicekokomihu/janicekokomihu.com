import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, type Locale } from "@/i18n/config";

// 讀瀏覽器的 Accept-Language（例如 "zh-TW,zh;q=0.9,en;q=0.8"），
// 依偏好順序找第一個我們支援的語言；都沒有就用英文，
// 因為不是中文使用者的訪客，英文是最通用的選擇。
function getLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of preferred) {
    const base = tag.split("-")[0]; // "zh-tw" -> "zh"
    const match = locales.find((locale) => locale === base);
    if (match) return match;
  }
  return "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 網址已經有語系（/zh、/zh/about、/en/...）就不用處理
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  // 沒有語系：依訪客偏好導向，例如 /about -> /zh/about
  request.nextUrl.pathname = `/${getLocale(request)}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // 略過 Next.js 內部路徑，以及有副檔名的檔案（圖片、影片、favicon 等）
  matcher: ["/((?!_next|.*\\..*).*)"],
};
