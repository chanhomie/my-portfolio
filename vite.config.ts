import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: "index.html",
        detail: "project.html",
        inu: "work/inu/index.html",
        aiVideo: "ai-video/index.html",
      },
    },
  },
});
