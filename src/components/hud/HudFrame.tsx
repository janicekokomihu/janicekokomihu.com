import hud from "./hud.module.css";

// 舞台最上層的 HUD：四角大框 + 左右兩段狀態文字。
// 純裝飾（aria-hidden），沒有互動，所以是伺服器元件也能用。
export default function HudFrame({ left, right }: { left: string; right: string }) {
  return (
    <div aria-hidden className={hud.layer}>
      <div className={`${hud.frame} ${hud.bk}`} />
      <div className={hud.top}>
        <span>
          <i className={hud.rec} />
          {left}
        </span>
        <span>{right}</span>
      </div>
    </div>
  );
}
