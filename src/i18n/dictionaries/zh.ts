// 中文字典：這份是「標準」，英文字典（en.ts）必須擁有完全相同的欄位。
const zh = {
  site: {
    title: "Janice Kokomi Hu 胡心菱",
    description: "Janice Kokomi Hu 的個人網站",
  },
  nav: {
    home: "首頁",
    about: "關於",
    resume: "履歷",
    photography: "攝影",
    blog: "部落格",
    contact: "聯絡",
  },
  languageSwitcher: { label: "切換語言" },
  footer: { copyright: "© Janice Kokomi Hu" },
  home: {
    greeting: "你好，我是",
    name: "Janice Kokomi Hu",
    nativeName: "胡心菱",
    intro:
      "目前正在學習軟體開發，這裡是我的個人網站，會慢慢記錄我學到的東西。",
    location: "📍 Taiwan",
    learning: "🌱 正在學：Git · GitHub · Next.js",
  },
  about: {
    metaTitle: "關於我",
    bigName: "Janice Hu",
    labels: ["個人網站", "藝術學生 × 學習中的開發者", "Taiwan"],
    headline: "把好奇心，做成真正可以逛的網站。",
    blurb: "我是胡心菱，成大工管系學生。喜歡攝影、田野與社會參與，現在一步一步學著寫程式。",
    ctaResume: "看我的履歷",
    ctaPhotography: "看攝影作品",
    footnote: "正在學：Git · GitHub · Next.js",
    tags: ["攝影", "臺灣", "Podcast"],
  },
  resume: {
    metaTitle: "履歷",
    title: "履歷",
    description: "學歷、經歷與技能。",
  },
  photography: {
    metaTitle: "攝影",
    title: "攝影",
    description: "戴上鏡片走進走廊：每扇門是一個攝影系列。（照片整理中）",
  },
  blog: {
    metaTitle: "部落格",
    title: "部落格",
    description: "這裡之後會放我的文章與學習筆記。（施工中）",
  },
  contact: {
    metaTitle: "聯絡資訊",
    title: "聯絡資訊",
    description: "想聊聊或合作，可以從這些地方找到我。",
  },
};

export type Dictionary = typeof zh;
export default zh;
