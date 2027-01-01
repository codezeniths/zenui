import path from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
    dedupe: ["react", "react-dom"],
  },
  optimizeDeps: {
    exclude: ["@codezeniths/zenui"],
    include: [
      "@codezeniths/zenui > @react-three/fiber",
      "@codezeniths/zenui > @react-three/fiber > zustand > use-sync-external-store/shim/with-selector",
      "@codezeniths/zenui > @react-three/fiber > use-sync-external-store/shim/with-selector",
      "@codezeniths/zenui > @react-three/fiber > use-sync-external-store/shim",
    ],
  },
  server: {
    port: 5173,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    chunkSizeWarningLimit: 900,
  },
});
