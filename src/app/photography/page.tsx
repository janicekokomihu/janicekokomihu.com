import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = { title: "攝影" };

export default function PhotographyPage() {
  return (
    <PageIntro
      title="攝影"
      description="這裡之後會放我拍的照片。（施工中）"
    />
  );
}
