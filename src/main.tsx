import { getCurrentWindow } from "@tauri-apps/api/window";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { applySettings, loadSettings, SettingsProvider } from "./settings";
import "./styles.css";

const settings = await loadSettings();
await applySettings(settings);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SettingsProvider initial={settings}>
      <App />
    </SettingsProvider>
  </StrictMode>,
);

// 窗口初始为隐藏（tauri.conf.json 的 visible: false），主题生效后再显示，避免启动时闪一下错误的主题
await getCurrentWindow().show();
