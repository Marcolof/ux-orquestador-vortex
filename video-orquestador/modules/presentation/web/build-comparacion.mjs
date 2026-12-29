import { build } from "esbuild";
import fs from "fs";
import { vigencia } from "./vigencia.mjs";
const atras = vigencia()?.cambios ?? [];
if (atras.length) console.warn("Ojo, el video no coincide con el plugin de hoy:\n- " + atras.join("\n- "));
fs.mkdirSync("dist/comparacion", { recursive: true });
const r = await build({
  entryPoints: ["web/comparacion.tsx"], bundle: true, minify: true, write: false,
  format: "iife", jsx: "automatic", target: "es2020", loader: { ".wav": "binary" },
  define: { "process.env.NODE_ENV": '"production"' },
});
const js = r.outputFiles[0].text.replace(/<\/script/g, "<\\/script");
const css = fs.readFileSync("web/comparacion.css", "utf8");
fs.writeFileSync("dist/comparacion/index.html", `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>El nuevo Orquestador UX</title><style>${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`);
console.log("OK", (fs.statSync("dist/comparacion/index.html").size / 1e6).toFixed(2), "MB");
