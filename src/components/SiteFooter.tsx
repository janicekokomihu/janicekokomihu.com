export default function SiteFooter({ text }: { text: string }) {
  return (
    <footer className="border-t border-foreground/10">
      <div className="mx-auto max-w-3xl px-6 py-6 text-sm text-foreground/60">
        {text}
      </div>
    </footer>
  );
}
