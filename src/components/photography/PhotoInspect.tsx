"use client";

import Image from "next/image";
import type { GalleryRoom, PhotoText } from "@/data/photography";
import styles from "./photography.module.css";

type Props = {
  room: GalleryRoom;
  index: number;
  placeholder: string; // 沒有真照片時用的範例色塊
  text: PhotoText;
  onClose: () => void;
  onStep: (delta: number) => void;
};

// 點牆上的照片後跳出的 HUD 面板：大圖 + 拍攝資料
export default function PhotoInspect({ room, index, placeholder, text, onClose, onStep }: Props) {
  const photo = room.photos[index];
  const exif = photo.exif;

  return (
    <div role="dialog" aria-modal="true" aria-label={text.details} className={styles.inspect}>
      <div className={styles.insImg}>
        <span className={styles.insTag}>
          OBJ {photo.id} · {photo.ar >= 1 ? text.landscape : text.portrait}
        </span>
        {photo.src ? (
          <Image
            src={photo.src}
            alt={photo.title}
            width={1200}
            height={Math.round(1200 / photo.ar)}
            sizes="(max-width: 640px) 90vw, 480px"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={placeholder} alt={`${text.placeholder}：${photo.title}`} />
        )}
        <span className={styles.bk} />
      </div>

      <div className={styles.insData}>
        {!photo.src && <span className={styles.pill}>{text.placeholder}</span>}
        <h2 className={styles.insTitle}>{photo.title}</h2>
        <dl className={styles.insList}>
          <dt>{text.series}</dt>
          <dd>
            {room.name} · {room.note}
          </dd>
          <dt>{text.year}</dt>
          <dd>{room.year}</dd>
          <dt>{text.position}</dt>
          <dd>
            ROOM {room.no} / {text.walls[photo.wall]}
          </dd>
          {exif && (
            <>
              <dt>{text.aperture}</dt>
              <dd>{exif.aperture}</dd>
              <dt>{text.shutter}</dt>
              <dd>{exif.shutter}</dd>
              <dt>{text.iso}</dt>
              <dd>{exif.iso}</dd>
              <dt>{text.focal}</dt>
              <dd>{exif.focal}</dd>
            </>
          )}
        </dl>
        {!exif && <p className="m-0 text-xs text-white/45">{text.noExif}</p>}
        <div className={styles.insNav}>
          <button type="button" onClick={() => onStep(-1)} className={styles.btn}>
            ‹ {text.prev}
          </button>
          <button type="button" onClick={() => onStep(1)} className={styles.btn}>
            {text.next} ›
          </button>
          <button type="button" onClick={onClose} autoFocus className={styles.btn}>
            {text.close} Esc
          </button>
        </div>
      </div>
    </div>
  );
}
