import clicMouse from "./grabaciones/mouse-click.wav";
import hoja from "./grabaciones/page-turn.wav";
import llave from "./grabaciones/switch.wav";
import viento from "./grabaciones/whoosh.wav";
import { CREAR, FRENA, GOLPES, PASO, hecho, llega, llegadas, ordena } from "./piezas";
import { AVANZA, CORRE, REGLAS, TUTOR } from "./tiempo";

// Efectos de sonido armados con grabaciones reales (grabaciones/), recortadas y apagadas acá mismo. Lo único afinado
// es el aviso de éxito. Los momentos de los golpes salen del propio movimiento (piezas.tsx).
export const MUESTRAS = 44100;
export type Clase = "aire" | "tic" | "clic" | "tecla" | "tope" | "wish" | "exito" | "conteo";
/** a: momento · v: volumen · n: variante · x: lugar en pantalla, de -1 a 1 */
export type Efecto = { a: number; c: Clase; v: number; n: number; x: number };
export const VARIANTES = 12;

const azar = (semilla: number) => { let s = 7919 * (semilla + 3); return () => { s = (s * 16807) % 2147483647; return (s / 2147483647) * 2 - 1; }; };

/** Lee un WAV de 16 bits y lo deja en un solo canal */
const leer = (archivo: unknown) => {
  const b = archivo as Uint8Array; // así lo entrega build-comparacion.mjs
  const d = new DataView(b.buffer, b.byteOffset, b.byteLength), canales = d.getUint16(22, true);
  let p = 12;
  while (d.getUint32(p, false) !== 0x64617461) p += 8 + d.getUint32(p + 4, true); // busca "data"
  const n = Math.floor(d.getUint32(p + 4, true) / 2 / canales), s = new Float32Array(n);
  for (let i = 0; i < n; i++) for (let c = 0; c < canales; c++) s[i] += d.getInt16(p + 8 + (i * canales + c) * 2, true) / 32768 / canales;
  return s;
};
const CLIC = leer(clicMouse), LLAVE = leer(llave), HOJA = leer(hoja), VIENTO = leer(viento);

type Corte = { de: number; a: number; vel: number; v: number; tapa: number; desde?: number; fino?: number; onda?: boolean };
/** Suma un pedazo de grabación. vel: velocidad · tapa: hasta qué agudo pasa · fino: desde qué agudo · onda: entra y sale de a poco */
const pega = (s: Float32Array, g: Float32Array, { de, a, vel, v, tapa, desde = 0, fino = 0, onda }: Corte) => {
  const k = 1 - Math.exp((-2 * Math.PI * tapa) / MUESTRAS), kf = 1 - Math.exp((-2 * Math.PI * fino) / MUESTRAS);
  const largo = Math.floor(((a - de) / vel) * MUESTRAS), o = Math.round(desde * MUESTRAS);
  let u = 0, w = 0, f = 0, h = 0;
  for (let i = 0; i < largo && i + o < s.length; i++) {
    const q = de * MUESTRAS + i * vel, z = Math.floor(q), y = (g[z] ?? 0) + (q - z) * ((g[z + 1] ?? 0) - (g[z] ?? 0)), p = i / largo;
    u += k * (y - u); w += k * (u - w); // dos pasadas: le sacan el filo
    f += kf * (w - f); h += kf * (w - f - h);
    s[i + o] += v * (fino ? w - f - h : w) * (onda ? Math.sin(Math.PI * p ** 0.7) ** 2 : Math.min(1, i / 40, (largo - i) / (largo * 0.35)));
  }
};

/** Una nota de vidrio, blanda: sólo para lo que sale bien */
const brilla = (s: Float32Array, f: number, desde: number, v: number, cae: number) => {
  for (let i = Math.round(desde * MUESTRAS); i < s.length; i++) {
    const t = i / MUESTRAS - desde, w = 2 * Math.PI * f * t;
    s[i] += v * (1 - Math.exp(-t / 0.006)) * Math.exp(-cae * t) * (Math.sin(w) + 0.12 * Math.exp(-9 * t) * Math.sin(2.01 * w) + 0.05 * Math.exp(-22 * t) * Math.sin(3.9 * w));
  }
};

/** Deja pasar una franja ancha alrededor de f; con q bajo no se oye como nota */
const franja = (f: number, q: number) => {
  const w = (2 * Math.PI * f) / MUESTRAS, al = Math.sin(w) / (2 * q), a0 = 1 + al, c = Math.cos(w);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return (x: number) => { const y = (al * (x - x2) + 2 * c * y1 - (1 - al) * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; };
};

/** Un contacto: roce que se apaga. capas: [franja, ancho, cuánto suena, milésimas que dura] */
const toca = (s: Float32Array, desde: number, v: number, capas: [number, number, number, number][], r: () => number) => {
  const o = Math.round(desde * MUESTRAS);
  for (const [f, q, cuanto, ms] of capas) {
    const pasa = franja(f, q), nivel = (cuanto * v) / Math.sqrt(f / q / 1000);
    for (let i = 0; i + o < s.length; i++) {
      const t = i / MUESTRAS;
      s[i + o] += nivel * pasa(r() * (1 - Math.exp(-t / 0.0004)) * Math.exp((-t * 1000 * 2.3) / ms));
    }
  }
};

/** Aire que pasa: sube despacio, se va y nunca es parejo */
const sopla = (s: Float32Array, brillo: number, cresta: number, r: () => number) => {
  let a = 0, b = 0, grave = 0, rafaga = 0, meta = 0;
  for (let i = 0; i < s.length; i++) {
    const p = i / s.length, sube = Math.sin(Math.PI * p ** cresta) ** 2;
    if (i % 2600 === 0) meta = r();
    rafaga += 0.0004 * (meta - rafaga);
    const k = 1 - Math.exp((-2 * Math.PI * (300 + brillo * sube * (1 + 0.35 * rafaga))) / MUESTRAS);
    a += k * (r() - a); b += k * (a - b); grave += 0.022 * (b - grave);
    s[i] += (b - grave) * sube * (1 + 0.45 * rafaga);
  }
};

const DURA: Record<Clase, number> = { aire: 1.15, tic: 0.09, clic: 0.13, tecla: 0.06, tope: 0.24, wish: 0.26, exito: 1.3, conteo: 0.016 };

/** Genera el sonido (izquierda y derecha) con su pico en 1; el volumen lo pone cada efecto */
export const generar = (c: Clase, n: number): Float32Array<ArrayBuffer>[] => {
  const g = azar(n * 5 + 1), m = 1 + g() * 0.22, junta = 0.009 + 0.004 * g(), cuerpo = 1 + 0.35 * g();
  const canales = [0, 1].map((lado) => {
    const s = new Float32Array(Math.round((DURA[c] + (c === "aire" ? 0.12 * (n % 4) : 0)) * MUESTRAS));
    // El golpe es el mismo en los dos oídos; la sala, no
    const r = azar(n * 5 + 2), sala = azar(n * 5 + 3 + lado);
    const golpe = n % 2 ? { de: 0.212, a: 0.243 } : { de: 0.117, a: 0.148 }; // apretar y soltar el botón
    if (c === "aire") {
      sopla(s, 700 + 170 * (n % 4), 0.6 + 0.1 * (n % 3), sala);
      pega(s, HOJA, { de: 0.06, a: 0.33, vel: 0.3 + 0.02 * lado, v: 0.05, tapa: 2200, desde: 0.12, onda: true });
      pega(s, VIENTO, { de: 0, a: 0.154, vel: 0.17 + 0.01 * lado, v: 0.05, tapa: 900, desde: 0.1, onda: true });
    }
    if (c === "tic") {
      pega(s, CLIC, { ...golpe, vel: 0.62 * m, v: 1, tapa: 3300 * cuerpo });
      pega(s, LLAVE, { de: 0.117, a: 0.17, vel: 0.95 * m, v: 0.45 * cuerpo, tapa: 1300 });
    }
    if (c === "clic") {
      pega(s, LLAVE, { de: 0.096, a: 0.2, vel: 0.88 * m, v: 1, tapa: 4200 });
      pega(s, CLIC, { de: 0.212, a: 0.243, vel: 0.6 * m, v: 0.35, tapa: 3600, desde: 0.05 + junta });
    }
    if (c === "tecla") pega(s, CLIC, { ...golpe, vel: 0.7 * m, v: 1, tapa: 1500 });
    // Seco: sólo el primer instante del clic, sin cuerpo ni sala
    if (c === "conteo") pega(s, CLIC, { de: n % 2 ? 0.2135 : 0.119, a: n % 2 ? 0.2255 : 0.131, vel: 0.92 * (1 + (m - 1) * 0.3), v: 1, tapa: 9000, fino: 2600 });
    if (c === "tope") {
      toca(s, 0, 1, [[130, 0.8, 1.3, 75], [420, 0.7, 0.6, 26]], r);
      pega(s, LLAVE, { de: 0.117, a: 0.2, vel: 0.5, v: 0.8, tapa: 1500 });
    }
    if (c === "wish") {
      const de = 0.09 + 0.012 * (n % 5), dura = 0.13 + 0.02 * (n % 4);
      pega(s, HOJA, { de, a: de + dura, vel: 0.95 * m + 0.01 * lado, v: 1, tapa: 12000, fino: 4200, onda: true });
    }
    if (c === "exito") {
      const d = lado ? 1.0008 : 0.9994; // apenas distinto en cada oído, para que se abra
      const notas = [[1318.5, 1975.5], [1975.5], [1318.5, 1975.5, 2637]][n];
      notas.forEach((f, i) => brilla(s, f * d, 0.008 + i * 0.09, i ? 0.8 : 1, n === 2 ? 4.5 : 7));
      pega(s, CLIC, { de: 0.117, a: 0.148, vel: 0.62, v: 0.5, tapa: 3600 });
      for (const [t, v] of [[0.067 + 0.013 * lado, 0.16], [0.131 + 0.017 * lado, 0.1]]) for (let i = s.length - 1, z = Math.round(t * MUESTRAS); i >= z; i--) s[i] += v * s[i - z];
    }
    if (c === "tic" || c === "clic" || c === "tope") toca(s, 0.004, 0.02, [[1300, 0.5, 1, c === "tope" ? 120 : 45]], sala);
    const fin = Math.round(s.length * 0.3);
    return s.map((q, i) => q * Math.min(1, (s.length - 1 - i) / fin));
  });
  const pico = Math.max(...canales.map((s) => s.reduce((q, z) => Math.max(q, Math.abs(z)), 0)));
  return canales.map((s) => s.map((q) => q / pico));
};

const V: Record<Clase, number> = { aire: 0.055, tic: 0.12, clic: 0.13, tecla: 0.045, tope: 0.2, wish: 0.024, exito: 0.06, conteo: 0.04 };
let cuenta = 0;
const e = (c: Clase, a: number, x = 0, v = 1): Efecto => ({ c, a, n: (cuenta++ * 5) % VARIANTES, x, v: V[c] * v });
const exito = (a: number, n: 0 | 1 | 2, x = 0): Efecto => ({ ...e("exito", a, x), n });
const serie = (k: number, f: (i: number) => Efecto) => Array.from({ length: k }, (_, i) => f(i));
const lado = (x: number) => Math.max(-1, Math.min(1, x / 960 - 1));

/** Las piezas llegan en tandas. De cada tanda suenan las que se distinguen (las que caen casi juntas son un solo golpe)
 *  y se acentúa una punta: cada tanda crece, se apaga o rebota, así ninguna suena igual a la anterior. */
const tandas = () => {
  const grupos: { a: number; x: number }[][] = [];
  for (const p of llegadas().sort((q, z) => q.a - z.a)) {
    const g = grupos[grupos.length - 1], u = g?.[g.length - 1];
    if (!u || p.a - u.a > 0.3) grupos.push([p]);
    else if (p.a - u.a > 0.062 + 0.022 * Math.sin(p.a * 9)) g.push(p);
  }
  return grupos.flatMap((g, k) => g.map((p, i) => {
    const q = g.length < 2 ? 1 : i / (g.length - 1);
    const forma = g.length < 3 ? 0.85 : [0.25 + 0.75 * q ** 2, 1 - 0.8 * q ** 0.6, i % 3 ? 0.28 : 0.9 - 0.3 * q][k % 3];
    return e("tic", p.a, lado(p.x), forma);
  }));
};

/** Un golpe seco por tramo de cada cifra: sigue la misma curva que el número (suave, 1,2 s), así se frena con él */
const conteo = () => {
  const cuando = (q: number) => 1.2 * (q < 0.5 ? Math.cbrt(q / 4) : 1 - Math.cbrt((1 - q) * 2) / 2);
  const todos = [45.3, 45.7, 46.1].flatMap((a) => Array.from({ length: 12 }, (_, i) => ({ a: a + CORRE + cuando((i + 1) / 12.15), fin: i === 11 }))).sort((p, q) => p.a - q.a);
  let antes = 0;
  return todos.filter((p) => { const va = p.fin || p.a - antes > 0.042; if (va) antes = p.a; return va; }).map((p) => e("conteo", p.a, 0.1, p.fin ? 1.35 : 0.8));
};

/** Letras del pedido que se oyen al tipear: no todas, y ninguna en los espacios */
const PULSOS = [0, 2, 5, 8, 10, 14, 16, 19, 22, 26, 29, 33, 36];

export const EFECTOS: Efecto[] = [
  ...tandas(),
  // Aire sólo cuando la historia cambia de tema
  ...[6.2, 21.2, 36.4, REGLAS, TUTOR, 49.1 + CORRE].map((a, i) => e("aire", a, i % 2 ? 0.3 : -0.2)),
  // 1 · Se escriben los renglones del manual, cada vez más bajo
  ...serie(5, (i) => e("tecla", 0.35 + i * 0.32 + (i % 2) * 0.05, 0.3, 1 - i * 0.16)),
  // 3 · Se tipea el pedido, con pausas entre palabras, y se envía
  ...PULSOS.map((i) => e("tecla", 15.02 + (i / 38) * 1.75, -0.2 + i * 0.012, i % 4 ? 0.65 : 1)), e("clic", 17.02, 0.4),
  // 4 · Dos frenadas y un paso libre
  ...GOLPES.map((g) => e("tope", g.t, 0.2)), exito(PASO + 1.62, 0, 0.5),
  // 5 · El visto bueno
  exito(35.08, 0, 0.6),
  // 6 · Cuatro avisos que viajan y llegan
  ...serie(4, (i) => e("tic", 40.5 + i * 0.28, 0.6, i === 3 ? 1 : 0.55)), exito(41.5, 1, 0.5),
  // 7 · La respuesta a la consulta
  e("clic", CREAR - 0.2, 0.6), exito(CREAR + 0.3, 0, 0.4),
  // 8 · Las reglas llegaron a todos los proyectos
  exito(llega(2) + 0.35, 1, 0.6),
  // 9 · La pregunta en lo delicado
  e("clic", FRENA + 0.85, 0.7),
  // 10 · Se enciende el tutor
  e("clic", TUTOR + 1.75, -0.7), exito(ordena(2) + 0.72, 0, 0.4),
  // 11 · El cierre
  e("clic", 50.1 + CORRE, 0, 0.8), exito(50.75 + CORRE, 2),
  // Lo más chiquito, casi al borde de no oírse: títulos que suben, líneas que se dibujan, la lupa, los tildes
  ...[0.5, 7.3, 14.3, 22.4, 30.3, 37.5, 44.7, REGLAS + 0.8, AVANZA + 0.8, TUTOR + 0.8, 44.5 + CORRE, 50.4 + CORRE].map((a) => e("wish", a + 0.08, -0.5)),
  ...[9.7, 23.95, 31.95, 39.2].map((a) => e("wish", a, -0.5, 1.15)),
  ...[17.2, 17.5, 38.05, ...[0, 1, 2].map((i) => llega(i) - 0.72)].map((a) => e("wish", a, 0.3, 0.9)),
  ...GOLPES.map((g) => e("wish", g.t - 0.45, -0.3, 1.2)), e("wish", PASO + 0.5, 0, 1.2),
  ...[31.4, 32.8, 33.85, 35.05].map((a) => e("wish", a, 0.6)),
  ...serie(4, (i) => e("wish", 39.85 + i * 0.28, 0.2, 0.7)), e("wish", 48.3, 0.4),
  e("wish", TUTOR + 2.3, 0.6), e("wish", ordena(2) + 1, 0.7),
  // Lo que se cuenta: las cifras del final, los pasos que cambian, los avisos y los tildes
  ...conteo(), e("conteo", 39.36, -0.4), e("conteo", 39.44, -0.4, 1.3),
  ...serie(4, (i) => e("conteo", 40.72 + i * 0.28, 0.6)),
  ...serie(4, (i) => e("conteo", hecho(i) + 0.42, 0.7)),
].sort((p, q) => p.a - q.a);
