export default function Home() {
  return (
    <section className="flex flex-col gap-6">
      <p className="text-sm text-foreground/60">Hello, I&apos;m</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Janice Kokomi Hu
        <span className="mt-2 block text-2xl font-normal text-foreground/70 sm:text-3xl">
          胡心菱
        </span>
      </h1>
      <p className="max-w-xl text-lg leading-8 text-foreground/80">
        目前正在學習軟體開發，這裡是我的個人網站，會慢慢記錄我學到的東西。
      </p>
      <ul className="flex flex-col gap-1 text-foreground/70">
        <li>📍 Taiwan</li>
        <li>🌱 Learning: Git · GitHub · Next.js</li>
      </ul>
    </section>
  );
}
