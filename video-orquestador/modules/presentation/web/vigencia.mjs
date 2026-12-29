// Compara lo que cuenta el video con el plugin de hoy: versión, especialidades, casos de prueba y palabras de instrucciones.
// También comprueba que la guía de instalación nombre la versión completa y la huella del ZIP que se entrega, y que la página de versiones cuente la última.
// Uso: npm run vigencia            avisa qué quedó atrás (termina con error si hay algo)
//      npm run vigencia -- --cifras   además trae los números a datos.json; lo nuevo que haya que contar se escribe a mano
import fs from "fs";
import path from "path";
import { createHash } from "crypto";
import { fileURLToPath } from "url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const archivo = path.join(aqui, "../src/comparacion/datos.json");
const raiz = path.join(aqui, "../../../../UX orquestador - 2026 A");
const plugin = path.join(raiz, "plugins/ux-orquestador");

function guia() {
  const version = JSON.parse(fs.readFileSync(path.join(plugin, ".claude-plugin/plugin.json"), "utf8")).version;
  const texto = fs.readFileSync(path.join(aqui, "../../installation/index.html"), "utf8");
  const zip = path.join(raiz, `entrega/ux-orquestador-${version}.zip`);
  const faltan = [];
  if (!texto.includes(`ux-orquestador-${version}.zip`)) faltan.push(`no nombra la ${version}`);
  if (!fs.existsSync(zip)) faltan.push(`no está el ZIP de la ${version} para comparar`);
  else if (!texto.includes(createHash("sha256").update(fs.readFileSync(zip)).digest("hex"))) faltan.push("la huella no es la del ZIP que se entrega");
  return faltan;
}

// 6.5.0 figura como 6.5; 6.5.1, completa. La vista tiene que estar generada con ese texto.
function versiones() {
  const version = JSON.parse(fs.readFileSync(path.join(plugin, ".claude-plugin/plugin.json"), "utf8")).version.replace(/\.0$/, "");
  const leer = (f) => fs.readFileSync(path.join(aqui, "../../documentation", f), "utf8");
  if (leer("VERSIONES.md").match(/^## (\S+)/m)?.[1] !== version) return `Falta contar la ${version} arriba de todo en VERSIONES.md.`;
  return leer("versiones.html").includes(`>${version}</h2>`) ? "" : "VERSIONES.md cambió: ejecutá node modules/documentation/build.mjs.";
}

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
  const pendientes = guia();
  if (pendientes.length) { console.log("La guía de instalación quedó atrás:\n- " + pendientes.join("\n- ") + "\nSubí el ZIP a Drive y actualizá versión, link y huella."); process.exitCode = 1; }
  const falta = versiones();
  if (falta) { console.log(falta); process.exitCode = 1; }
  if (!r.cambios.length) { console.log(`El video está al día con la ${r.hoy.version}.`); process.exit(); }
  console.log("El video quedó atrás:\n- " + r.cambios.join("\n- ") + "\nRevisá también si la versión trae algo que haya que contar.");
  if (process.argv.includes("--cifras")) { fs.writeFileSync(archivo, JSON.stringify(r.hoy, null, 2) + "\n"); console.log("Números actualizados en datos.json. Falta reconstruir: npm run web:comparacion"); }
  process.exit(process.argv.includes("--cifras") ? 0 : 1);
}
