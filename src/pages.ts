import { House, type LucideIcon, Settings } from "lucide-react";
import type { ComponentType } from "react";
import type { zh } from "./i18n";
import { HomePage } from "./pages/HomePage";
import { SettingsPage } from "./pages/SettingsPage";

interface Page {
  id: keyof typeof zh.nav;
  icon: LucideIcon;
  component: ComponentType;
}

export const pages: Page[] = [
  { id: "home", icon: House, component: HomePage },
  { id: "settings", icon: Settings, component: SettingsPage },
];
