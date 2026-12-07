"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryRoom, PhotoText } from "@/data/photography";
import Corridor from "./Corridor";
import Room from "./Room";
import styles from "./photography.module.css";

type Props = {
  title: string;
  description: string;
  rooms: GalleryRoom[];
  text: PhotoText;
};

// 攝影頁的「鏡片視窗」：管理現在在走廊還是展間、進出門的動畫，以及最上層的 HUD。
// 網址的 # 會跟著展間變（例如 #setouchi），把連結傳給別人就能直接開到那間。
export default function PhotoGallery({ title, description, rooms, text }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);
  const [openDoor, setOpenDoor] = useState<string | null>(null);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 60%");
  const [yaw, setYaw] = useState(0);
  const [focusDoor, setFocusDoor] = useState<string | null>(null);
  const busy = useRef(false); // 開門動畫進行中，避免連點
  const timers = useRef<number[]>([]);

  const room = rooms.find((r) => r.id === roomId) ?? null;
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 量舞台的實際大小（3D 展間要用 px 計算透視），視窗縮放時自動更新
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // 直接站進某間展間（不播動畫），並把網址的 # 改成它
  const showRoom = useCallback((id: string) => {
    setRoomId(id);
    setOpenDoor(id);
    setZoom(true);
    setYaw(0);
    if (window.location.hash !== `#${id}`) window.history.replaceState(null, "", `#${id}`);
  }, []);

  const leaveRoom = useCallback(() => {
    setFocusDoor(roomId);
    setRoomId(null);
    setZoom(false); // 走廊從放大狀態縮回來，像退出門外
    later(() => setOpenDoor(null), reducedMotion() ? 0 : 650);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }, [roomId]);

  // 點門：門打開 → 鏡頭以那扇門為中心穿進去 → 換成展間
  const enterRoom = (id: string, doorFrame: HTMLElement) => {
    if (busy.current) return;
    if (reducedMotion()) {
      showRoom(id);
      return;
    }
    const stage = stageRef.current?.getBoundingClientRect();
    const door = doorFrame.getBoundingClientRect();
    if (stage) {
      setOrigin(`${door.left - stage.left + door.width / 2}px ${door.top - stage.top + door.height * 0.55}px`);
    }
    busy.current = true;
    setOpenDoor(id);
    later(() => setZoom(true), 300);
    later(() => {
      showRoom(id);
      busy.current = false;
    }, 950);
  };

  // 網址帶著 #展間 打開頁面，或使用者手動改了 #：直接進到那間
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (rooms.some((r) => r.id === id)) {
        setOrigin("50% 60%");
        showRoom(id);
      }
    };
    const t = window.setTimeout(sync, 0); // 等第一次畫面完成再進場
    window.addEventListener("hashchange", sync);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", sync);
    };
  }, [rooms, showRoom]);

  // 離開頁面時清掉還沒跑完的計時器
  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  const heading = String(Math.round(((yaw % 360) + 360) % 360)).padStart(3, "0");

  return (
    <section className="flex flex-col gap-4">
      <h1 className="sr-only">{title}</h1>
      <p className="text-center text-sm text-foreground/60">{description}</p>

      <div ref={stageRef} className={`${styles.stage} ${room ? styles.inRoom : ""}`}>
        <Corridor
          rooms={rooms}
          text={text}
          openDoor={openDoor}
          zoom={zoom}
          origin={origin}
          inRoom={!!room}
          focusDoor={focusDoor}
          onEnter={enterRoom}
        />

        {room && size && (
          <Room key={room.id} room={room} size={size} yaw={yaw} onYaw={setYaw} onBack={leaveRoom} text={text} />
        )}

        <p className={styles.hint}>{text.hint}</p>

        {/* HUD：四角框、狀態列、準心。純裝飾，螢幕閱讀器略過 */}
        <div className={styles.hud} aria-hidden>
          <div className={`${styles.hudFrame} ${styles.bk}`} />
          <div className={styles.hudTop}>
            <span>
              <i className={styles.rec} />
              LENS-01 · {title}
            </span>
            <span>
              {room
                ? `ROOM ${room.no} · ${room.name} · HDG ${heading}°`
                : `${text.corridor} · ${rooms.length} ${text.roomsUnit}`}
            </span>
          </div>
          <div className={styles.cross} />
        </div>
      </div>
    </section>
  );
}
