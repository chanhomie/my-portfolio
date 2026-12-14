import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      // 페이지 2개: 홈(/)과 AI 영상 제작(/ai-video/)
      input: {
        main: "index.html",
        aiVideo: "ai-video/index.html",
      },
    },
  },
});
