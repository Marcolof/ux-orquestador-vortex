import { Easing, interpolate } from "remotion";

export const FPS = 60;
/** Lo que dura la parte del sistema de diseño; lo que viene después se corre ese tiempo */
export const SISTEMA = 9;
/** Lo que duran las tres partes nuevas: reglas del cliente, autonomía y tutor */
export const NOVEDADES = 19.5;
export const REGLAS = 52.8, AVANZA = 59.3, TUTOR = 65.8;
export const CORRE = SISTEMA + NOVEDADES;
export const DURACION = 55 + CORRE;
export const TOTAL = FPS * DURACION;

export const ESCENAS = [
  { titulo: "Primero fue un manual", a: 0 },
  { titulo: "Ahora es un equipo", a: 6.4 },
  { titulo: "Pedilo con tus palabras", a: 12.8 },
  { titulo: "Frena lo que no debe salir", a: 20.2 },
  { titulo: "Una segunda mirada", a: 28.6 },
  { titulo: "Un cambio y todo lo que mueve", a: 35.8 },
  { titulo: "Consulta lo que falta", a: 43.2 },
  { titulo: "Cada cliente, con sus reglas", a: REGLAS - 0.6 },
  { titulo: "Avanza solo y pregunta lo importante", a: AVANZA - 0.6 },
  { titulo: "Aprendé Figma, paso a paso", a: TUTOR - 0.6 },
  { titulo: "Más capacidad, menos texto", a: 43.2 + CORRE },
];

// La animación está escrita en su propia línea de tiempo. Acá se ajusta el ritmo sin moverla: se saltea o se
// sostiene un momento en el que no hay nada en movimiento. [segundo real, segundo de la animación]
const RITMO: [number, number][] = [[0, 0], [11.5, 11.5], [11.5001, 12.7], [27.6, 28.8], [28, 28.8], [47 + CORRE, 47.8 + CORRE], [48.8 + CORRE, 47.8 + CORRE], [55 + CORRE, 54 + CORRE]];
export const animacion = (s: number) => interpolate(s, RITMO.map((r) => r[0]), RITMO.map((r) => r[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const fijo = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SALIDA = Easing.bezier(0.16, 1, 0.3, 1);
export const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], fijo);
/** 0→1 que frena al llegar */
export const prog = (t: number, a: number, d = 0.8) => interpolate(t, [a, a + d], [0, 1], { ...fijo, easing: SALIDA });
/** 0→1 acelerando, para lo que se va */
export const ida = (t: number, a: number, d = 0.5) => interpolate(t, [a, a + d], [0, 1], { ...fijo, easing: Easing.in(Easing.cubic) });
export const suave = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], { ...fijo, easing: Easing.inOut(Easing.cubic) });
/** resorte: llega, se pasa apenas y se acomoda */
export const resorte = (t: number, a: number, d = 1.1) => {
  const p = lin(t, a, a + d);
  return p >= 1 ? 1 : 1 - Math.exp(-7.5 * p) * Math.cos(7.5 * p);
};
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
/** 0→1→0 */
export const golpe = (t: number, a: number, d = 0.5) => Math.sin(lin(t, a, a + d) * Math.PI);
/** recorre puntos [tiempo, x, y] con aceleración suave entre cada uno */
export const recorrido = (t: number, k: [number, number, number][]) => {
  const eje = (n: 1 | 2) => interpolate(t, k.map((p) => p[0]), k.map((p) => p[n]), { ...fijo, easing: Easing.inOut(Easing.cubic) });
  return { x: eje(1), y: eje(2) };
};
