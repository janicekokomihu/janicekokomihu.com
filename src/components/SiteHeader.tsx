import Link from "next/link";

// 導覽列的項目都集中在這個陣列。
// 之後新增頁面（例如 /about），只要在這裡加一行就好。
const navItems = [
  { href: "/", label: "首頁" },
  { href: "/about", label: "關於" },
  { href: "/resume", label: "履歷" },
  { href: "/photography", label: "攝影" },
  { href: "/blog", label: "部落格" },
  { href: "/contact", label: "聯絡" },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-foreground/10">
      <nav className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
        <Link href="/" className="font-semibold tracking-tight">
          Janice Kokomi Hu
        </Link>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-foreground/70 transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
