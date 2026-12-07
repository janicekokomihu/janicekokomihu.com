// macOS 風格的資料夾與文件圖示（內嵌 SVG，不需要圖片檔）
export function FolderIcon({ className = "h-16 w-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="fb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc4f7" />
          <stop offset="1" stopColor="#4aa3ec" />
        </linearGradient>
        <linearGradient id="ff" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9bd6fb" />
          <stop offset="1" stopColor="#5fb4f2" />
        </linearGradient>
      </defs>
      <path
        d="M4 10a6 6 0 0 1 6-6h18l7 7h35a6 6 0 0 1 6 6v38a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z"
        fill="url(#fb)"
      />
      <rect x="4" y="18" width="72" height="42" rx="6" fill="url(#ff)" />
    </svg>
  );
}

export function DocIcon({ className = "h-16 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 68" className={className} aria-hidden>
      <path
        d="M4 6a4 4 0 0 1 4-4h28l16 16v44a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"
        fill="#fff"
        stroke="#d4d4d8"
      />
      <path d="M36 2v12a4 4 0 0 0 4 4h12z" fill="#e4e4e7" />
      {[28, 35, 42, 49].map((y) => (
        <rect key={y} x="12" y={y} width="32" height="2" rx="1" fill="#d4d4d8" />
      ))}
    </svg>
  );
}
