import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

export const sans = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
}).fontFamily;
export const mono = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
}).fontFamily;

export const W = 1920;
export const H = 1080;
export const FPS = 30;
// Las escenas se definen sobre una línea de tiempo interna de 180 s y el video dura 120 s:
// todo se reproduce TIME_SCALE veces más rápido. SCENES y los tiempos de Video.tsx/script.ts
// están en segundos de la línea interna; para segundos reales, dividir por TIME_SCALE.
export const TIMELINE = 180;
export const DURATION = 120;
export const TIME_SCALE = TIMELINE / DURATION;
export const TOTAL = DURATION * FPS;

// Fondo claro, texto oscuro y tres acentos: entrada / procesamiento / resultados.
export const C = {
  bg: "#F5F6FA",
  ink: "#121A2F",
  mute: "#68718F",
  line: "#D5DAE8",
  card: "#FFFFFF",
  in: "#2563EB",
  inTint: "#E6EEFF",
  proc: "#7C3AED",
  procTint: "#F0E8FF",
  out: "#0E9F6E",
  outTint: "#DFF6EC",
  warn: "#D97706",
  warnTint: "#FDF0DC",
  exec: "#D97706",
};

// Escenas: [inicio, fin] en segundos.
export const SCENES = [
  { n: 1, title: "Un pedido inicia el trabajo", a: 0, b: 15 },
  { n: 2, title: "Las piezas que orientan al modelo", a: 15, b: 35 },
  { n: 3, title: "Reconoce el proyecto y clasifica el trabajo", a: 35, b: 60 },
  { n: 4, title: "Pregunta sólo lo necesario", a: 60, b: 80 },
  { n: 5, title: "Encuentra quién hace cada parte", a: 80, b: 105 },
  { n: 6, title: "Actualiza el proyecto sin pisar lo aprobado", a: 105, b: 130 },
  { n: 7, title: "El HUB, cuando suma", a: 130, b: 160 },
  { n: 8, title: "La respuesta cierra el ciclo", a: 160, b: 180 },
];
