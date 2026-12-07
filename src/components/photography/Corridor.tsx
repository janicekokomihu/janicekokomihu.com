"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { GalleryRoom, PhotoText } from "@/data/photography";
import styles from "./photography.module.css";

type Props = {
  rooms: GalleryRoom[];
  text: PhotoText;
  openDoor: string | null; // 正在打開的門
  zoom: boolean; // 鏡頭正穿過門口（或已經在展間裡）
  origin: string; // 放大的中心點（那扇門的位置）
  inRoom: boolean;
  focusDoor: string | null; // 從展間回來時，把鍵盤焦點放回這扇門
  onEnter: (id: string, doorFrame: HTMLElement) => void;
};

// 走廊的一點透視線稿。座標是 0–100 的百分比，SVG 會被拉伸到舞台大小。
// rect 是走廊盡頭那面牆的位置，要和 CSS 的 .backwall 一致。
function CorridorLines({
  rect: [x1, y1, x2, y2],
  className,
}: {
  rect: [number, number, number, number];
  className: string;
}) {
  const floor = [1, 2, 3, 4, 5].map((i) => i / 6);
  const depth = [1, 2, 3].map((i) => Math.pow(i / 4, 1.8));
  return (
    <svg
      aria-hidden
      className={`${styles.lines} ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <rect className={styles.strong} x={x1} y={y1} width={x2 - x1} height={y2 - y1} />
      {/* 四個角連到盡頭牆的四個角：形成走廊的牆、地板、天花板 */}
      <line className={styles.strong} x1={0} y1={0} x2={x1} y2={y1} />
      <line className={styles.strong} x1={100} y1={0} x2={x2} y2={y1} />
      <line className={styles.strong} x1={0} y1={100} x2={x1} y2={y2} />
      <line className={styles.strong} x1={100} y1={100} x2={x2} y2={y2} />
      {/* 地板：往盡頭收攏的縱線 + 越遠越密的橫線 */}
      {floor.map((t) => (
        <line key={`f${t}`} x1={100 * t} y1={100} x2={x1 + (x2 - x1) * t} y2={y2} />
      ))}
      {depth.map((t) => (
        <line key={`d${t}`} x1={x1 * (1 - t)} y1={y2 + (100 - y2) * t} x2={x2 + (100 - x2) * t} y2={y2 + (100 - y2) * t} />
      ))}
      {/* 天花板中間一排燈 */}
      <line className={styles.lamp} x1={50} y1={0} x2={50} y2={y1} />
    </svg>
  );
}

export default function Corridor({
  rooms,
  text,
  openDoor,
  zoom,
  origin,
  inRoom,
  focusDoor,
  onEnter,
}: Props) {
  const doorRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!inRoom && focusDoor) doorRefs.current[focusDoor]?.focus({ preventScroll: true });
  }, [inRoom, focusDoor]);

  return (
    <div
      // inert：在展間裡時，走廊的門不能被點、也不能用 Tab 選到
      inert={inRoom}
      className={`${styles.corridor} ${zoom ? styles.zoom : ""}`}
      style={{ transformOrigin: origin }}
    >
      <CorridorLines rect={[15, 15, 85, 81]} className={styles.linesWide} />
      <CorridorLines rect={[6, 13, 94, 85]} className={styles.linesNarrow} />

      <div className={styles.backwall}>
        <div className={styles.doors}>
          {rooms.map((r) => (
            <button
              key={r.id}
              type="button"
              ref={(el) => {
                doorRefs.current[r.id] = el;
              }}
              aria-label={`${text.enterRoom} ${r.no}：${r.name}，${r.year}，${r.photos.length} ${text.framesUnit}`}
              onClick={(e) => {
                const frame = e.currentTarget.querySelector<HTMLElement>(`.${styles.doorFrame}`);
                onEnter(r.id, frame ?? e.currentTarget);
              }}
              className={`${styles.door} ${openDoor === r.id ? styles.doorOpen : ""}`}
            >
              <span className={styles.plate}>{r.no}</span>
              <span className={styles.doorFrame} style={{ "--glow": r.glow } as CSSProperties}>
                <span className={styles.inside} />
                <span className={styles.leaf}>
                  <span className={styles.knob} />
                </span>
                <span className={styles.bk} />
              </span>
              <span className={styles.tag}>{r.name}</span>
              <span className={styles.read}>
                ROOM {r.no} · {r.year} · {r.photos.length} FR
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
