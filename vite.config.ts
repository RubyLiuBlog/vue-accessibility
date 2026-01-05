import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "VueAccessibilityPlugin",
      fileName: (format) => `vue-accessibility-plugin.${format}.js`,
    },
    rollupOptions: {
      external: ["vue"],
      output: {
        globals: {
          vue: "Vue",
        },
        assetFileNames: (assetInfo) => {
          const result: string[] = [];
          assetInfo.names.forEach((name) => {
            if (name === "style.css") {
              result.push("vue-accessibility-plugin.css");
            } else {
              result.push(name);
            }
          });
          return result.join("");
        },
      },
    },
  },
});
