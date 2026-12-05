import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { contactItems } from "@/data/contact";

export const metadata: Metadata = { title: "聯絡資訊" };

export default function ContactPage() {
  return (
    <div className="flex flex-col gap-10">
      <div className="animate-fade-up motion-reduce:animate-none">
        <PageIntro
          title="聯絡資訊"
          description="想聊聊或合作，可以從這些地方找到我。"
        />
      </div>

      <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
        {contactItems.map((item, i) => (
          <li
            key={item.label}
            style={{ animationDelay: `${150 + i * 100}ms` }}
            className="animate-fade-up motion-reduce:animate-none"
          >
            <a
              href={item.href}
              // 只有網站連結開新分頁；mailto:/tel: 交給信箱或撥號程式處理
              {...(item.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-foreground/70"
            >
              <span>
                <span className="block text-sm text-foreground/60">
                  {item.label}
                  {item.note && ` · ${item.note}`}
                </span>
                <span className="mt-0.5 block text-xl font-semibold">
                  {item.value}
                </span>
              </span>
              <span
                aria-hidden
                className="text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
