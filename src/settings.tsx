import { invoke } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { LazyStore } from "@tauri-apps/plugin-store";
import { createContext, type ReactNode, useContext, useState } from "react";
import i18n from "./i18n";

export interface Settings {
  theme: "system" | "light" | "dark";
  language: "zh" | "en";
}

const store = new LazyStore("settings.json");

export async function loadSettings(): Promise<Settings> {
  return {
    theme: "system",
    language: navigator.language.startsWith("zh") ? "zh" : "en",
    ...(await store.get<Partial<Settings>>("settings")),
  };
}

export async function applySettings({ theme, language }: Settings) {
  await i18n.changeLanguage(language);
  document.documentElement.lang = language;
  // 设置窗口主题会同时改变 WebView 的 prefers-color-scheme，样式只需写媒体查询；null 表示跟随系统
  await getCurrentWindow().setTheme(theme === "system" ? null : theme);
  await invoke("set_tray_labels", { show: i18n.t("tray.show"), quit: i18n.t("tray.quit") });
}

interface SettingsContextValue {
  settings: Settings;
  update: (patch: Partial<Settings>) => Promise<void>;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ initial, children }: { initial: Settings; children: ReactNode }) {
  const [settings, setSettings] = useState(initial);

  async function update(patch: Partial<Settings>) {
    const next = { ...settings, ...patch };
    setSettings(next);
    await store.set("settings", next);
    await applySettings(next);
  }

  return <SettingsContext value={{ settings, update }}>{children}</SettingsContext>;
}

export function useSettings() {
  return useContext(SettingsContext)!;
}
