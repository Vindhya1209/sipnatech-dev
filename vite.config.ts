import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import history from "connect-history-api-fallback";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),

    // ✅ SPA fallback (for dev routing)
    {
      name: "spa-fallback",
      configureServer(server) {
        server.middlewares.use(
          history({
            disableDotRule: true,
            htmlAcceptHeaders: ["text/html", "application/xhtml+xml"],
          })
        );
      },
    },

    // ✅ Auto-copy .htaccess to dist after build
    {
      name: "copy-htaccess",
      closeBundle() {
        const src = path.resolve(__dirname, ".htaccess");
        const dest = path.resolve(__dirname, "dist/.htaccess");

        if (fs.existsSync(src)) {
          fs.copyFileSync(src, dest);
          console.log("✅ .htaccess file copied to dist folder");
        } else {
          console.warn("⚠️  .htaccess file not found in project root!");
        }
      },
    },
  ].filter(Boolean) as any,

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    outDir: "dist",
  },
}));
