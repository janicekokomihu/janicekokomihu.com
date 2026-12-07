// 語系設定。要新增語言（例如日文），在 locales 加一個代碼，
// 再補一份字典與資料就好。
export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

// <html lang="..."> 要用標準的語言標籤：繁體中文是 zh-Hant
export const htmlLang: Record<Locale, string> = {
  zh: "zh-Hant",
  en: "en",
};
