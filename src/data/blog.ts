import type { Locale } from "@/i18n/config";

// 結構：大主題（category）→ 書（book，子主題）→ 篇章（chapter，一篇文章）
// 內容目前都是「示範用」，之後換成真正的文章。

export type Chapter = {
  id: string;
  title: string;
  page: number; // 目錄上顯示的頁碼
  body: string[]; // 每個字串是一個段落
};

export type Book = {
  id: string;
  category: string; // 所屬大主題的 id
  title: string;
  preface: string; // 前言
  chapters: Chapter[];
};

// 暫時給 BlogFinder（上一版、目前沒用到的元件）用的型別，之後那個檔案刪掉就可以移除
export type Post = {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
};

export const categories: Record<Locale, { id: string; name: string }[]> = {
  zh: [
    { id: "personal", name: "個人" },
    { id: "research", name: "研究" },
    { id: "travel", name: "旅行" },
    { id: "movie", name: "電影" },
  ],
  en: [
    { id: "personal", name: "Personal" },
    { id: "research", name: "Research" },
    { id: "travel", name: "Travel" },
    { id: "movie", name: "Movie" },
  ],
};

// 示範段落（真文章寫好之前，每個篇章先放這些）
const sample: Record<Locale, string[]> = {
  zh: [
    "這裡會放這一篇的完整內容。（示範內容，施工中）",
    "排版是書本的右頁：一段一段往下讀，讀完可以回到目錄，或翻到下一篇。",
  ],
  en: [
    "The full text of this chapter will go here. (Sample content, work in progress)",
    "It is set as the right-hand page of a book: read down the page, then go back to the contents or turn to the next chapter.",
  ],
};

const ch = (locale: Locale, id: string, title: string, page: number): Chapter => ({
  id,
  title,
  page,
  body: sample[locale],
});

export const books: Record<Locale, Book[]> = {
  zh: [
    {
      id: "learn-code",
      category: "personal",
      title: "學寫程式",
      preface: "從零開始學 Git、GitHub 與 Next.js 的紀錄。每一章都是一個卡關又解開的瞬間。",
      chapters: [
        ch("zh", "first-deploy", "第一次部署網站", 5),
        ch("zh", "git-notes", "Git 學習筆記", 12),
        ch("zh", "future-me", "寫給未來的自己", 20),
      ],
    },
    {
      id: "gap-years",
      category: "personal",
      title: "間隔年手記",
      preface: "停下來的那兩年，我去了哪裡、遇見誰、學到什麼。",
      chapters: [
        ch("zh", "why-stop", "為什麼停下來", 3),
        ch("zh", "what-learned", "這兩年學到的事", 9),
      ],
    },
    {
      id: "eating-disorders",
      category: "research",
      title: "進食障礙",
      preface: "這本想談談進食障礙：先從它是什麼開始，再說到我自己的經驗。（內容施工中）",
      chapters: [
        ch("zh", "what-is-ed", "進食障礙是什麼", 5),
        ch("zh", "my-experience", "我的經驗", 10),
      ],
    },
    {
      id: "internet-governance",
      category: "research",
      title: "網路治理",
      preface: "網路由誰管、怎麼管，以及這些規則怎麼影響每個人。（內容施工中）",
      chapters: [
        ch("zh", "what-is-ig", "什麼是網路治理", 4),
        ch("zh", "why-me", "它為什麼和我有關", 11),
      ],
    },
    {
      id: "setouchi",
      category: "travel",
      title: "瀨戶內",
      preface: "搭船在島與島之間移動，藝術就藏在日常的角落裡。",
      chapters: [
        ch("zh", "island-day", "一天的島嶼行程", 4),
        ch("zh", "art-festival", "藝術祭的日常", 10),
      ],
    },
    {
      id: "chiang-mai",
      category: "travel",
      title: "清邁",
      preface: "早市、咖啡與慢下來的步調，是旅途中最想記得的事。",
      chapters: [
        ch("zh", "morning-market", "早晨的市場", 3),
        ch("zh", "slow-city", "慢下來的城市", 8),
      ],
    },
    {
      id: "reading",
      category: "personal",
      title: "閱讀",
      preface: "我讀過的書，與讀完之後留下來的想法。",
      chapters: [
        ch("zh", "now-reading", "我最近在讀", 3),
        ch("zh", "book-notes", "一本書的筆記", 9),
      ],
    },
    {
      id: "romance",
      category: "movie",
      title: "愛情片",
      preface: "那些讓我相信（或不相信）愛情的電影。",
      chapters: [
        ch("zh", "fav-romance", "最喜歡的愛情片", 4),
        ch("zh", "why-romance", "為什麼我們愛看愛情片", 10),
      ],
    },
    {
      id: "fiction",
      category: "movie",
      title: "劇情片",
      preface: "故事怎麼說，比故事說了什麼更讓我著迷。",
      chapters: [
        ch("zh", "storytelling", "說故事的方法", 5),
        ch("zh", "recent-film", "最近看的一部片", 12),
      ],
    },
  ],
  en: [
    {
      id: "learn-code",
      category: "personal",
      title: "Learning to Code",
      preface: "Notes from learning Git, GitHub and Next.js from zero. Each chapter is a moment of getting stuck and getting unstuck.",
      chapters: [
        ch("en", "first-deploy", "Deploying my first website", 5),
        ch("en", "git-notes", "Notes on learning Git", 12),
        ch("en", "future-me", "A letter to my future self", 20),
      ],
    },
    {
      id: "gap-years",
      category: "personal",
      title: "Gap Years Journal",
      preface: "The two years I paused: where I went, who I met, what I learned.",
      chapters: [
        ch("en", "why-stop", "Why I paused", 3),
        ch("en", "what-learned", "What I learned", 9),
      ],
    },
    {
      id: "eating-disorders",
      category: "research",
      title: "Eating Disorders",
      preface: "This book starts with what eating disorders are, then moves to my own experience. (Work in progress)",
      chapters: [
        ch("en", "what-is-ed", "What are eating disorders?", 5),
        ch("en", "my-experience", "My experience", 10),
      ],
    },
    {
      id: "internet-governance",
      category: "research",
      title: "Internet Governance",
      preface: "Who runs the internet, how, and how those rules shape everyone's life. (Work in progress)",
      chapters: [
        ch("en", "what-is-ig", "What is internet governance?", 4),
        ch("en", "why-me", "Why it matters to me", 11),
      ],
    },
    {
      id: "setouchi",
      category: "travel",
      title: "Setouchi",
      preface: "Moving by boat between islands, with art hiding in everyday corners.",
      chapters: [
        ch("en", "island-day", "A day on the islands", 4),
        ch("en", "art-festival", "Daily life at the art festival", 10),
      ],
    },
    {
      id: "chiang-mai",
      category: "travel",
      title: "Chiang Mai",
      preface: "Morning markets, coffee and a slower pace: what I most want to remember.",
      chapters: [
        ch("en", "morning-market", "Morning market", 3),
        ch("en", "slow-city", "A slower city", 8),
      ],
    },
    {
      id: "reading",
      category: "personal",
      title: "Reading",
      preface: "Books I've read and the thoughts they left behind.",
      chapters: [
        ch("en", "now-reading", "What I'm reading", 3),
        ch("en", "book-notes", "Notes on a book", 9),
      ],
    },
    {
      id: "romance",
      category: "movie",
      title: "Romance",
      preface: "Films that made me believe (or doubt) in love.",
      chapters: [
        ch("en", "fav-romance", "My favourite romance", 4),
        ch("en", "why-romance", "Why we love romance films", 10),
      ],
    },
    {
      id: "fiction",
      category: "movie",
      title: "Fiction",
      preface: "How a story is told fascinates me more than what it says.",
      chapters: [
        ch("en", "storytelling", "Ways of telling a story", 5),
        ch("en", "recent-film", "A film I watched recently", 12),
      ],
    },
  ],
};

export const blogText: Record<
  Locale,
  {
    hint: string;
    close: string;
    back: string;
    preface: string;
    toc: string;
    pickBook: string;
    chapterUnit: string;
    page: string;
    prev: string;
    next: string;
    sample: string;
  }
> = {
  zh: {
    hint: "點一疊書，把它攤開",
    close: "關閉",
    back: "返回",
    preface: "前言",
    toc: "目錄",
    pickBook: "點一本書來翻開",
    chapterUnit: "篇",
    page: "p.",
    prev: "上一篇",
    next: "下一篇",
    sample: "（示範內容：之後會換成真正的文章）",
  },
  en: {
    hint: "Click a stack to spread the books out",
    close: "Close",
    back: "Back",
    preface: "Preface",
    toc: "Contents",
    pickBook: "Click a book to open it",
    chapterUnit: "chapters",
    page: "p.",
    prev: "Previous",
    next: "Next",
    sample: "(Sample content: real writing will replace this)",
  },
};
