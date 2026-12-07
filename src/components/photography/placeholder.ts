import type { Palette } from "@/data/photography";

// 範例照片產生器：還沒放真照片時，用 <canvas> 畫一張「像風景照」的色塊圖
// （天空漸層 + 太陽光暈 + 兩層山 + 雜訊顆粒 + 暗角），回傳 data URL 給 <img> 用。
// 只能在瀏覽器執行（伺服器沒有 canvas），所以只在展間元件裡呼叫。

// 固定種子的亂數：同一張照片每次畫出來都一樣
function seeded(seed: number) {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function makePlaceholder(pal: Palette, seed: number, ar: number): string {
  const w = 480;
  const h = Math.round(w / ar);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  if (!g) return "";
  const r = seeded(seed * 7919 + 13);

  // 天空與地面（或海面）
  const horizon = h * (0.42 + r() * 0.22);
  let grad = g.createLinearGradient(0, 0, 0, horizon);
  grad.addColorStop(0, pal.sky[0]);
  grad.addColorStop(1, pal.sky[1]);
  g.fillStyle = grad;
  g.fillRect(0, 0, w, horizon);
  g.fillStyle = pal.ground;
  g.fillRect(0, horizon, w, h - horizon);

  // 太陽光暈
  const sx = w * (0.15 + r() * 0.7);
  const sy = horizon * (0.3 + r() * 0.5);
  const sr = w * (0.04 + r() * 0.05);
  grad = g.createRadialGradient(sx, sy, 0, sx, sy, sr * 5);
  grad.addColorStop(0, pal.sun);
  grad.addColorStop(0.18, pal.sun);
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);

  // 遠山、近山
  pal.land.forEach((color, k) => {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(0, h);
    const base = horizon + (k ? h * 0.06 : -h * 0.02);
    const amp = h * (0.05 + r() * 0.12);
    const f1 = 1 + r() * 3;
    const f2 = 3 + r() * 6;
    const phase = r() * 6;
    for (let x = 0; x <= w; x += 8) {
      const t = (x / w) * Math.PI;
      g.lineTo(x, base - amp * Math.abs(Math.sin(t * f1 + phase)) - amp * 0.25 * Math.sin(t * f2));
    }
    g.lineTo(w, h);
    g.closePath();
    g.globalAlpha = k ? 1 : 0.85;
    g.fill();
    g.globalAlpha = 1;
  });

  // 底片顆粒
  for (let i = 0; i < 2200; i++) {
    const v = () => (r() < 0.5 ? 0 : 255);
    g.fillStyle = `rgba(${v()},${v()},${v()},.05)`;
    g.fillRect(r() * w, r() * h, 1.4, 1.4);
  }

  // 暗角
  grad = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(0,0,0,.38)");
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);

  return c.toDataURL("image/jpeg", 0.82);
}
