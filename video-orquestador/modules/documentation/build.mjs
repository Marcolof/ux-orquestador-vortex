// Genera la vista HTML de GUION.md. La fuente editable es GUION.md; guion.html es derivado: no editarlo a mano.
// Uso: node modules/documentation/build.mjs   (desde la raíz del proyecto)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');

function md(src) {
  const out = [];
  const lines = src.replace(/\r/g, "").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l.startsWith("```")) {
      const code = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) code.push(lines[i]);
      out.push(`<pre><code>${esc(code.join("\n"))}</code></pre>`);
    } else if (/^\|.*\|\s*$/.test(l) && /^\|[\s:|-]+\|\s*$/.test(lines[i + 1] || "")) {
      const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(l);
      const rows = [];
      for (i += 2; i < lines.length && /^\|.*\|\s*$/.test(lines[i]); i++) rows.push(cells(lines[i]));
      i--;
      out.push(`<div class="tw"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
    } else if (/^#{1,3} /.test(l)) {
      const n = l.match(/^#+/)[0].length;
      out.push(`<h${n}>${inline(l.replace(/^#+ /, ""))}</h${n}>`);
    } else if (/^\s*[-*] /.test(l)) {
      const items = [];
      for (; i < lines.length && /^\s*[-*] /.test(lines[i]); i++) items.push(lines[i].replace(/^\s*[-*] /, ""));
      i--;
      out.push(`<ul>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>`);
    } else if (/^\s*\d+\. /.test(l)) {
      const items = [];
      for (; i < lines.length && /^\s*\d+\. /.test(lines[i]); i++) items.push(lines[i].replace(/^\s*\d+\. /, ""));
      i--;
      out.push(`<ol>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</ol>`);
    } else if (l.trim()) {
      const p = [l];
      while (i + 1 < lines.length && lines[i + 1].trim() && !/^(#|```|\||\s*[-*] |\s*\d+\. )/.test(lines[i + 1])) p.push(lines[++i]);
      out.push(`<p>${inline(p.join(" "))}</p>`);
    }
  }
  return out.join("\n");
}

// VERSIONES.md: cada versión en su tarjeta, con la fecha y una etiqueta por tipo de cambio.
const TIPOS = { Nuevo: "nuevo", Mejora: "mejora", Corrección: "correccion" };
const tarjetas = (body) => body
  .replace(/<h2>(.*?)<\/h2>\n<p>(.*?)<\/p>\n([\s\S]*?)(?=\n<h2>|$)/g, (_, v, fecha, resto) => {
    const id = /^\d/.test(v) ? "v" + v.replace(/\./g, "-") : "anterior";
    return `<section class="version" aria-labelledby="${id}"><header><h2 id="${id}">${v}</h2><p>${fecha}</p></header>\n${resto}</section>`;
  })
  .replace(/<li><strong>(Nuevo|Mejora|Corrección):<\/strong> (.)/g, (_, t, letra) => `<li><span class="tipo ${TIPOS[t]}">${t}</span><span>${letra.toUpperCase()}`)
  .replace(/(<li><span class="tipo.*?)<\/li>/g, "$1</span></li>");

// Cada .md de la carpeta genera su vista: GUION.md → guion.html, HISTORIAL.md → historial.html.
for (const source of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
  const versiones = source === "VERSIONES.md";
  const body = (versiones ? tarjetas : String)(md(fs.readFileSync(path.join(dir, source), "utf8")));
  const title = (body.match(/<h1>(.*?)<\/h1>/) || [, source])[1].replace(/<[^>]+>/g, "");
  const out = source.replace(/\.md$/, "").toLowerCase() + ".html";
  fs.writeFileSync(path.join(dir, out), `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><link rel="stylesheet" href="docs.css"></head>
<body><header class="bar"><a class="back" href="../../">← Volver al Hub</a>${versiones ? "<span>Versiones</span>" : `<a href="./">Documentación</a>`}</header>
<main class="doc${versiones ? " angosto" : ""}">${body}
${versiones ? "" : `<p class="src">Vista derivada de <code>${source}</code>. Para cambiar el contenido, editar el .md y ejecutar <code>node modules/documentation/build.mjs</code>.</p>`}</main></body></html>
`);
  console.log(`OK ${out} — ${title}`);
}
