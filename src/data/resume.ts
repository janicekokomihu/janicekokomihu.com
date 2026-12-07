import type { Locale } from "@/i18n/config";

// 履歷資料。要新增或修改經歷，只改這個檔案就好，頁面排版會自動跟著更新。
// 中文與英文各一份，兩邊的區塊與項目順序請保持一致。
// 內容整理自計畫申請書的履歷表；英文為初稿翻譯，請檢查。

export type ResumeItem = {
  period: string; // 時間，例如 "2022.06 起"
  title: string; // 單位或活動名稱
  role?: string; // 角色或成果
  href?: string; // 選填：相關連結
  linkLabel?: string; // 選填：連結要顯示的文字，例如「在 Spotify 收聽」
};

export type ResumeSection = {
  heading: string;
  items: ResumeItem[];
};

const zh: ResumeSection[] = [
  {
    heading: "學歷",
    items: [
      {
        period: "就讀中",
        title: "國立成功大學 工業與資訊管理學系",
        role: "二年級（以特殊選才錄取全校不分系學士學位學程，一年後轉入）",
      },
      {
        period: "2023.09 – 2024.04",
        title: "教育部青年體驗學習計畫 Gap Years（壯遊組）",
        role: "臺東、綠島、馬祖、都蘭旅居",
      },
      {
        period: "2021.09 – 2023.06",
        title: "國立蘭陽女子高級中學",
        role: "畢業",
      },
    ],
  },
  {
    heading: "技能與語言",
    items: [
      {
        period: "技能",
        title: "攝影、平面設計、影片剪輯、插畫、文案",
        href: "https://www.flickr.com/people/janicekokomihu/",
        linkLabel: "攝影作品集（Flickr）",
      },
      { period: "語言", title: "英文 C1、臺語、華語" },
    ],
  },
  {
    heading: "現任與近期經歷",
    items: [
      {
        period: "現任",
        title: "GDG on Campus NCKU（成大 Google 軟體開發社）",
        role: "公關長",
      },
      {
        period: "現任",
        title: "SITCON 2027 學生計算機年會",
        role: "行銷組員",
      },
      { period: "2026", title: "SITCON Camp 2026", role: "隊輔" },
      {
        period: "2026",
        title: "APSIG（Asia Pacific School on Internet Governance）",
        role: "Fellowship",
      },
      {
        period: "2026",
        title: "果實藝術創作營",
        role: "影像組學員兼攝影工作人員",
      },
      {
        period: "進行中",
        title: "Build Up Booster 人才加速器",
        role: "Mentee（絨毛娃娃伴手禮品牌企劃）",
      },
      {
        period: "大學",
        title: "國際永續設計工作坊、超高齡社會下的綠色生活國際工作坊",
        role: "與新加坡、泰國、馬來西亞、日本學生共同田野",
      },
      {
        period: "大學",
        title: "山城共學：嘉義隙頂社區永續發展與地方創生實踐",
        role: "田野調查與轉型建議",
      },
    ],
  },
  {
    heading: "間隔年（2023 – 2025）",
    items: [
      {
        period: "2024.01 – 2024.04",
        title: "都蘭 丹尼歐咖啡背包客棧",
        role: "短期駐店經理",
      },
      { period: "2023.10 起", title: "Lead For Taiwan", role: "行銷公關部" },
      {
        period: "2024.07 起",
        title: "蘭陽青年人文社會工作坊",
        role: "理事暨活動企劃部員",
      },
      {
        period: "2024.10 起",
        title: "人生百味 石頭湯計畫",
        role: "常態攝影志工",
      },
      {
        period: "2024",
        title: "g0v summit 2024",
        role: "紀錄組攝影工作人員",
      },
      {
        period: "壯遊後期",
        title: "日本瀨戶內國際藝術祭",
        role: "志工（票務、接待、導覽）",
      },
      { period: "2025 夏", title: "泰國清邁", role: "旅居一個月" },
    ],
  },
  {
    heading: "高中時期",
    items: [
      {
        period: "2022.06 起",
        title: "LYGSH LGBTQ+ Alliance",
        role: "創辦人、總負責人暨美編",
      },
      {
        period: "2022.10",
        title: "2022 臺灣同志大遊行「高中生串連」隊伍",
        role: "發起與組織",
      },
      {
        period: "2023",
        title: "INPUT 2023 世界公共電視大展",
        role: "臺灣學生代表",
      },
      { period: "2023", title: "LFT 2023 臺北思辨論壇", role: "組長" },
      {
        period: "高二起",
        title: "Podcast「囝仔麥供喂」",
        role: "後臺負責人（共 27 集）",
        href: "https://open.spotify.com/show/5KXBbRVc3pnyF1ys6999wa",
        linkLabel: "在 Spotify 收聽",
      },
    ],
  },
];

const en: ResumeSection[] = [
  {
    heading: "Education",
    items: [
      {
        period: "Present",
        title:
          "National Cheng Kung University — Industrial and Information Management",
        role: "Sophomore (admitted through Special Talent Admission to the university-wide undeclared-major program, then transferred in after one year)",
      },
      {
        period: "2023.09 – 2024.04",
        title:
          "Youth Experiential Learning Program, Ministry of Education — Gap Years track",
        role: "Lived and worked in Taitung, Green Island, Matsu and Dulan",
      },
      {
        period: "2021.09 – 2023.06",
        title: "National Lanyang Girls' Senior High School",
        role: "Graduated",
      },
    ],
  },
  {
    heading: "Skills & Languages",
    items: [
      {
        period: "Skills",
        title:
          "Photography, graphic design, video editing, illustration, copywriting",
        href: "https://www.flickr.com/people/janicekokomihu/",
        linkLabel: "Photography portfolio (Flickr)",
      },
      {
        period: "Languages",
        title: "English (C1), Taiwanese Hokkien, Mandarin Chinese",
      },
    ],
  },
  {
    heading: "Current & Recent",
    items: [
      {
        period: "Present",
        title: "GDG on Campus NCKU (NCKU Google Developer Group)",
        role: "Public Relations Lead",
      },
      {
        period: "Present",
        title: "SITCON 2027 (Students' Information Technology Conference)",
        role: "Marketing Team Member",
      },
      { period: "2026", title: "SITCON Camp 2026", role: "Team Counselor" },
      {
        period: "2026",
        title: "APSIG (Asia Pacific School on Internet Governance)",
        role: "Fellow",
      },
      {
        period: "2026",
        title: "Fruit Art Creation Camp (果實藝術創作營)",
        role: "Photography track participant and event photographer",
      },
      {
        period: "In progress",
        title: "Build Up Booster talent accelerator",
        role: "Mentee (Taiwan-made plush souvenir brand concept)",
      },
      {
        period: "University",
        title:
          "International Sustainable Design Workshop; Green Living in a Super-Aged Society International Workshop",
        role: "Joint fieldwork with students from Singapore, Thailand, Malaysia and Japan",
      },
      {
        period: "University",
        title:
          "Mountain Town Co-learning: Sustainable Development and Regional Revitalization in Xiding Community, Chiayi",
        role: "Fieldwork and transformation proposals",
      },
    ],
  },
  {
    heading: "Gap Years (2023 – 2025)",
    items: [
      {
        period: "2024.01 – 2024.04",
        title: "Danio Coffee Backpackers Hostel, Dulan",
        role: "Short-term acting manager",
      },
      {
        period: "2023.10 – present",
        title: "Lead For Taiwan",
        role: "Marketing & PR team",
      },
      {
        period: "2024.07 – present",
        title: "Lanyang Youth Humanities & Social Workshop",
        role: "Board member & event planning team member",
      },
      {
        period: "2024.10 – present",
        title: "Stone Soup Project (人生百味)",
        role: "Regular volunteer photographer",
      },
      {
        period: "2024",
        title: "g0v summit 2024",
        role: "Documentation team photographer",
      },
      {
        period: "Late gap years",
        title: "Setouchi Triennale, Japan",
        role: "Volunteer (ticketing, hosting, guiding)",
      },
      {
        period: "Summer 2025",
        title: "Chiang Mai, Thailand",
        role: "Lived there for one month",
      },
    ],
  },
  {
    heading: "High School",
    items: [
      {
        period: "2022.06 – present",
        title: "LYGSH LGBTQ+ Alliance",
        role: "Founder, lead organizer & graphic designer",
      },
      {
        period: "2022.10",
        title: "2022 Taiwan LGBT Pride — “High School Students United” team",
        role: "Initiated and organized",
      },
      {
        period: "2023",
        title: "INPUT 2023 (International Public Television Conference)",
        role: "Student delegate from Taiwan",
      },
      {
        period: "2023",
        title: "LFT 2023 Taipei Critical Thinking Forum",
        role: "Team leader",
      },
      {
        period: "From Grade 11",
        title: "Podcast “囝仔麥供喂”",
        role: "Backstage lead (27 episodes)",
        href: "https://open.spotify.com/show/5KXBbRVc3pnyF1ys6999wa",
        linkLabel: "Listen on Spotify",
      },
    ],
  },
];

export const resumeSections: Record<Locale, ResumeSection[]> = { zh, en };
