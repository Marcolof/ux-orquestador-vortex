import { build } from "esbuild";
import fs from "fs";
fs.mkdirSync("dist", { recursive: true });
const r = await build({
  entryPoints: ["web/main.tsx"], bundle: true, minify: true, write: false,
  format: "iife", jsx: "automatic", target: "es2020",
  define: { "process.env.NODE_ENV": '"production"' },
});
const js = r.outputFiles[0].text.replace(/<\/script/g, "<\/script");
fs.writeFileSync("dist/index.html", `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Orquestador UX 0.4.0</title><style>html,body{margin:0;background:#F5F6FA}</style></head><body><div id="root"></div><script>${js}</script></body></html>`);
console.log("OK", (fs.statSync("dist/index.html").size / 1e6).toFixed(2), "MB");
