import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  base: "/lucerne/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@shared", replacement: path.resolve(import.meta.dirname, "shared") },
      { find: "@assets", replacement: path.resolve(import.meta.dirname, "attached_assets") },
      { find: "@", replacement: path.resolve(import.meta.dirname, "client", "src") },
      { find: "zustand/middleware", replacement: path.resolve(import.meta.dirname, "shims", "zustand-middleware.ts") },
      { find: "zustand", replacement: path.resolve(import.meta.dirname, "shims", "zustand.ts") },
      { find: "firebase/app", replacement: path.resolve(import.meta.dirname, "shims", "firebase-app.ts") },
      { find: "firebase/auth", replacement: path.resolve(import.meta.dirname, "shims", "firebase-auth.ts") },
      { find: "react-image-crop", replacement: path.resolve(import.meta.dirname, "shims", "react-image-crop.tsx") },
      { find: "jsbarcode", replacement: path.resolve(import.meta.dirname, "shims", "jsbarcode.ts") },
      { find: "exceljs", replacement: path.resolve(import.meta.dirname, "shims", "exceljs.ts") },
      { find: "jszip", replacement: path.resolve(import.meta.dirname, "shims", "jszip.ts") },
      { find: "drizzle-orm/pg-core", replacement: path.resolve(import.meta.dirname, "shims", "drizzle-pg.ts") },
      { find: "drizzle-orm", replacement: path.resolve(import.meta.dirname, "shims", "drizzle.ts") },
      { find: "drizzle-zod", replacement: path.resolve(import.meta.dirname, "shims", "drizzle-zod.ts") },
    ],
  },
  root: path.resolve(import.meta.dirname, "client"),
  envDir: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "..", "public", "lucerne"),
    emptyOutDir: true,
  },
  server: {
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
