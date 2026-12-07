import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/zh";

// 用動態 import：只會載入「這個語言」的字典，另一份不會被打包進來。
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  zh: () => import("./dictionaries/zh").then((m) => m.default),
  en: () => import("./dictionaries/en").then((m) => m.default),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
