// 聯絡資訊。要新增或修改，只改這個檔案就好。
// 目前只放本來就公開的連結。

export type ContactItem = {
  label: string; // 顯示的名稱，例如 "GitHub"
  value: string; // 顯示的文字，例如帳號或網址
  href: string; // 點下去要去哪裡
  note?: string; // 選填：一行說明
};

export const contactItems: ContactItem[] = [
  {
    label: "Email",
    value: "jani05ce@gmail.com",
    href: "mailto:jani05ce@gmail.com",
    note: "最快找到我的方式",
  },
  {
    label: "電話",
    value: "0965-189391",
    href: "tel:+886965189391", // tel: 要用國碼格式，手機點了才能直接撥號
  },
  {
    label: "GitHub",
    value: "janicekokomihu",
    href: "https://github.com/janicekokomihu",
    note: "程式碼與專案",
  },
  {
    label: "Flickr",
    value: "janicekokomihu",
    href: "https://www.flickr.com/people/janicekokomihu/",
    note: "攝影作品集",
  },
  {
    label: "Spotify",
    value: "囝仔麥供喂",
    href: "https://open.spotify.com/show/5KXBbRVc3pnyF1ys6999wa",
    note: "Podcast",
  },
];
