// Compara lo que cuenta el video con el plugin de hoy: versión, especialidades, casos de prueba y palabras de instrucciones.
// Uso: npm run vigencia            avisa qué quedó atrás (termina con error si hay algo)
//      npm run vigencia -- --cifras   además trae los números a datos.json; lo nuevo que haya que contar se escribe a mano
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const archivo = path.join(aqui, "../src/comparacion/datos.json");
const raiz = path.join(aqui, "../../../../UX orquestador - 2026 A");
const plugin = path.join(raiz, "plugins/ux-orquestador");

export function vigencia() {
  if (!fs.existsSync(plugin)) return null;
  const palabras = fs.readdirSync(plugin, { recursive: true }).filter((f) => f.endsWith(".md"))
    .reduce((n, f) => n + fs.readFileSync(path.join(plugin, f), "utf8").split(/\s+/).filter(Boolean).length, 0);
  const hoy = {
    version: JSON.parse(fs.readFileSync(path.join(plugin, ".claude-plugin/plugin.json"), "utf8")).version.split(".").slice(0, 2).join("."),
    especialidades: fs.readdirSync(path.join(plugin, "skills")).length,
    casos: JSON.parse(fs.readFileSync(path.join(raiz, "evals/cases.json"), "utf8")).cases.length,
    palabras: Math.round(palabras / 100) * 100,
  };
  const video = JSON.parse(fs.readFileSync(archivo, "utf8"));
  return { hoy, cambios: Object.keys(hoy).filter((k) => hoy[k] !== video[k]).map((k) => `${k}: el video dice ${video[k]}, el plugin ${hoy[k]}`) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = vigencia();
  if (!r) { console.log("No está la carpeta del plugin; no se puede comparar."); process.exit(0); }
  if (!r.cambios.length) { console.log(`Al día con la ${r.hoy.version}.`); process.exit(0); }
  console.log("El video quedó atrás:\n- " + r.cambios.join("\n- ") + "\nRevisá también si la versión trae algo que haya que contar.");
  if (process.argv.includes("--cifras")) { fs.writeFileSync(archivo, JSON.stringify(r.hoy, null, 2) + "\n"); console.log("Números actualizados en datos.json. Falta reconstruir: npm run web:comparacion"); }
  process.exit(process.argv.includes("--cifras") ? 0 : 1);
}
