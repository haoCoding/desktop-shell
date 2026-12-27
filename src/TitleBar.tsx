import { getCurrentWindow } from "@tauri-apps/api/window";
import { Minus, Square, X } from "lucide-react";
import { useTranslation } from "react-i18next";

// macOS 保留系统自带的红绿灯按钮（见 tauri.macos.conf.json），只需给它们留出位置
const isMac = navigator.userAgent.includes("Mac");

export function TitleBar() {
  const { t } = useTranslation();
  const appWindow = getCurrentWindow();

  return (
    <header className={isMac ? "titlebar mac" : "titlebar"} data-tauri-drag-region>
      <span className="title">{document.title}</span>
      {!isMac && (
        <div className="window-buttons">
          <button aria-label={t("window.minimize")} onClick={() => appWindow.minimize()}>
            <Minus size={16} />
          </button>
          <button aria-label={t("window.maximize")} onClick={() => appWindow.toggleMaximize()}>
            <Square size={13} />
          </button>
          <button className="close" aria-label={t("window.close")} onClick={() => appWindow.close()}>
            <X size={16} />
          </button>
        </div>
      )}
    </header>
  );
}
