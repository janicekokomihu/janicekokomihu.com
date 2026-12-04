import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = { title: "履歷" };

export default function ResumePage() {
  return (
    <PageIntro
      title="履歷"
      description="這裡之後會放我的學歷、經歷與技能。（施工中）"
    />
  );
}
