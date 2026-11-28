import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",

    setupFiles: "./src/test/setup.ts",

    css: false,
    alias: {
      ".css": "identity-obj-proxy",
      ".scss": "identity-obj-proxy",
    },

    // 3. Оптимизируем пулы Vitest 3 для работы в Windows без утечки дескрипторов
    pool: "forks",
    fileParallelism: false,

    server: {
      deps: {
        inline: [
          "@mui/x-data-grid",
          "@mui/material",
          "@emotion/react",
          "@emotion/styled",
        ],
      },
    },
  },
});
