import type { Metadata } from "next";

export const metadata: Metadata = { title: "關於我" };

// 跑馬燈上的關鍵字，之後可以自己換。
const ticker = ["攝影", "臺灣", "Podcast", "田野", "開源", "Next.js"];

// 便條紙卡片：顏色與傾斜角度都寫成完整的 class 名稱，
// Tailwind 才抓得到（不能用字串拼接動態組合）。
// 文字是暫代內容，請換成你想說的話。
const notes = [
  {
    no: "01",
    title: "嗨",
    text: "這裡之後會放一段簡短的自我介紹。（施工中）",
    style: "bg-pink-200 -rotate-2 hover:rotate-0",
  },
  {
    no: "02",
    title: "正在學",
    text: "Git、GitHub、Next.js，一步一步把想法做成真正的網站。",
    style: "bg-sky-200 rotate-1 hover:rotate-0",
  },
  {
    no: "03",
    title: "喜歡",
    text: "之後放你的興趣與正在做的事。（施工中）",
    style: "bg-lime-200 -rotate-1 hover:rotate-0",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-20 overflow-x-clip">
      {/* 標題區：大字逐行升起 + 螢光筆 + 旋轉貼紙 */}
      <section className="relative">
        <div
          aria-hidden
          className="animate-spin-slow absolute -top-4 right-0 flex h-24 w-24 items-center justify-center rounded-full border-2 border-foreground bg-yellow-300 text-3xl text-neutral-900 motion-reduce:animate-none sm:h-28 sm:w-28"
        >
          ✺
        </div>

        <h1 className="text-6xl font-black leading-[0.95] tracking-tight sm:text-8xl">
          {/* overflow-hidden 是「遮罩」，文字從下方被遮住的地方升上來 */}
          <span className="block overflow-hidden pb-2">
            <span className="animate-reveal-up block motion-reduce:animate-none">
              Hello,
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span
              style={{ animationDelay: "150ms" }}
              className="animate-reveal-up block motion-reduce:animate-none"
            >
              我是
              <span
                style={{ animationDelay: "800ms" }}
                className="animate-highlight bg-[linear-gradient(transparent_55%,#fde047_55%)] bg-no-repeat motion-reduce:animate-none motion-reduce:[background-size:100%_100%]"
              >
                心菱
              </span>
            </span>
          </span>
        </h1>

        <p
          style={{ animationDelay: "600ms" }}
          className="animate-fade-up mt-6 max-w-md text-lg text-foreground/70 motion-reduce:animate-none"
        >
          一個正在學寫程式的人，和她的小小網站。
        </p>
      </section>

      {/* 跑馬燈：-mx-6 讓它貼到內容區兩側，微微傾斜像貼上去的膠帶 */}
      <div
        aria-hidden
        className="-mx-6 -rotate-2 overflow-hidden border-y-2 border-foreground bg-foreground py-3 text-background"
      >
        <div className="animate-marquee flex w-max motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {ticker.map((word) => (
                <span
                  key={word}
                  className="px-6 text-2xl font-bold uppercase tracking-widest"
                >
                  {word} ✺
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 便條紙卡片 */}
      <ul className="grid gap-8 sm:grid-cols-3">
        {notes.map((note, i) => (
          <li
            key={note.no}
            style={{ animationDelay: `${300 + i * 150}ms` }}
            className={`animate-fade-up border-2 border-foreground p-5 text-neutral-900 shadow-[6px_6px_0_0_var(--foreground)] transition-transform duration-300 hover:-translate-y-2 motion-reduce:animate-none ${note.style}`}
          >
            <span className="text-sm font-bold">{note.no}</span>
            <h2 className="mt-2 text-2xl font-black">{note.title}</h2>
            <p className="mt-2 text-sm leading-6">{note.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
