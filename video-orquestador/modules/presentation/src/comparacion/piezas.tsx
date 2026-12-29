import React from "react";
import { interpolateColors } from "remotion";
import { sans as inter } from "../theme";
import { AVANZA, CORRE, REGLAS, TUTOR, golpe, lin, mix, prog, recorrido, resorte } from "./tiempo";

export const sans = `${inter}, system-ui, "Segoe UI", sans-serif`;
export const K = {
  papel: "#F5F6FA", tinta: "#121A2F", violeta: "#7C3AED", hondo: "#5B21B6", lila: "#F0E8FF", claro: "#C4B5FD",
  verde: "#0E9F6E", ambar: "#F59E0B", rojo: "#FF6B6B", linea: "#D5DAE8", gris: "#56607D", blanco: "#FFFFFF",
};

const ICONOS: Record<string, React.ReactNode> = {
  Orquestar: <><circle cx="12" cy="12" r="3.2" /><circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="M6.5 6.5 9.7 9.7M17.5 6.5l-3.2 3.2M6.5 17.5l3.2-3.2M17.5 17.5l-3.2-3.2" /></>,
  Interfaz: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M9 9v11" /></>,
  Investigación: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>,
  Prototipo: <><path d="M5 3.5 19 11l-6 2-2.5 6z" /></>,
  Presentación: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M12 16v4M8 20h8M10.5 7.8v4.4L14 10z" /></>,
  Hub: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.8" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.8" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.8" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.8" /></>,
  Alineación: <><path d="M12 3v18M4 7h5v4H4zM15 7h5v4h-5zM4 15h5M15 15h5" /></>,
  Accesibilidad: <><circle cx="12" cy="4.6" r="1.8" /><path d="M4.5 8.5c5 1.4 10 1.4 15 0M12 9.6v5M12 14.4 8.8 21M12 14.4l3.2 6.6" /></>,
  Specs: <><path d="M6 3h8.5L19 7.5V21H6zM14 3v5h5M9.5 12.5h6M9.5 16.5h6" /></>,
  Configuración: <><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2.2" /><circle cx="9" cy="17" r="2.2" /></>,
  "Revisión Figma": <><path d="M20.5 11V6.5a2.5 2.5 0 0 0-2.5-2.5H6a2.5 2.5 0 0 0-2.5 2.5v11A2.5 2.5 0 0 0 6 20h5" /><path d="M7.5 8.5h6M7.5 12h3M13.5 17l2.6 2.6 5-5.4" /></>,
  "Tutor Figma": <><path d="M2.5 9 12 4.5 21.5 9 12 13.5z" /><path d="M6.5 11.2v5c3.2 2.6 7.8 2.6 11 0v-5M21.5 9v6" /></>,
};
export const NOMBRES = Object.keys(ICONOS);
export const Icono: React.FC<{ n: string; s: number; c: string }> = ({ n, s, c }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">{ICONOS[n]}</svg>
);

type Forma = {
  x: number; y: number; w: number; h: number; r: number; g: number; c: string; o: number;
  i: [number, number, number, number]; // ícono: dx, dy, tamaño, opacidad
  l: [number, number, number, number]; // nombre: dx, dy, tamaño, opacidad
  k: string;
};
const F = (x: number, y: number, w: number, h: number, r: number, c: string, extra: Partial<Forma> = {}): Forma => ({
  x, y, w, h, r, g: 0, c, o: 1, i: [0, 0, 10, 0], l: [0, 0, 10, 0], k: K.violeta, ...extra,
});

const ANCHOS = [430, 540, 500, 552, 360, 540, 520, 470, 548, 480, 520, 300];
const pagina = (n: number) => F(1090 + ANCHOS[n] / 2, 236 + n * 62, ANCHOS[n], n ? 20 : 36, n ? 10 : 12, n ? "#8E98B8" : K.tinta);
const ficha = (n: number) => F(254 + (n % 6) * 288, n < 6 ? 602 : 870, 268, 244, 34, n ? K.blanco : K.tinta, {
  i: [-74, -58, 72, 1], l: [-108, 66, 31, 1], k: n ? K.violeta : K.blanco,
});
const fila = (n: number) => F(960 + (n - 5.5) * 134, 976, 108, 108, 28, n ? K.blanco : K.tinta, { i: [0, 0, 54, 1], k: n ? K.violeta : K.blanco });
const ELEGIDAS: Record<number, number> = { 7: 660, 1: 1260 };
const elegida = (n: number) => F(ELEGIDAS[n], 716, 540, 168, 42, K.blanco, { i: [-190, 0, 84, 1], l: [-120, 0, 46, 1] });
const barrera = (n: number) => F(1210, 54 + n * 108, 30, 100, 15, K.claro);
const nodo = (n: number) => n === 0 ? F(400, 720, 560, 220, 44, K.violeta)
  : n < 5 ? F(1500, 180 + (n - 1) * 240, 600, 178, 38, K.blanco)
  : n < 9 ? F(680, 720, 26, 26, 13, n === 6 ? K.ambar : K.verde) : F(400, 720, 40, 40, 20, K.violeta);
const cuadro = (n: number) => F(1018 + n * 71.2, 470, 60, 60, 16, K.blanco, { i: [0, 0, 38, 1] });
export const anillo = (n: number, t: number) => {
  const a = (n / NOMBRES.length) * Math.PI * 2 - Math.PI / 2 + Math.max(0, t - 49.6 - CORRE) * 0.16;
  return F(960 + Math.cos(a) * 190, 390 + Math.sin(a) * 190, 76, 76, 38, K.blanco, { i: [0, 0, 40, 1] });
};
// Pantalla en revisión: [mal, bien]
const pantalla = (n: number): [Forma, Forma] => {
  const b = [
    F(1370, 236, 800, 60, 16, K.tinta), F(1160, 432, 380, 268, 24, K.claro), F(1575, 338, 390, 38, 12, K.tinta),
    F(1545, 400, 330, 20, 10, "#AEB6CE"), F(1563, 440, 366, 20, 10, "#AEB6CE"), F(1485, 524, 210, 72, 20, K.violeta),
    F(1090, 742, 240, 256, 24, K.lila), F(1370, 742, 240, 256, 24, K.lila), F(1650, 742, 240, 256, 24, K.lila), F(1370, 916, 800, 14, 7, K.linea), F(1690, 236, 120, 26, 13, K.claro), F(1550, 236, 120, 26, 13, K.claro),
  ][n];
  const m: Record<number, Partial<Forma>> = { 5: { c: "#E9EBF3" }, 4: { x: 1668, w: 580 }, 7: { g: 9, y: 790, x: 1392 } };
  return [{ ...b, ...m[n] }, b];
};
// Lo que ya existe en el sistema de diseño y la pantalla que se arma con eso. La pieza NUEVA es la que falta.
export const muestra = (n: number) => F(190 + (n % 6) * 128, n < 6 ? 744 : 858, 104, 84, 20, SISTEMA_COLOR[n]);
const SISTEMA_COLOR = [K.gris, K.claro, K.gris, "#AEB6CE", "#AEB6CE", K.violeta, K.lila, K.lila, K.lila, K.linea, K.ambar, K.claro];
const armada = (n: number): Forma => [
  F(1405, 180, 710, 60, 16, K.gris), F(1235, 350, 370, 220, 24, K.claro), F(1605, 270, 310, 38, 12, K.gris),
  F(1590, 326, 280, 20, 10, "#AEB6CE"), F(1570, 364, 240, 20, 10, "#AEB6CE"), F(1545, 430, 190, 60, 18, K.violeta),
  F(1165, 785, 230, 230, 24, K.lila), F(1405, 785, 230, 230, 24, K.lila), F(1645, 785, 230, 230, 24, K.lila), F(1405, 930, 710, 14, 7, K.linea),
  FALTA, F(1690, 180, 100, 22, 11, K.claro),
][n];
export const FALTA = F(1405, 565, 710, 100, 24, K.ambar);
export const CREAR = 50.6;
export const NUEVA = 10;

// Reglas del cliente: un índice y los proyectos que lo comparten. [regla, proyecto]
export const VIAJES: [number, number][] = [[0, 0], [2, 1], [1, 2]];
export const reglaY = (i: number) => 330 + i * 150;
export const proyectoY = (i: number) => 270 + i * 270;
export const llega = (i: number) => REGLAS + 2.5 + i * 0.75;
const indice = (n: number) => n === 0 ? F(1180, 540, 420, 780, 40, K.blanco)
  : n < 5 ? F(1180, reglaY(n - 1), 348, 118, 26, K.lila)
  : n < 8 ? F(1650, proyectoY(n - 5), 330, 210, 34, K.blanco)
  : n < 11 ? F(1354, reglaY(VIAJES[n - 8][0]), 24, 24, 12, K.violeta) : F(1180, 200, 24, 24, 12, K.blanco);
// Autonomía: cuatro pasos que siguen solos y uno que espera a la persona.
export const pasoY = (i: number) => 178 + i * 160;
export const hecho = (i: number) => AVANZA + 1.9 + i * 0.5;
export const FRENA = AVANZA + 4;
const tarea = (n: number) => n > 0 && n < 6 ? F(1400, pasoY(n - 1), 800, 132, 32, K.blanco)
  : n > 5 && n < 11 ? F(1600, pasoY(n - 6), 24, 24, 12, K.blanco) : F(1400, pasoY(0), 200, 60, 20, K.blanco);
// Tutor: tres tarjetas desparejas que la persona va ordenando.
export const ordena = (i: number) => TUTOR + 2.9 + i * 0.9;
export const tarjetaY = (i: number) => 440 + i * 200;
const clase = (n: number, bien: boolean): Forma => {
  if (n === 0) return F(1400, 540, 840, 860, 40, K.blanco);
  if (n === 10) return F(162, 648, 56, 56, 28, K.blanco);
  if (n === 11) return F(1400, 218, 720, 124, 34, K.tinta);
  const i = (n - 1) % 3, parte = Math.floor((n - 1) / 3), y = tarjetaY(i);
  const [dx, dw, g] = bien ? [0, 0, 0] : [[-42, -60, -2.5], [34, -110, 2], [-14, 30, -1.5]][i];
  if (parte === 0) return F(1400 + dx, y, 680 + dw, 166, 26, K.lila, { g });
  if (parte === 1) return F(1230 + dx + (bien ? 0 : [22, -8, 40][i]), y - 28, bien ? 250 : [250, 190, 290][i], 28, 12, K.gris, { g });
  return F(1620 + dx + (bien ? 0 : [-90, -30, -170][i]), y + 36, bien ? 160 : [160, 130, 190][i], 54, 17, bien ? K.violeta : [K.violeta, "#9B6CF0", "#6D28D9"][i], { g });
};

const ARREGLO: Record<number, number> = { 5: 32.35, 4: 33.35, 7: 34.45 };

const unir = (a: Forma, b: Forma, p: number, arco = 0): Forma => {
  const q = Math.max(0, Math.min(1, p));
  const dx = b.x - a.x, dy = b.y - a.y, largo = Math.hypot(dx, dy) || 1, curva = Math.sin(q * Math.PI) * arco;
  const par = (u: number[], v: number[]) => u.map((z, j) => mix(z, v[j], j === 3 ? q : p)) as Forma["i"];
  return {
    x: mix(a.x, b.x, p) - (dy / largo) * curva, y: mix(a.y, b.y, p) + (dx / largo) * curva,
    w: Math.max(2, mix(a.w, b.w, p)), h: Math.max(2, mix(a.h, b.h, p)), r: Math.max(0, mix(a.r, b.r, p)), g: mix(a.g, b.g, p), o: mix(a.o, b.o, q),
    c: interpolateColors(q, [0, 1], [a.c, b.c]), k: interpolateColors(q, [0, 1], [a.k, b.k]), i: par(a.i, b.i), l: par(a.l, b.l),
  };
};

export const GOLPES = [{ t: 24.4, y: 540 }, { t: 25.55, y: 702 }];
export const PASO = 26.7;

/** Cuando está puesto, recibe cada viaje de una pieza: así el sonido usa los mismos tiempos que el movimiento */
let anota: ((hasta: Forma, a: number, d: number) => void) | null = null;

const forma = (n: number, t: number): Forma => {
  let f = pagina(n);
  f = { ...f, w: Math.max(2, f.w * prog(t, 0.25 + n * 0.16, 0.7)) };
  f = { ...f, x: 1090 + f.w / 2 };
  const pasar = (hasta: Forma, a: number, d = 1.15, arco = 0) => { anota?.(hasta, a, d); if (t > a) f = unir(f, hasta, resorte(t, a, d), arco); };
  pasar(ficha(n), 6.45 + n * 0.055, 1.35, n % 2 ? 150 : -150);
  pasar(fila(n), 13.95 + n * 0.035, 1.1);
  if (n in ELEGIDAS) pasar(elegida(n), n === 7 ? 17.5 : 17.85, 1.0, 40);
  pasar(barrera(n), 21.35 + Math.abs(n - 4.5) * 0.045, 1.15, 110);
  if (t > 23 && t < 29.5) {
    for (const g of GOLPES) {
      const fuerza = golpe(t, g.t, 0.42) * Math.max(0, 1 - Math.abs(f.y - g.y) / 170);
      f = { ...f, x: f.x + 26 * fuerza, c: interpolateColors(Math.min(1, fuerza * 1.3), [0, 1], [f.c, K.rojo]) };
    }
    const abre = prog(t, PASO + 0.35, 0.5) - prog(t, PASO + 1.55, 0.6);
    if (n === 7 || n === 8) f = { ...f, y: f.y + (n === 7 ? -44 : 44) * abre, h: f.h - 24 * abre, c: interpolateColors(abre, [0, 1], [f.c, K.verde]) };
  }
  const [mal, bien] = pantalla(n);
  pasar(mal, 29.35 + n * 0.045, 1.15, 90);
  if (n in ARREGLO) pasar(bien, ARREGLO[n], 0.9);
  pasar(nodo(n), 36.55 + n * 0.045, 1.15, -110);
  if (n > 4 && n < 9 && t > 39.6) {
    const a = 39.7 + (n - 5) * 0.28, y = 180 + (n - 5) * 240, p = lin(t, a, a + 0.75), e = 1 - (1 - p) ** 2;
    const u = 1 - e, bez = (p0: number, p1: number, p2: number, p3: number) => u ** 3 * p0 + 3 * u * u * e * p1 + 3 * u * e * e * p2 + e ** 3 * p3;
    const s = resorte(t, a + 0.7, 0.8);
    f = { ...f, x: mix(bez(680, 930, 950, 1200), 1730, prog(t, a + 0.7, 0.5)), y: bez(720, 720, y, y), w: mix(26, 66, s), h: mix(26, 66, s), r: 33 };
  }
  if (n !== NUEVA) {
    pasar(muestra(n), 43.95 + n * 0.045, 1.15, 110);
    pasar(armada(n), 46.1 + n * 0.13, 1.05, -120);
  } else {
    pasar({ ...FALTA, w: 40, h: 40, o: 0 }, 43.9, 0.3);
    pasar(armada(n), CREAR, 0.9);
  }
  pasar(indice(n), REGLAS + 0.15 + n * 0.04, 1.15, 110);
  if (n > 7 && n < 11) {
    const i = n - 8, y = proyectoY(VIAJES[i][1]);
    pasar(F(1755, y, 24, 24, 12, K.violeta), llega(i) - 0.6, 0.8, 30);
    pasar(F(1755, y, 64, 64, 32, K.verde), llega(i), 0.8);
  }
  pasar(tarea(n), AVANZA + 0.15 + n * 0.04, 1.15, -110);
  if (n > 5 && n < 10) { pasar(F(1735, pasoY(n - 6), 66, 66, 33, K.verde), hecho(n - 6), 0.9); }
  if (n === 5) pasar(F(1400, pasoY(4) + 38, 800, 208, 36, K.ambar), FRENA, 0.9);
  if (n === 10) pasar(F(1720, pasoY(4) + 38, 96, 96, 48, K.tinta), FRENA + 0.15, 0.9);
  pasar(clase(n, false), TUTOR + 0.15 + n * 0.04, 1.15, 110);
  if (n > 0 && n < 10) pasar(clase(n, true), ordena((n - 1) % 3), 0.9);
  if (n === 10) pasar(F(222, 648, 56, 56, 28, K.blanco), TUTOR + 1.7, 0.6);
  pasar(cuadro(n), 44.0 + CORRE + n * 0.05, 1.15, 120);
  pasar(anillo(n, t), 49.3 + CORRE + n * 0.04, 1.3, -160);
  return f;
};

/** El momento en que cada pieza toca su lugar por primera vez, en cada viaje, y dónde */
export const llegadas = () => {
  const todas: { a: number; x: number }[] = [];
  let n = 0;
  anota = (hasta, a, d) => { if (hasta.o > 0) todas.push({ a: a + d * (Math.PI / 15) + n * 0.004, x: hasta.x }); }; // unas milésimas entre piezas que llegan juntas
  NOMBRES.forEach((_, i) => { n = i; forma(i, 0); });
  anota = null;
  return todas;
};

export const Piezas: React.FC<{ t: number }> = ({ t }) => (
  <>
    {NOMBRES.map((nombre, n) => {
      const f = forma(n, t);
      const alta = t > 6.6 && t < 21.4;
      return (
        <div key={nombre} style={{
          position: "absolute", left: f.x - f.w / 2, top: f.y - f.h / 2, width: f.w, height: f.h, borderRadius: f.r, background: f.c, opacity: f.o,
          transform: `rotate(${f.g}deg)`, zIndex: n in ELEGIDAS && t > 17 && t < 22 ? 3 : n > 4 && t > 36.6 && t < 44 ? 4 : 2,
          boxShadow: alta ? "0 18px 44px rgba(45,10,110,.24)" : t > 37 && t < 44 && n > 0 && n < 5 ? "0 14px 40px rgba(20,30,60,.10)" : "none",
        }}>
          {f.i[3] > 0.01 && <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) translate(${f.i[0]}px,${f.i[1]}px)`, opacity: f.i[3], display: "flex" }}><Icono n={nombre} s={Math.max(1, f.i[2])} c={f.k} /></div>}
          {f.l[3] > 0.01 && <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(${f.l[0]}px,-50%) translateY(${f.l[1]}px)`, opacity: f.l[3], fontFamily: sans, fontWeight: 700, fontSize: Math.max(1, f.l[2]), color: n ? K.tinta : K.blanco, whiteSpace: "nowrap", letterSpacing: "-.02em" }}>{nombre}</div>}
          {n > 4 && n < 9 && t > 40 && t < 44.1 && <svg viewBox="0 0 24 24" width={38} height={38} style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)" }} fill="none" stroke={n === 6 ? K.tinta : K.blanco} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round"><path pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(t, 40.65 + (n - 5) * 0.28, 0.45)} opacity={t > 40.65 + (n - 5) * 0.28 ? 1 : 0} d={n === 6 ? "M8.5 6v12M15.5 6v12" : "m5.5 12.5 4.3 4.3 9-9.6"} /></svg>}
        </div>
      );
    })}
  </>
);

export const lupa = (t: number) => recorrido(t, [[30.9, 2060, 120], [32.2, 1485, 524], [32.65, 1485, 524], [33.3, 1690, 440], [33.65, 1690, 440], [34.4, 1385, 770], [34.8, 1385, 770], [35.7, 2120, 980]]);
