import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = path.dirname(fileURLToPath(import.meta.url));
const assetsRoot = path.join(root, "assets");
const PREFIXES = ["/uploads/themes/aquapure-water-purifier/assets/", "/assets/"];
const MIME = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };

// Serves the local assets/ folder the same way the theme host does.
function localThemeAssets() {
  const handler = (req, res, next) => {
    const url = (req.url || "").split("?")[0];
    const prefix = PREFIXES.find((p) => url.startsWith(p));
    if (!prefix) return next();
    const file = path.resolve(assetsRoot, decodeURIComponent(url.slice(prefix.length)));
    if (!file.startsWith(assetsRoot + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return next();
    res.setHeader("Content-Type", MIME[path.extname(file).toLowerCase()] || "application/octet-stream");
    fs.createReadStream(file).pipe(res);
  };
  return {
    name: "local-theme-assets",
    configureServer: (server) => void server.middlewares.use(handler),
    configurePreviewServer: (server) => void server.middlewares.use(handler),
    closeBundle: () => fs.cpSync(assetsRoot, path.join(root, "dist", "assets"), { recursive: true }),
  };
}

export default defineConfig({
  plugins: [react(), localThemeAssets()],
  // Components use the host import path "../../../lib/*"; point it at ./lib locally.
  resolve: { alias: [{ find: /^(\.\.\/){3}lib\//, replacement: path.join(root, "lib") + "/" }] },
  define: { "process.env.NEXT_PUBLIC_THEME_ASSET_BASE": "window.__THEME_ASSET_BASE__" },
});
