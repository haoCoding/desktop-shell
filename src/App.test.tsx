import { mockIPC, mockWindows } from "@tauri-apps/api/mocks";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { App } from "./App";
import { applySettings, loadSettings, SettingsProvider } from "./settings";

let saved: unknown;
let calls: { cmd: string; args: unknown }[];

beforeEach(() => {
  saved = { language: "zh" };
  calls = [];
  mockWindows("main");
  mockIPC((cmd, args) => {
    calls.push({ cmd, args });
    if (cmd === "plugin:store|load") return 1;
    if (cmd === "plugin:store|get") return [saved, saved !== undefined];
    if (cmd === "plugin:store|set") saved = (args as { value: unknown }).value;
  });
});

test("已保存的设置覆盖默认值，缺少的字段用默认值", async () => {
  expect(await loadSettings()).toEqual({ theme: "system", language: "zh" });
});

test("切换语言后界面、托盘文字和保存的设置一起更新", async () => {
  const settings = await loadSettings();
  await applySettings(settings);
  render(
    <SettingsProvider initial={settings}>
      <App />
    </SettingsProvider>,
  );

  fireEvent.click(screen.getByRole("button", { name: "设置" }));
  fireEvent.change(screen.getByLabelText("语言"), { target: { value: "en" } });

  await screen.findByRole("heading", { name: "Settings" });
  expect(saved).toEqual({ theme: "system", language: "en" });
  await waitFor(() =>
    expect(calls).toContainEqual({
      cmd: "set_tray_labels",
      args: { show: "Show window", quit: "Quit" },
    }),
  );
});
