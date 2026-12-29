import { Clase, EFECTOS, MUESTRAS, generar } from "../src/comparacion/sonido";
import { animacion } from "../src/comparacion/tiempo";

/** Hace sonar los efectos siguiendo la posición del video; al saltar de lugar no suena lo que quedó en el medio */
export const crearSonido = () => {
  let ctx: AudioContext | null = null, salida: GainNode | null = null, activo = true, antes = 0;
  const hechos = new Map<string, AudioBuffer>(), ondas = new Map<string, Float32Array<ArrayBuffer>[]>();
  const onda = (c: Clase, n: number) => {
    const id = `${c}${n}`;
    let s = ondas.get(id);
    if (!s) ondas.set(id, (s = generar(c, n)));
    return s;
  };
  // Se preparan de a uno mientras la página está quieta, para que el primer clic no se trabe
  const preparar = (i: number) => { if (i < EFECTOS.length) { onda(EFECTOS[i].c, EFECTOS[i].n); setTimeout(() => preparar(i + 1)); } };
  setTimeout(() => preparar(0), 300);
  const buffer = (k: AudioContext, c: Clase, n: number) => {
    const id = `${c}${n}`;
    let b = hechos.get(id);
    if (!b) { const s = onda(c, n); b = k.createBuffer(s.length, s[0].length, MUESTRAS); for (let i = 0; i < s.length; i++) b.copyToChannel(s[i], i); hechos.set(id, b); }
    return b;
  };
  return {
    /** Los navegadores sólo dejan sonar después de un clic o una tecla: se llama desde ahí */
    despertar() {
      if (typeof AudioContext === "undefined") return;
      if (!ctx) {
        ctx = new AudioContext();
        salida = ctx.createGain();
        salida.gain.value = activo ? 1 : 0;
        salida.connect(ctx.destination);
        for (const e of EFECTOS) buffer(ctx, e.c, e.n);
      }
      if (ctx.state !== "running") ctx.resume().catch(() => undefined);
    },
    activar(si: boolean) {
      activo = si;
      if (ctx && salida) salida.gain.setTargetAtTime(si ? 1 : 0, ctx.currentTime, 0.03);
    },
    seguir(segundo: number, anda: boolean) {
      const paso = segundo - antes, desde = animacion(antes), hasta = animacion(segundo);
      antes = segundo;
      if (!ctx || !salida || !activo || !anda || ctx.state !== "running" || paso <= 0 || paso > 0.4) return;
      for (const e of EFECTOS) {
        if (e.a <= desde || e.a > hasta) continue;
        const fuente = ctx.createBufferSource(), volumen = ctx.createGain(), lugar = ctx.createStereoPanner();
        fuente.buffer = buffer(ctx, e.c, e.n);
        if (e.c !== "exito") fuente.playbackRate.value = 0.96 + Math.random() * 0.08; // nunca dos veces igual
        volumen.gain.value = e.v * (0.85 + Math.random() * 0.3);
        lugar.pan.value = e.x * 0.6;
        fuente.connect(volumen).connect(lugar).connect(salida);
        fuente.start();
      }
    },
  };
};
