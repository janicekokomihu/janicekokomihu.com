import type { Locale } from "@/i18n/config";

// 聯絡資訊。要新增或修改，只改這個檔案就好。
// 網址與帳號各語言相同，只有 label / note 需要翻譯，所以拆成兩層：
// 先定義「共用的連結」，再各語言補上顯示文字。

export type ContactItem = {
  label: string; // 顯示的名稱，例如 "GitHub"
  value: string; // 顯示的文字，例如帳號或網址
  href: string; // 點下去要去哪裡
  note?: string; // 選填：一行說明
};

type Shared = { value: string; href: string };

const shared = {
  email: { value: "jani05ce@gmail.com", href: "mailto:jani05ce@gmail.com" },
  // tel: 要用國碼格式，手機點了才能直接撥號
  phone: { value: "0965-189391", href: "tel:+886965189391" },
  github: { value: "janicekokomihu", href: "https://github.com/janicekokomihu" },
  flickr: {
    value: "janicekokomihu",
    href: "https://www.flickr.com/people/janicekokomihu/",
  },
  spotify: {
    value: "囝仔麥供喂",
    href: "https://open.spotify.com/show/5KXBbRVc3pnyF1ys6999wa",
  },
} satisfies Record<string, Shared>;

// 其他頁面也會用到某個連結（例如關於頁的麥克風連到 Spotify），從這裡取
export const contactLinks = shared;

const text: Record<
  Locale,
  Record<keyof typeof shared, { label: string; note?: string }>
> = {
  zh: {
    email: { label: "Email", note: "最快找到我的方式" },
    phone: { label: "電話" },
    github: { label: "GitHub", note: "程式碼與專案" },
    flickr: { label: "Flickr", note: "攝影作品集" },
    spotify: { label: "Spotify", note: "Podcast" },
  },
  en: {
    email: { label: "Email", note: "The fastest way to reach me" },
    phone: { label: "Phone" },
    github: { label: "GitHub", note: "Code & projects" },
    flickr: { label: "Flickr", note: "Photography portfolio" },
    spotify: { label: "Spotify", note: "Podcast" },
  },
};

const order = ["email", "phone", "github", "flickr", "spotify"] as const;

export const getContactItems = (locale: Locale): ContactItem[] =>
  order.map((key) => ({ ...shared[key], ...text[locale][key] }));
