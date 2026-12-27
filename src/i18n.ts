import i18n from "i18next";
import { initReactI18next } from "react-i18next";

export const zh = {
  nav: { home: "首页", settings: "设置" },
  home: { hint: "在 src/pages.ts 里添加你的页面。" },
  settings: {
    theme: "主题",
    themeSystem: "跟随系统",
    themeLight: "浅色",
    themeDark: "深色",
    language: "语言",
  },
  window: { minimize: "最小化", maximize: "最大化/还原", close: "关闭" },
  tray: { show: "显示窗口", quit: "退出" },
};

const en: typeof zh = {
  nav: { home: "Home", settings: "Settings" },
  home: { hint: "Add your pages in src/pages.ts." },
  settings: {
    theme: "Theme",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",
    language: "Language",
  },
  window: { minimize: "Minimize", maximize: "Maximize/Restore", close: "Close" },
  tray: { show: "Show window", quit: "Quit" },
};

i18n.use(initReactI18next).init({
  resources: { zh: { translation: zh }, en: { translation: en } },
  interpolation: { escapeValue: false }, // React 已经做了转义
});

export default i18n;
