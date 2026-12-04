import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import VideoBackground from "@/components/VideoBackground";

export const metadata: Metadata = { title: "關於我" };

// 卡片內容集中在這裡，之後只要改文字，不用動排版。
// 目前是暫代文字，請換成你想公開的自我介紹。
const cards = [
  {
    emoji: "👋",
    title: "嗨，我是心菱",
    text: "這裡之後會放一段簡短的自我介紹。（施工中）",
  },
  {
    emoji: "🌱",
    title: "我正在學",
    text: "Git、GitHub、Next.js，一步一步把想法做成真正的網站。",
  },
  {
    emoji: "✨",
    title: "我喜歡",
    text: "之後放你的興趣，例如攝影、旅行、音樂⋯⋯（施工中）",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* 影片檔請放在 public/videos/about-bg.mp4，網址就是 /videos/about-bg.mp4 */}
      <VideoBackground src="/videos/about-bg.mp4" />

      <div className="flex flex-col gap-10">
        <div className="animate-fade-up motion-reduce:animate-none">
          <PageIntro
            title="關於我"
            description="一個正在學寫程式的人，和她的小小網站。"
          />
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {cards.map((card, i) => (
            <li
              key={card.title}
              // 每張卡片延遲 150ms 依序進場，產生「一張一張跳出來」的感覺
              style={{ animationDelay: `${300 + i * 150}ms` }}
              className="animate-fade-up rounded-2xl border border-foreground/10 bg-background/60 p-6 shadow-sm backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 motion-reduce:animate-none"
            >
              <span className="animate-float inline-block text-3xl motion-reduce:animate-none">
                {card.emoji}
              </span>
              <h2 className="mt-3 text-lg font-semibold">{card.title}</h2>
              <p className="mt-1 text-foreground/75">{card.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
