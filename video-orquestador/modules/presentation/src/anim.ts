import { Easing, interpolate } from "remotion";

export const E = Easing.bezier(0.16, 1, 0.3, 1);
const base = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** progreso 0→1 con ease entre a y b (segundos) */
export const prog = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], { ...base, easing: E });
export const lin = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], base);
/** ventana de visibilidad: entra en a, sale en b */
export const win = (t: number, a: number, b: number, fi = 0.6, fo = 0.6) =>
  Math.min(prog(t, a, a + fi), 1 - prog(t, b - fo, b));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
/** 0→1→0 en d segundos desde a */
export const bump = (t: number, a: number, d = 1) =>
  Math.sin(lin(t, a, a + d) * Math.PI);
export const hexA = (hex: string, a: number) =>
  hex + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, "0");
