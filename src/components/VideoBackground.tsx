// 全螢幕影片底圖。
// - fixed + -z-10：固定在畫面後方，內容捲動時背景不動
// - 最底層是流動的漸層：影片還沒放、載入中或使用者開了「減少動態效果」時都看得到
// - 影片上蓋一層半透明的底色，確保前面的文字在淺色/深色模式都讀得清楚
export default function VideoBackground({ src }: { src: string }) {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-gradient absolute inset-0 bg-[linear-gradient(120deg,#f9a8d4,#a5b4fc,#6ee7b7,#fde68a)] bg-[length:300%_300%] motion-reduce:animate-none" />
      <video
        className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px]" />
    </div>
  );
}
