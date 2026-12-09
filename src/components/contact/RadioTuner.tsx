"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import HudFrame from "@/components/hud/HudFrame";
import hud from "@/components/hud/hud.module.css";
import type { ContactItem } from "@/data/contact";
import type { Dictionary } from "@/i18n/dictionaries/zh";
import styles from "./contact.module.css";

type Props = {
  title: string;
  description: string;
  items: ContactItem[];
  text: Dictionary["contact"]["radio"];
};

// 刻度盤的範圍（FM 的 87–108 MHz），每個頻道平均分配一個頻率。純裝飾。
const MIN = 87;
const MAX = 108;
const freqOf = (i: number, n: number) => 88.1 + (n > 1 ? (i * 17.8) / (n - 1) : 0);
const pct = (f: number) => ((f - MIN) / (MAX - MIN)) * 100;
const ch = (i: number) => `CH ${String(i + 1).padStart(2, "0")}`;

export default function RadioTuner({ title, description, items, text }: Props) {
  const [current, setCurrent] = useState(0);
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const presetRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const copyTimer = useRef<number | undefined>(undefined);

  const item = items[current];
  const freq = freqOf(current, items.length);
  const isWeb = item.href.startsWith("http");

  const tune = (i: number, focus = false) => {
    const next = (i + items.length) % items.length;
    setCurrent(next);
    setCopied(null);
    if (focus) presetRefs.current[next]?.focus();
  };

  // radio group 的標準鍵盤操作：← → ↑ ↓ 換台、Home / End 到頭尾
  const onKeyDown = (e: KeyboardEvent) => {
    const map: Record<string, number> = {
      ArrowRight: current + 1,
      ArrowDown: current + 1,
      ArrowLeft: current - 1,
      ArrowUp: current - 1,
      Home: 0,
      End: items.length - 1,
    };
    if (e.key in map) {
      e.preventDefault();
      tune(map[e.key], true);
    }
  };

  const copy = async () => {
    window.clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(item.value);
      setCopied("ok");
    } catch {
      // 有些瀏覽器或設定不允許程式寫入剪貼簿：請使用者自己選取（數值有 user-select: all，點一下就全選）
      setCopied("fail");
    }
    copyTimer.current = window.setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex flex-col gap-4">
      <h1 className="sr-only">{title}</h1>
      <p className="text-center text-sm text-foreground/60">{description}</p>
      <section className={`${hud.stage} ${styles.radio}`}>

        {/* 顯示面板：目前頻道 + 接通的內容 */}
        <div className={styles.display}>
          <div className={styles.displayTop}>
            <span className={styles.channel}>
              {text.channel} · {ch(current)}
            </span>
            <span className={styles.freq}>
              {freq.toFixed(1)}
              <small>MHz</small>
            </span>
            {/* key 換掉時 React 會重新建立這個元素，訊號格的動畫就會重播 */}
            <span key={`s${current}`} className={styles.status}>
              <span className={styles.bars} aria-hidden>
                {[5, 8, 11, 14].map((h, i) => (
                  <i key={h} style={{ height: h, "--i": i } as CSSProperties} />
                ))}
              </span>
              {text.tuned}
            </span>
          </div>

          <div key={current} className={styles.tuned} aria-live="polite">
            <span className={styles.meta}>
              {item.label}
              {item.note && ` · ${item.note}`}
            </span>
            <p className={styles.value}>{item.value}</p>
            <div className={styles.actions}>
              <a
                href={item.href}
                {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`${hud.btn} ${hud.btnPrimary}`}
              >
                {text.open} {item.label} ↗
              </a>
              <button type="button" onClick={copy} className={hud.btn}>
                {text.copy}
              </button>
              <span className={styles.feedback} role="status">
                {copied === "ok" ? `✓ ${text.copied}` : copied === "fail" ? text.copyFailed : ""}
              </span>
            </div>
          </div>
        </div>

        {/* 刻度盤：指針跟著頻道移動，點刻度上的標記也能換台 */}
        <div className={styles.dial} aria-hidden>
          <div className={styles.scale}>
            {[88, 92, 96, 100, 104, 108].map((f) => (
              <span key={f} style={{ left: `${pct(f)}%` }}>
                {f}
              </span>
            ))}
          </div>
          <div className={styles.ticks}>
            {Array.from({ length: MAX - MIN + 1 }, (_, k) => MIN + k).map((f) => (
              <i
                key={f}
                style={{ left: `${pct(f)}%` }}
                className={`${styles.tick} ${f % 4 === 0 ? styles.tickMajor : ""}`}
              />
            ))}
          </div>
          {items.map((it, i) => (
            <button
              key={it.label}
              type="button"
              tabIndex={-1}
              onClick={() => tune(i)}
              style={{ left: `${pct(freqOf(i, items.length))}%` }}
              className={`${styles.marker} ${i === current ? styles.markerOn : ""}`}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
          <div className={styles.needle} style={{ left: `${pct(freq)}%` }} />
        </div>

        {/* 選台：所有頻道一次列出（資訊一眼看得到），選中的那個有框選括號 */}
        <div role="radiogroup" aria-label={text.presets} className={styles.presets} onKeyDown={onKeyDown}>
          {items.map((it, i) => (
            <button
              key={it.label}
              ref={(el) => {
                presetRefs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={i === current}
              // roving tabindex：只有選中的那個能被 Tab 到，其餘用方向鍵
              tabIndex={i === current ? 0 : -1}
              onClick={() => tune(i)}
              className={styles.preset}
            >
              <span className={styles.presetCh}>{ch(i)}</span>
              <span className={styles.presetLabel}>{it.label}</span>
              <span className={styles.presetValue}>{it.value}</span>
              <span className={`${hud.bk} ${styles.bk}`} />
            </button>
          ))}
        </div>
        <span className={styles.hint}>{text.hint}</span>

        <HudFrame left={`LENS-01 · ${title}`} right={`${text.status} · ${items.length} CH`} />
      </section>
    </div>
  );
}
