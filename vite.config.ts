import { defineConfig } from "vite";
import { fresh } from "@fresh/plugin-vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    fresh(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [],
      devOptions: { enabled: true },
      manifest: {
        name: "Fresh PWA Test",
        short_name: "PWA Test",
        description: "Testing vite-plugin-pwa with Fresh",
        theme_color: "#ffffff",
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html}"],
      },
    })
  ],
});
