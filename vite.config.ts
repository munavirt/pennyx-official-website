import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
  // Pre-render build: bundle GSAP (its plugin files are browser ES modules).
  ssr: {
    noExternal: ["gsap"],
  },
});
