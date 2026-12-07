import type { Locale } from "@/i18n/config";

// 攝影頁的內容：走廊上的每一扇門是一間「展間」（一個攝影系列），
// 展間裡的照片掛在三面牆上（left 左牆 / back 正面 / right 右牆）。
//
// 換成真照片的步驟：
// 1. 把照片放進 public/photos/<展間 id>/，例如 public/photos/setouchi/naoshima.jpg
// 2. 在下面那張照片加上 src: "/photos/setouchi/naoshima.jpg"
// 3. ar 改成照片真正的寬高比（寬 ÷ 高，例如 3:2 的橫幅是 1.5、2:3 的直幅是 0.67）
// 4.（可選）加上 exif，面板就會顯示拍攝資料
// 沒有 src 的照片，會自動用程式畫的色塊代替。

type Text = Record<Locale, string>; // 同一句話的中、英文版本

export type Wall = "left" | "back" | "right";

export type Exif = {
  aperture: string; // 光圈，例如 "f/2.8"
  shutter: string; // 快門，例如 "1/250 s"
  iso: string; // 例如 "ISO 200"
  focal: string; // 焦距，例如 "35 mm"
};

type PhotoData = {
  title: Text;
  wall: Wall;
  ar: number; // 寬高比 = 寬 ÷ 高
  src?: string;
  exif?: Exif;
};

// 範例色塊的配色：天空漸層、遠近兩層山、地面（或海面）、太陽
export type Palette = {
  sky: [string, string];
  land: [string, string];
  ground: string;
  sun: string;
};

type RoomData = {
  id: string; // 也是網址的 # 錨點，例如 /zh/photography#setouchi
  no: string; // 房號
  name: Text;
  year: string;
  note: Text;
  glow: string; // 滑過門時，從門縫透出來的光
  palette: Palette;
  photos: PhotoData[];
};

// 小幫手：少寫一點重複的欄位
const p = (zh: string, en: string, wall: Wall, ar: number): PhotoData => ({
  title: { zh, en },
  wall,
  ar,
});

const rooms: RoomData[] = [
  {
    id: "setouchi",
    no: "01",
    name: { zh: "瀨戶內", en: "Setouchi" },
    year: "2025",
    note: { zh: "藝術祭志工", en: "Art festival volunteer" },
    glow: "rgba(160,200,225,.75)",
    palette: { sky: ["#9cc2da", "#ece0cc"], land: ["#46616d", "#26363d"], ground: "#5f8ca3", sun: "#fff3d6" },
    photos: [
      p("直島 港口", "Naoshima port", "back", 1.5),
      p("豐島 稻田", "Teshima rice terraces", "back", 0.75),
      p("小豆島 渡輪", "Shodoshima ferry", "back", 1.5),
      p("女木島 海岸", "Megijima shore", "left", 1.33),
      p("男木島 坡道", "Ogijima slope", "left", 1.5),
      p("犬島 煙囪", "Inujima chimney", "left", 0.8),
      p("高松 碼頭", "Takamatsu pier", "right", 0.8),
      p("宇野 夕照", "Uno at dusk", "right", 1.5),
      p("志工 午休", "Volunteer lunch break", "right", 1.33),
    ],
  },
  {
    id: "chiang-mai",
    no: "02",
    name: { zh: "清邁", en: "Chiang Mai" },
    year: "2025",
    note: { zh: "旅居一個月", en: "A month living there" },
    glow: "rgba(240,180,120,.75)",
    palette: { sky: ["#efb478", "#f8e3b8"], land: ["#6f4c30", "#3d2b1d"], ground: "#8d6c3e", sun: "#fff0c6" },
    photos: [
      p("古城 護城河", "Old city moat", "back", 1.5),
      p("寧曼路 午後", "Nimman afternoon", "back", 0.75),
      p("素帖山 階梯", "Doi Suthep steps", "back", 1.5),
      p("週日夜市", "Sunday night market", "left", 1.33),
      p("雙條車", "Songthaew", "left", 1.5),
      p("寺廟 屋簷", "Temple eaves", "left", 0.8),
      p("稻田 傍晚", "Rice fields at dusk", "right", 0.8),
      p("咖啡店 窗邊", "Café window", "right", 1.5),
      p("市場 早晨", "Morning market", "right", 1.33),
    ],
  },
  {
    id: "islands",
    no: "03",
    name: { zh: "離島旅居", en: "Island Stays" },
    year: "2023–24",
    note: { zh: "臺東 · 綠島 · 馬祖 · 都蘭", en: "Taitung · Green Island · Matsu · Dulan" },
    glow: "rgba(130,200,190,.7)",
    palette: { sky: ["#7cb2c8", "#d9eae3"], land: ["#33604c", "#1e3b2f"], ground: "#3f8090", sun: "#ffffff" },
    photos: [
      p("臺東 海岸線", "Taitung coastline", "back", 1.5),
      p("綠島 燈塔", "Green Island lighthouse", "back", 0.75),
      p("綠島 朝日", "Green Island sunrise", "back", 1.5),
      p("北竿 聚落", "Beigan village", "left", 1.33),
      p("南竿 坑道", "Nangan tunnel", "left", 1.5),
      p("馬祖 港邊", "Matsu harbour", "left", 0.8),
      p("都蘭 背包客棧", "Dulan hostel", "right", 0.8),
      p("都蘭 山", "Dulan mountain", "right", 1.5),
      p("東河 橋", "Donghe bridge", "right", 1.33),
    ],
  },
  {
    id: "on-site",
    no: "04",
    name: { zh: "現場紀錄", en: "On Site" },
    year: "2024–26",
    note: { zh: "g0v summit · 果實藝術創作營", en: "g0v summit · art camp" },
    glow: "rgba(255,210,124,.6)",
    palette: { sky: ["#3a3d4b", "#6c7082"], land: ["#1f2128", "#121318"], ground: "#2b2d36", sun: "#ffd27c" },
    photos: [
      p("主舞台", "Main stage", "back", 1.5),
      p("黑客松 桌面", "Hackathon table", "back", 0.75),
      p("會議走廊", "Conference hallway", "back", 1.5),
      p("創作營 工作桌", "Camp worktable", "left", 1.33),
      p("夜間排練", "Night rehearsal", "left", 1.5),
      p("合照前一刻", "Just before the group photo", "left", 0.8),
      p("田野 訪談", "Field interview", "right", 0.8),
      p("社區 茶園", "Community tea garden", "right", 1.5),
      p("收場", "Wrapping up", "right", 1.33),
    ],
  },
  {
    id: "stone-soup",
    no: "05",
    name: { zh: "石頭湯", en: "Stone Soup" },
    year: "2024–",
    note: { zh: "常態攝影志工 · 人物", en: "Volunteer photographer · portraits" },
    glow: "rgba(230,200,170,.7)",
    palette: { sky: ["#cbb9a6", "#ebe0d3"], land: ["#7c5d4a", "#4b3629"], ground: "#a68b73", sun: "#fff6ea" },
    photos: [
      p("廚房 早晨", "Kitchen morning", "back", 1.5),
      p("備料的手", "Hands prepping", "back", 0.75),
      p("長桌", "Long table", "back", 1.5),
      p("志工 合照", "Volunteers together", "left", 1.33),
      p("等待開飯", "Waiting to eat", "left", 1.5),
      p("笑", "A laugh", "left", 0.8),
      p("洗碗槽", "The sink", "right", 0.8),
      p("收攤", "Packing up", "right", 1.5),
      p("一碗湯", "A bowl of soup", "right", 1.33),
    ],
  },
];

// ---------- 給元件用的「已翻譯」版本 ----------
// 頁面（伺服器端）先挑好語言，再把單純的字串交給互動元件（瀏覽器端）。

export type GalleryPhoto = {
  id: string;
  title: string;
  wall: Wall;
  ar: number;
  src?: string;
  exif?: Exif;
};

export type GalleryRoom = {
  id: string;
  no: string;
  name: string;
  year: string;
  note: string;
  glow: string;
  palette: Palette;
  photos: GalleryPhoto[];
};

export function getRooms(locale: Locale): GalleryRoom[] {
  return rooms.map((r) => ({
    id: r.id,
    no: r.no,
    name: r.name[locale],
    year: r.year,
    note: r.note[locale],
    glow: r.glow,
    palette: r.palette,
    photos: r.photos.map((ph, i) => ({
      id: `${r.no}-${String(i + 1).padStart(2, "0")}`,
      title: ph.title[locale],
      wall: ph.wall,
      ar: ph.ar,
      src: ph.src,
      exif: ph.exif,
    })),
  }));
}

export type PhotoText = {
  hint: string;
  corridor: string;
  roomsUnit: string;
  framesUnit: string;
  enterRoom: string;
  back: string;
  wallGroup: string;
  walls: Record<Wall, string>;
  lookHint: string;
  viewPhoto: string;
  placeholder: string;
  landscape: string;
  portrait: string;
  series: string;
  year: string;
  position: string;
  aperture: string;
  shutter: string;
  iso: string;
  focal: string;
  noExif: string;
  prev: string;
  next: string;
  close: string;
  details: string;
};

export const photoText: Record<Locale, PhotoText> = {
  zh: {
    hint: "點一扇門，走進去",
    corridor: "走廊",
    roomsUnit: "間展間",
    framesUnit: "張照片",
    enterRoom: "展間",
    back: "回到走廊",
    wallGroup: "切換牆面",
    walls: { left: "左牆", back: "正面", right: "右牆" },
    lookHint: "拖曳轉頭 · ← → 換牆 · 點照片看細節 · Esc 離開",
    viewPhoto: "查看細節",
    placeholder: "範例圖",
    landscape: "橫幅",
    portrait: "直幅",
    series: "系列",
    year: "年份",
    position: "位置",
    aperture: "光圈",
    shutter: "快門",
    iso: "感光度",
    focal: "焦距",
    noExif: "範例照片：放上真照片後，這裡會顯示拍攝資料。",
    prev: "上一張",
    next: "下一張",
    close: "關閉",
    details: "照片細節",
  },
  en: {
    hint: "Pick a door and step inside",
    corridor: "Corridor",
    roomsUnit: "rooms",
    framesUnit: "photos",
    enterRoom: "Room",
    back: "Back to corridor",
    wallGroup: "Switch wall",
    walls: { left: "Left", back: "Front", right: "Right" },
    lookHint: "Drag to look around · ← → to turn · click a photo · Esc to leave",
    viewPhoto: "view details",
    placeholder: "Placeholder",
    landscape: "Landscape",
    portrait: "Portrait",
    series: "Series",
    year: "Year",
    position: "Position",
    aperture: "Aperture",
    shutter: "Shutter",
    iso: "ISO",
    focal: "Focal length",
    noExif: "Placeholder image: shooting details will appear once real photos are added.",
    prev: "Previous",
    next: "Next",
    close: "Close",
    details: "Photo details",
  },
};
