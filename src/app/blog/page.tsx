import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = { title: "部落格" };

export default function BlogPage() {
  return (
    <PageIntro
      title="部落格"
      description="這裡之後會放我的文章與學習筆記。（施工中）"
    />
  );
}
