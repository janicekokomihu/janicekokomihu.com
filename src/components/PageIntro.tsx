// 子頁面共用的標題區塊：大標題 + 一行說明。
export default function PageIntro({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="text-foreground/70">{description}</p>
    </div>
  );
}
