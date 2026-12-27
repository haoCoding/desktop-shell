import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // 避免 Vite 清屏时冲掉 Rust 的报错
  clearScreen: false,
  server: {
    // 与 tauri.conf.json 的 devUrl 一致
    port: 1420,
    strictPort: true,
    watch: { ignored: ["**/src-tauri/**"] },
  },
  test: { environment: "jsdom" },
});
