import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = { title: "聯絡資訊" };

export default function ContactPage() {
  return (
    <PageIntro
      title="聯絡資訊"
      description="這裡之後會放聯絡方式。（施工中）"
    />
  );
}
