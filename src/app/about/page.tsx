import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";

// 每頁可以有自己的 metadata，會顯示在瀏覽器分頁標題
export const metadata: Metadata = { title: "關於我" };

export default function AboutPage() {
  return (
    <PageIntro
      title="關於我"
      description="這裡之後會放我的自我介紹。（施工中）"
    />
  );
}
