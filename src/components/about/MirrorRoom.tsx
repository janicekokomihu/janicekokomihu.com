import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import HudFrame from "@/components/hud/HudFrame";
import hud from "@/components/hud/hud.module.css";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/zh";
import styles from "./about.module.css";

type Props = {
  lang: Locale;
  about: Dictionary["about"];
  spotifyHref: string;
};

// 房間裡的三件東西：相機、臺灣地圖、麥克風。線稿 SVG，顏色由 CSS 控制。
const CameraIcon = () => (
  <svg viewBox="0 0 64 48" aria-hidden>
    <path d="M22 14 l4 -6 h12 l4 6" />
    <rect x="6" y="14" width="52" height="28" rx="4" />
    <circle cx="32" cy="28" r="9" />
    <circle cx="32" cy="28" r="4" />
    <circle className={styles.dot} cx="50" cy="20" r="1.8" />
  </svg>
);

// 臺灣本島（簡化輪廓）+ 去過的離島 + 臺南的成大（呼吸光點）
const TaiwanIcon = () => (
  <svg viewBox="0 0 48 64" aria-hidden>
    <path d="M30 4 C35 6 38 9 37 14 C36 22 35 30 33 38 C31 46 27 54 22 60 C21 62 19 61 19 58 C18 50 13 44 12 36 C11 28 14 20 19 13 C22 8 26 4 30 4 Z" />
    <circle className={styles.dot} cx="6" cy="8" r="1.4" />
    <circle className={styles.dot} cx="41" cy="48" r="1.4" />
    <circle className={styles.dot} cx="17" cy="44" r="1.8" />
    <circle className={styles.pulse} cx="17" cy="44" r="2.5" />
  </svg>
);

const MicIcon = () => (
  <svg viewBox="0 0 48 64" aria-hidden>
    <rect x="16" y="4" width="16" height="28" rx="8" />
    <line x1="19" y1="13" x2="29" y2="13" />
    <line x1="19" y1="19" x2="29" y2="19" />
    <path d="M10 24 C10 42 38 42 38 24" />
    <line x1="24" y1="38" x2="24" y2="54" />
    <line x1="14" y1="58" x2="34" y2="58" />
  </svg>
);

export default function MirrorRoom({ lang, about, spotifyHref }: Props) {
  const { scan } = about;

  const objects: {
    key: string;
    label: string;
    icon: ReactNode;
    readout: string;
    action: string;
    href: string;
    external?: boolean;
  }[] = [
    { key: "camera", label: about.tags[0], icon: <CameraIcon />, ...scan.camera, href: `/${lang}/photography` },
    { key: "map", label: about.tags[1], icon: <TaiwanIcon />, ...scan.map, href: `/${lang}/resume` },
    { key: "mic", label: about.tags[2], icon: <MicIcon />, ...scan.mic, href: spotifyHref, external: true },
  ];

  const fields = [
    [scan.role, about.labels[1]],
    [scan.base, about.labels[2]],
    [scan.learning, scan.learningValue],
  ];

  return (
    <section className={`${hud.stage} ${styles.room}`}>
      <div className={styles.grid}>
        {/* 背景：鏡子腳下的地板線 */}
        <svg aria-hidden className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="0" y1="20" x2="100" y2="20" />
          {[10, 30, 50, 70, 90].map((x) => (
            <line key={x} x1={x} y1="20" x2={50 + (x - 50) * 1.6} y2="100" />
          ))}
        </svg>

        {/* 身分資料：鏡片辨識出的結果 */}
        <div className={styles.readout}>
          <p className={`${hud.label} ${styles.appear}`} style={{ "--i": 0 } as CSSProperties}>
            {scan.identified} · SUBJECT 01
          </p>
          <h1 className={`${styles.name} ${styles.appear}`} style={{ "--i": 1 } as CSSProperties}>
            {about.bigName}
            <small>{scan.nativeName}</small>
          </h1>
          <dl className={styles.fields}>
            {fields.map(([k, v], i) => (
              <div key={k} style={{ display: "contents" }}>
                <dt className={styles.appear} style={{ "--i": i + 2 } as CSSProperties}>
                  {k}
                </dt>
                <dd className={styles.appear} style={{ "--i": i + 2 } as CSSProperties}>
                  {v}
                </dd>
              </div>
            ))}
          </dl>
          <p className={`${styles.blurb} ${styles.appear}`} style={{ "--i": 5 } as CSSProperties}>
            {about.blurb}
          </p>
        </div>

        {/* 鏡子：掃描 → 鎖定 */}
        <div className={styles.mirrorWrap} aria-hidden>
          <div className={styles.mirror}>
            <div className={styles.mirrorInner}>
              <svg className={styles.figure} viewBox="0 0 100 120">
                <circle cx="50" cy="46" r="15" />
                <path d="M41 33 C44 26 56 26 59 33" />
                <path d="M14 120 C16 92 32 76 50 76 C68 76 84 92 86 120" />
                {/* 掛在胸前的相機 */}
                <path d="M38 78 L44 98 M62 78 L56 98" />
                <rect x="42" y="96" width="16" height="11" rx="2" />
                <circle cx="50" cy="101.5" r="3" />
              </svg>
              <div className={styles.glint} />
              <div className={styles.scanline} />
            </div>
            <div className={`${hud.bk} ${styles.lock}`} />
            <span className={styles.lockTag}>SUBJECT 01 · {scan.nativeName}</span>
          </div>
        </div>

        {/* 房間裡的東西：每一件都是一個入口 */}
        <ul className={styles.objects}>
          {objects.map((o, i) => {
            const inner = (
              <>
                <span className={styles.icon}>
                  {o.icon}
                  <span className={`${hud.bk} ${styles.bk} ${styles.found}`} style={{ "--i": i } as CSSProperties} />
                </span>
                <span className={styles.objText}>
                  <span className={styles.tag}>{o.label}</span>
                  <span className={styles.objReadout}>{o.readout}</span>
                  <span className={styles.action}>{o.action} {o.external ? "↗" : "→"}</span>
                </span>
              </>
            );
            return (
              <li key={o.key}>
                {o.external ? (
                  <a href={o.href} target="_blank" rel="noopener noreferrer" className={styles.obj}>
                    {inner}
                  </a>
                ) : (
                  <Link href={o.href} className={styles.obj}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.bottom}>
        <p className={styles.headline}>{about.headline}</p>
        <span className={styles.hint}>{scan.hint}</span>
        <Link href={`/${lang}/resume`} className={`${hud.btn} ${hud.btnPrimary}`}>
          {about.ctaResume} →
        </Link>
      </div>

      <HudFrame left={`LENS-01 · ${about.labels[0]}`} right={scan.status} />
    </section>
  );
}
