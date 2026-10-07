// Verifica que cada archivo .md/.yaml citado entre backticks dentro del plugin exista.
// Uso: node evals/check-refs.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'plugins', 'project-orchestrator-ux');
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    e.isDirectory() ? walk(p) : files.push(p);
  }
})(root);

const names = new Set(files.map(f => path.basename(f)));
// Archivos que el plugin crea en el proyecto del usuario, no dentro del plugin.
const projectFiles = new Set(['project.yaml', 'CLAUDE.md', 'SOURCE.md', 'IMPORT-MAP.md', 'CHANGES.md', 'MODULE.md', 'HANDOFF.md', 'preferences.yaml', 'spec.md']);
let broken = 0;
for (const f of files.filter(f => f.endsWith('.md'))) {
  const text = fs.readFileSync(f, 'utf8');
  for (const m of text.matchAll(/`([\w\-/.${}]+\.(?:md|yaml))`/g)) {
    const base = path.basename(m[1]);
    if (m[1].includes('<') || projectFiles.has(base) || names.has(base)) continue;
    console.log(`Referencia rota: ${path.relative(root, f)} → ${m[1]}`);
    broken++;
  }
}
console.log(`${files.length} archivos, ${broken} referencias rotas`);
process.exit(broken ? 1 : 0);
