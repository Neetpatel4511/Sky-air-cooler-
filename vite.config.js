import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "framer-motion"],
          animation: ["gsap", "@studio-freight/lenis"],
          carousel: ["swiper"],
        },
      },
    },
  },
  server: {
    port: 5173,
  },
});
