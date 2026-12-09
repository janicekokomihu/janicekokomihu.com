import type { Dictionary } from "./zh";

// 英文字典。型別是 Dictionary，所以欄位只要和中文不一致就會編譯失敗。
// 這是初稿翻譯，請檢查語氣與用字。
const en: Dictionary = {
  site: {
    title: "Janice Kokomi Hu",
    description: "Personal website of Janice Kokomi Hu",
  },
  nav: {
    home: "Home",
    about: "About",
    resume: "Resume",
    photography: "Photography",
    blog: "Blog",
    contact: "Contact",
  },
  languageSwitcher: { label: "Switch language" },
  footer: { copyright: "© Janice Kokomi Hu" },
  home: {
    greeting: "Hello, I'm",
    name: "Janice Kokomi Hu",
    nativeName: "胡心菱",
    intro:
      "I'm learning software development. This is my personal site, where I'll slowly write down what I learn.",
    location: "📍 Taiwan",
    learning: "🌱 Learning: Git · GitHub · Next.js",
  },
  about: {
    metaTitle: "About",
    bigName: "Janice Hu",
    labels: ["Personal site", "Art student × learning developer", "Taiwan"],
    headline: "Turning curiosity into a website you can wander through.",
    blurb:
      "I'm Hsin-Ling Hu, an Industrial and Information Management student at NCKU. I love photography, fieldwork and civic engagement, and I'm learning to code step by step.",
    ctaResume: "View my resume",
    tags: ["Photography", "Taiwan", "Podcast"],
    scan: {
      status: "Mirror · 1 person identified",
      identified: "Identified",
      nativeName: "胡心菱",
      role: "Role",
      base: "Based in",
      learning: "Learning",
      learningValue: "Git · GitHub · Next.js",
      hint: "Click things in the room to see more",
      camera: { readout: "Fieldwork, events and people", action: "See photography" },
      map: { readout: "Taitung · Green Island · Matsu · Dulan", action: "See travels & experience" },
      mic: { readout: "囝仔麥供喂 · 27 episodes", action: "Listen on Spotify" },
    },
  },
  resume: {
    metaTitle: "Resume",
    title: "Resume",
    description: "Education, experience and skills.",
  },
  photography: {
    metaTitle: "Photography",
    title: "Photography",
    description: "Put on the lens and walk down the corridor: each door is a photo series. (Photos coming soon)",
  },
  blog: {
    metaTitle: "Blog",
    title: "Blog",
    description: "My writing and learning notes will go here. (Work in progress)",
  },
  contact: {
    metaTitle: "Contact",
    title: "Contact",
    description: "Want to chat or collaborate? You can find me here.",
    radio: {
      status: "Receiving",
      tuned: "Connected",
      channel: "Channel",
      presets: "Stations",
      open: "Open",
      copy: "Copy",
      copied: "Copied",
      copyFailed: "Select and copy it manually",
      hint: "← → to tune",
    },
  },
};

export default en;
