"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import type { GalleryRoom, PhotoText, Wall } from "@/data/photography";
import { makePlaceholder } from "./placeholder";
import PhotoInspect from "./PhotoInspect";
import styles from "./photography.module.css";

type Props = {
  room: GalleryRoom;
  size: { w: number; h: number }; // 舞台的實際寬高（px）
  yaw: number; // 頭轉了幾度：-90 看左牆、0 看正面、90 看右牆
  onYaw: (yaw: number) => void;
  onBack: () => void;
  text: PhotoText;
};

const STOPS = [-90, 0, 90];
const WALLS: { wall: Wall; yaw: number; className: string }[] = [
  { wall: "left", yaw: -90, className: `${styles.side} ${styles.wallLeft}` },
  { wall: "back", yaw: 0, className: styles.wallBack },
  { wall: "right", yaw: 90, className: `${styles.side} ${styles.wallRight}` },
];
const clampYaw = (y: number) => Math.max(-110, Math.min(110, y));
const nearestStop = (y: number) => STOPS.reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a));

export default function Room({ room, size, yaw, onYaw, onBack, text }: Props) {
  const [inspect, setInspect] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const moved = useRef(false); // 這次是「拖曳」而不是「點擊」，放開時不要打開照片
  const backRef = useRef<HTMLButtonElement>(null);

  // ---- 房間尺寸與相機位置 ----
  // S：視野寬度。perspective = S / 2 大約是 90° 的視角（跟人眼看前方的感覺接近）。
  // 房間比視野寬一些（1.3 倍），轉頭看側牆時才不會整面貼在臉上。
  // zc：相機站在房間中心往門口退一點的位置，所以正面牆看起來比較遠。
  const S = Math.max(size.w, size.h * 1.25);
  const P = S / 2;
  const W = S * 1.3;
  const D = S * 1.3;
  const zc = D * 0.1;
  // 讀法（由右往左）：先把房間往後推 zc → 依 yaw 轉頭 → 推到相機的位置
  const transform = `translateZ(${P}px) rotateY(${yaw}deg) translateZ(${-zc}px)`;

  // 沒有真照片的位置，先畫範例色塊（只在這個展間打開時畫一次）
  const placeholders = useMemo(
    () => room.photos.map((p, i) => (p.src ? "" : makePlaceholder(room.palette, Number(room.no) * 31 + i + 1, p.ar))),
    [room],
  );

  // 掃描順序：正面 → 左牆 → 右牆（先辨識眼前看到的）
  const scanOrder = useMemo(() => {
    const order: Record<string, number> = {};
    let k = 0;
    for (const w of ["back", "left", "right"] as Wall[]) {
      for (const p of room.photos) if (p.wall === w) order[p.id] = k++;
    }
    return order;
  }, [room]);

  // 進門後，鍵盤焦點放在「回到走廊」
  useEffect(() => {
    backRef.current?.focus({ preventScroll: true });
  }, []);

  // 鍵盤：← → 換牆、Esc 離開；細節面板打開時，← → 換照片、Esc 關面板
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = room.photos.length;
      if (inspect !== null) {
        if (e.key === "Escape") setInspect(null);
        else if (e.key === "ArrowLeft") setInspect((inspect - 1 + n) % n);
        else if (e.key === "ArrowRight") setInspect((inspect + 1) % n);
        return;
      }
      if (e.key === "Escape") onBack();
      else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const i = STOPS.indexOf(nearestStop(yaw)) + (e.key === "ArrowLeft" ? -1 : 1);
        onYaw(STOPS[Math.max(0, Math.min(STOPS.length - 1, i))]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspect, yaw, room, onBack, onYaw]);

  // 拖曳轉頭：往右拖 = 畫面往右移 = 頭往左轉
  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.button > 0) return;
    const startX = e.clientX;
    const startYaw = yaw;
    moved.current = false;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      if (!moved.current && Math.abs(dx) > 5) {
        moved.current = true;
        setDragging(true);
      }
      if (moved.current) onYaw(clampYaw(startYaw - dx * 0.28));
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      setDragging(false);
      // 等這次放開所觸發的 click 跑完，再清掉「拖曳過」的標記
      window.setTimeout(() => (moved.current = false), 0);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const current = nearestStop(yaw);

  return (
    <>
      <div
        className={`${styles.roomview} ${dragging ? styles.dragging : ""}`}
        style={{ perspective: `${P}px`, "--W": `${W}px`, "--D": `${D}px`, "--H": `${size.h}px` } as CSSProperties}
        onPointerDown={onPointerDown}
      >
        <div className={styles.room} style={{ transform }}>
          <div className={`${styles.plane} ${styles.floor}`} />
          <div className={`${styles.plane} ${styles.ceil}`} />
          {WALLS.map(({ wall, className }) => (
            <div key={wall} className={`${styles.wall} ${className}`}>
              {room.photos.map((p, i) =>
                p.wall !== wall ? null : (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`${p.title}，${text.viewPhoto}`}
                    onClick={() => {
                      if (!moved.current) setInspect(i);
                    }}
                    className={styles.photo}
                    style={{ "--ar": p.ar, "--ph": p.ar >= 1 ? "40%" : "50%" } as CSSProperties}
                  >
                    <span className={styles.photoImg}>
                      {p.src ? (
                        <Image src={p.src} alt="" fill sizes="(max-width: 640px) 60vw, 320px" />
                      ) : (
                        // 範例色塊是瀏覽器即時畫出的 data URL，用不到 next/image 的最佳化
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={placeholders[i]} alt="" />
                      )}
                    </span>
                    <span
                      className={`${styles.bk} ${styles.found}`}
                      style={{ animationDelay: `${180 + scanOrder[p.id] * 110}ms` }}
                    />
                    <span className={styles.cap}>
                      {p.id} {p.title}
                    </span>
                  </button>
                ),
              )}
            </div>
          ))}
        </div>
        <div className={styles.scanline} />
      </div>

      <div className={styles.ctrl}>
        <button ref={backRef} type="button" onClick={onBack} className={styles.btn}>
          ‹ {text.back}
        </button>
        <div className={styles.lookHint}>{text.lookHint}</div>
        <div className={styles.seg} role="group" aria-label={text.wallGroup}>
          {WALLS.map(({ wall, yaw: y }) => (
            <button
              key={wall}
              type="button"
              aria-pressed={current === y}
              onClick={() => onYaw(y)}
              className={styles.btn}
            >
              {text.walls[wall]}
            </button>
          ))}
        </div>
      </div>

      {inspect !== null && (
        <PhotoInspect
          room={room}
          index={inspect}
          placeholder={placeholders[inspect]}
          text={text}
          onClose={() => setInspect(null)}
          onStep={(d) => setInspect((inspect + d + room.photos.length) % room.photos.length)}
        />
      )}
    </>
  );
}
