import { useTranslation } from "react-i18next";
import { type Settings, useSettings } from "../settings";

export function SettingsPage() {
  const { t } = useTranslation();
  const { settings, update } = useSettings();

  return (
    <div className="settings">
      <label>
        {t("settings.theme")}
        <select
          value={settings.theme}
          onChange={(e) => update({ theme: e.target.value as Settings["theme"] })}
        >
          <option value="system">{t("settings.themeSystem")}</option>
          <option value="light">{t("settings.themeLight")}</option>
          <option value="dark">{t("settings.themeDark")}</option>
        </select>
      </label>
      <label>
        {t("settings.language")}
        <select
          value={settings.language}
          onChange={(e) => update({ language: e.target.value as Settings["language"] })}
        >
          <option value="zh">简体中文</option>
          <option value="en">English</option>
        </select>
      </label>
    </div>
  );
}
