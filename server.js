import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, "dist");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

if (!fs.existsSync(distDir)) {
  console.warn("dist/ not found. Run `npm run build` before starting server.js.");
}

app.use(
  express.static(distDir, {
    dotfiles: "ignore",
    index: "index.html",
    setHeaders(res, filePath) {
      if (filePath.endsWith(".webmanifest")) {
        res.setHeader("Content-Type", "application/manifest+json; charset=utf-8");
      } else if (filePath.endsWith(".js")) {
        res.setHeader("Content-Type", "application/javascript; charset=utf-8");
      }
    },
  })
);

app.use((req, res) => {
  if (req.method === "GET" && req.accepts("html")) {
    return res.sendFile(path.join(distDir, "index.html"));
  }
  res.status(404).send("Not found");
});

app.listen(PORT, HOST, () => {
  console.log(`Langkah Kecil server listening at http://${HOST}:${PORT}`);
});
