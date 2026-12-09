export default function SiteFooter({ text }: { text: string }) {
  return (
    <footer className="border-t border-foreground/10">
      {/* 左邊版權、右邊 Made with ♥（右下角） */}
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-6 text-sm text-foreground/60">
        <span>{text}</span>
        <span className="flex items-center gap-1.5">
          Made with
          {/* 愛心用 SVG 畫，不用 emoji，各系統顯示才一致；aria-label 給螢幕閱讀器念 "love" */}
          <svg
            viewBox="0 0 24 24"
            role="img"
            aria-label="love"
            className="h-4 w-4 animate-pulse fill-red-500 motion-reduce:animate-none"
          >
            <path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.3 2.8 4.5 6.5 4.5c2 0 3.8 1.1 5.5 3.2 1.7-2.1 3.5-3.2 5.5-3.2 3.7 0 5.7 3.8 4.1 7.3C19.5 16.4 12 21 12 21z" />
          </svg>
        </span>
      </div>
    </footer>
  );
}
