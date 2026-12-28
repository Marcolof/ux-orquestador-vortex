import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import datos from "./datos.json";
import { CREAR, FALTA, FRENA, GOLPES, Icono, K, NOMBRES, NUEVA, PASO, Piezas, VIAJES, hecho, llega, lupa, muestra, ordena, pasoY, proyectoY, reglaY, sans, tarjetaY } from "./piezas";
import { AVANZA, CORRE, FPS, REGLAS, TUTOR, animacion, golpe, ida, lin, mix, prog, recorrido, resorte, suave } from "./tiempo";

const letra = (s: number, c: string, w = 700): React.CSSProperties => ({ fontFamily: sans, fontSize: s, fontWeight: w, color: c, letterSpacing: s > 60 ? "-.045em" : "-.015em", lineHeight: 1.06 });

/** Título que sube palabra por palabra desde una máscara y se va hacia arriba */
const Titulo: React.FC<{ t: number; a: number; b: number; lineas: string[]; x: number; y: number; s: number; c: string; centro?: boolean }> = ({ t, a, b, lineas, x, y, s, c, centro }) => {
  if (t < a || t > b + 0.7) return null;
  let n = 0;
  return (
    <div style={{ position: "absolute", left: centro ? 0 : x, width: centro ? 1920 : undefined, textAlign: centro ? "center" : "left", top: y, ...letra(s, c, 800), whiteSpace: "nowrap", zIndex: 5 }}>
      {lineas.map((l) => (
        <div key={l}>
          {l.split(" ").map((p, j) => {
            const k = n++, e = prog(t, a + k * 0.075, 0.95), f = ida(t, b + k * 0.025, 0.42);
            return (
              <span key={j} style={{ display: "inline-block", overflow: "hidden", padding: "0 .06em .16em", margin: "0 -.06em -.16em", marginRight: ".17em", verticalAlign: "top" }}>
                <span style={{ display: "inline-block", transform: `translateY(${(1 - e) * 115 - f * 120}%) rotate(${(1 - e) * 7}deg)`, transformOrigin: "0 100%" }}>{p}</span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Antes → ahora: la línea de la 0.5 gira y deja ver la de hoy */
const Versus: React.FC<{ t: number; a: number; b: number; gira: number; antes: string; ahora: string; x: number; y: number; oscuro?: boolean }> = ({ t, a, b, gira, antes, ahora, x, y, oscuro }) => {
  if (t < a || t > b + 0.6) return null;
  const e = prog(t, a, 0.7) * (1 - ida(t, b, 0.4)), g = resorte(t, gira, 0.9);
  const cara = (v: string, texto: string, ang: number, nuevo: boolean) => (
    <div style={{ position: "absolute", left: 0, top: 0, display: "flex", alignItems: "center", gap: 18, transform: `rotateX(${ang}deg) translateZ(34px)`, backfaceVisibility: "hidden", whiteSpace: "nowrap", ...letra(36, oscuro ? K.blanco : K.tinta, 600) }}>
      <span style={{ background: nuevo ? (oscuro ? K.blanco : K.violeta) : "transparent", boxShadow: nuevo ? "none" : `inset 0 0 0 3px ${oscuro ? K.claro : K.gris}`, color: nuevo ? (oscuro ? K.hondo : K.blanco) : oscuro ? K.lila : K.gris, borderRadius: 99, padding: "13px 24px", fontWeight: 800, fontSize: 32 }}>{v}</span>
      <span style={{ opacity: nuevo ? 1 : 0.86 }}>{texto}</span>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, height: 68, opacity: e, transform: `translateY(${(1 - prog(t, a, 0.7)) * 30}px)`, perspective: 1400, zIndex: 5 }}>
      <div style={{ transformStyle: "preserve-3d", height: 68, transform: `translateZ(-34px) rotateX(${g * 90}deg)` }}>
        {cara("0.5", antes, 0, false)}
        {cara(datos.version, ahora, -90, true)}
      </div>
    </div>
  );
};

/** Marca de lo que suma esta versión */
const Nuevo: React.FC<{ t: number; a: number; b: number; c: string; texto: string }> = ({ t, a, b, c, texto: color }) => t < a || t > b + 0.6 ? null : (
  <div style={{ position: "absolute", left: 124, top: 226, borderRadius: 99, padding: "13px 26px", background: c, opacity: prog(t, a, 0.7) * (1 - ida(t, b, 0.4)), transform: `translateY(${(1 - prog(t, a, 0.7)) * 30}px)`, zIndex: 5, ...letra(32, color, 800) }}>Nuevo</div>
);

const Bajada: React.FC<{ t: number; a: number; b: number; y: number; c: string; lineas: string[] }> = ({ t, a, b, y, c, lineas }) => t < a || t > b + 0.6 ? null : (
  <div style={{ position: "absolute", left: 124, top: y, ...letra(40, c, 500), lineHeight: 1.35, opacity: prog(t, a, 0.8) * (1 - ida(t, b, 0.4)), transform: `translateY(${(1 - prog(t, a, 0.8)) * 26}px)` }}>{lineas.map((l) => <div key={l}>{l}</div>)}</div>
);

const Tilde: React.FC<{ t: number; a: number; x: number; y: number; s: number }> = ({ t, a, x, y, s }) => t < a ? null : (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{ position: "absolute", left: x - s / 2, top: y - s / 2, zIndex: 5 }} fill="none" stroke={K.blanco} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round"><path d="m5.5 12.5 4.3 4.3 9-9.6" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(t, a, 0.45)} /></svg>
);

/** Color que inunda la pantalla desde un punto */
const Inunda: React.FC<{ t: number; a: number; x: number; y: number; c: string }> = ({ t, a, x, y, c }) => {
  if (t < a) return null;
  const r = suave(t, a, a + 0.95) * 2300;
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: c }} />;
};

/** Cantidades en palabras: si cambia la cantidad de especialidades, también cambian las piezas */
const EN_PALABRAS: Record<number, string> = { 10: "Diez", 11: "Once", 12: "Doce", 13: "Trece" };
if (NOMBRES.length !== datos.especialidades) throw new Error("Las piezas del video no coinciden con las especialidades de datos.json");

const PEDIDO = "Revisá si este checkout es accesible";

const Chip: React.FC<{ t: number; a: number; y: number; icono: "clave" | "nota"; texto: string; reposo: number }> = ({ t, a, y, icono, texto, reposo }) => {
  if (t < a || t > 29.9) return null;
  const choque = a + 0.75, w = 400, tope = 1190 - w / 2;
  const va = lin(t, a, choque) ** 1.7;
  const x = t < choque ? mix(-300, tope, va) : mix(tope, reposo, resorte(t, choque, 1.1));
  const f = prog(t, choque, 0.4);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - 52, width: w, height: 104, borderRadius: 30, background: K.tinta, boxShadow: `inset 0 0 0 4px ${f > 0 ? K.rojo : K.claro}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, transform: `rotate(${golpe(t, choque, 0.7) * -7}deg)`, opacity: 1 - ida(t, 29.2, 0.35), zIndex: 3, ...letra(36, K.blanco, 700) }}>
      <svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke={f > 0 ? K.rojo : K.claro} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        {icono === "clave" ? <><circle cx="8" cy="15" r="4.5" /><path d="m11.3 11.7 8.2-8.2M16 7l3 3" /></> : <path d="M5 4h14v11l-5 5H5zM19 15h-5v5M9 9h6M9 13h3" />}
      </svg>
      {texto}
    </div>
  );
};

const ARTEFACTOS = ["Prototipo", "Presentación", "Especificación", "Informe"];

export const Comparacion: React.FC = () => {
  const frame = useCurrentFrame();
  const t = animacion(frame / FPS);
  const u = t - CORRE; // las cifras y el cierre

  // Cámara: deriva lenta y un empuje en los cambios de escena.
  const cam = 1 + 0.018 * Math.sin((frame / FPS) * 0.42) + 0.05 * (golpe(t, 6.1, 1.1) + golpe(t, 21.2, 1) + golpe(t, 36.4, 1) + golpe(t, 43.8, 1) + golpe(t, REGLAS, 1) + golpe(t, AVANZA, 1) + golpe(t, TUTOR, 1) + golpe(t, 49.1 + CORRE, 1.2));
  const sacude = GOLPES.reduce((s, g) => s + Math.sin((t - g.t) * 70) * 9 * Math.max(0, 1 - Math.abs(t - g.t - 0.14) / 0.16), 0);

  const hojaSale = ida(t, 6.2, 0.55);
  const tipeo = Math.round(lin(t, 15.0, 16.75) * PEDIDO.length);
  const barraO = prog(t, 14.4, 0.8) * (1 - ida(t, 21.0, 0.4));
  const cliente = prog(t, 22.3, 0.9) * (1 - ida(t, 29.2, 0.45));
  const entra = suave(t, PASO, PASO + 1.75);
  const L = lupa(t);
  const listo = resorte(t, 34.95, 0.9);
  const lamina = resorte(t, 29.6, 1) * (1 - ida(t, 36.35, 0.4));
  const red = 1 - ida(t, 43.8, 0.35);
  const hoja = prog(t, 44.4, 0.9) * (1 - ida(t, 52.6, 0.4));
  const consulta = resorte(t, 48.3, 0.9) * (1 - ida(t, CREAR, 0.3));
  const cifras = 1 - ida(u, 48.9, 0.4);
  const cambio = resorte(t, 39.25, 0.8);
  const cuenta = (a: number, de: number, h: number) => Math.round(mix(de, h, suave(u, a, a + 1.2))).toLocaleString("es-AR", { useGrouping: "always" } as unknown as Intl.NumberFormatOptions);

  const mano = recorrido(t, [[TUTOR + 2.1, 1900, 1000], ...[0, 1, 2].map((i): [number, number, number] => [ordena(i) - 0.05, 1500, tarjetaY(i) + 10]), [ordena(2) + 0.6, 1500, tarjetaY(2) + 10], [ordena(2) + 1.5, 1960, 1000]]);

  const filaCifra = (n: number, y: number, a: number, nombre: string, de: number, h: number) => {
    const e = prog(u, a, 0.8);
    return (
      <div key={nombre} style={{ position: "absolute", left: 120, top: y - 75, width: 830, height: 150, opacity: e * cifras, transform: `translateY(${(1 - e) * 50}px)`, display: "flex", alignItems: "center" }}>
        <span style={{ ...letra(38, K.lila, 600), width: 330, lineHeight: 1.2 }}>{nombre}</span>
        <span style={{ ...letra(42, K.claro, 600), width: 160, textAlign: "right" }}>{de.toLocaleString("es-AR", { useGrouping: "always" } as unknown as Intl.NumberFormatOptions)}</span>
        <svg width={50} height={30} viewBox="0 0 50 30" style={{ margin: "0 22px" }} fill="none" stroke={K.claro} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"><path d="M4 15h40M32 4l12 11-12 11" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(u, a + 0.4, 0.6)} opacity={u > a + 0.4 ? 1 : 0} /></svg>
        <span style={{ ...letra(n === 2 ? 76 : 96, K.blanco, 800), fontVariantNumeric: "tabular-nums" }}>{cuenta(a + 0.4, de, h)}</span>
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ background: K.papel, overflow: "hidden" }}>
      <Inunda t={t} a={6.2} x={1360} y={540} c={K.violeta} />
      <Inunda t={t} a={21.2} x={1210} y={742} c={K.tinta} />
      <Inunda t={t} a={29.2} x={1210} y={540} c={K.lila} />
      <Inunda t={t} a={36.4} x={1370} y={540} c={K.papel} />
      <Inunda t={t} a={43.8} x={400} y={720} c={K.tinta} />
      <Inunda t={t} a={REGLAS} x={1405} y={565} c={K.lila} />
      <Inunda t={t} a={AVANZA} x={1650} y={540} c={K.violeta} />
      <Inunda t={t} a={TUTOR} x={1400} y={850} c={K.papel} />
      <Inunda t={u} a={43.8} x={1405} y={565} c={K.hondo} />
      <Inunda t={u} a={49.1} x={960} y={390} c={K.violeta} />

      <AbsoluteFill style={{ transform: `translateX(${sacude}px) scale(${cam})` }}>
        {/* 1 · El manual */}
        {t < 6.9 && (
          <>
            <div style={{ position: "absolute", left: 1010, top: 130, width: 700, height: 820, borderRadius: 26, background: K.blanco, boxShadow: "0 40px 90px rgba(20,30,60,.16)", transform: `translateY(${(1 - prog(t, -0.6, 1.1)) * 80}px) scale(${1 - hojaSale * 0.25}) rotate(${hojaSale * -8}deg)`, opacity: 1 - hojaSale }}>
              {Array.from({ length: 20 }, (_, i) => (
                <div key={i} style={{ position: "absolute", left: 80, top: 126 + Math.floor(i / 2) * 68 + (i % 2) * 20, height: 8, borderRadius: 4, background: K.linea, width: (400 + ((i * 97) % 150)) * prog(t, 0.45 + i * 0.09, 0.6) }} />
              ))}
            </div>
            <Titulo t={t} a={0.5} b={5.9} x={120} y={330} s={132} c={K.tinta} lineas={["Primero", "fue un", "manual."]} />
            <div style={{ position: "absolute", left: 124, top: 796, ...letra(40, K.gris, 500), lineHeight: 1.35, opacity: prog(t, 2.1, 0.9) * (1 - ida(t, 5.8, 0.4)), transform: `translateY(${(1 - prog(t, 2.1, 0.9)) * 26}px)` }}>Todo el criterio UX,<br />escrito en un solo lugar.</div>
          </>
        )}

        {/* 2 · El equipo */}
        <Titulo t={t} a={7.3} b={13.4} x={120} y={218} s={150} c={K.blanco} lineas={["Ahora es un equipo."]} />
        <Versus t={t} a={7.9} b={13.4} gira={9.7} antes="Una sola skill" ahora={`${EN_PALABRAS[datos.especialidades]} especialidades que trabajan juntas`} x={124} y={118} oscuro />

        {/* 3 · Con tus palabras */}
        <Titulo t={t} a={14.3} b={20.9} x={0} y={120} s={124} c={K.blanco} lineas={["Pedilo con tus palabras."]} centro />
        {barraO > 0 && (
          <div style={{ position: "absolute", left: 410, top: 350, width: 1100, height: 140, borderRadius: 70, background: K.tinta, opacity: barraO, transform: `scale(${0.9 + 0.1 * resorte(t, 14.4, 1) - 0.03 * golpe(t, 17.0, 0.35)})`, boxShadow: "0 26px 60px rgba(45,10,110,.35)", display: "flex", alignItems: "center", paddingLeft: 60, boxSizing: "border-box", ...letra(46, K.blanco, 600) }}>
            <span style={{ whiteSpace: "pre" }}>{PEDIDO.slice(0, tipeo)}</span>
            <span style={{ width: 4, height: 54, marginLeft: 6, background: K.claro, opacity: t < 16.9 && (tipeo < PEDIDO.length && t > 15 ? true : Math.floor(t * 2.4) % 2 === 0) ? 1 : 0 }} />
            <span style={{ position: "absolute", right: 24, top: 24, width: 92, height: 92, borderRadius: 46, background: K.violeta, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.18 * golpe(t, 17.0, 0.4)})` }}>
              <svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke={K.blanco} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" /></svg>
            </span>
          </div>
        )}
        {t > 17.2 && t < 21.5 && (
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: 1 - ida(t, 20.9, 0.35) }} fill="none" stroke={K.claro} strokeWidth={6} strokeLinecap="round">
            {[660, 1260].map((x, i) => <path key={x} d={`M960 494 C960 590 ${x} 540 ${x} 622`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(t, 17.2 + i * 0.3, 0.7)} />)}
          </svg>
        )}
        <div style={{ position: "absolute", left: 0, width: 1920, top: 826, textAlign: "center", ...letra(38, K.blanco, 600), opacity: prog(t, 18.7, 0.7) * (1 - ida(t, 20.8, 0.35)) }}>El orquestador elige quién lo resuelve.</div>

        {/* 4 · Seguridad */}
        <Titulo t={t} a={22.4} b={28.9} x={120} y={196} s={104} c={K.blanco} lineas={["Frena lo que", "no debe salir."]} />
        <Versus t={t} a={21.7} b={28.9} gira={23.95} antes="Reglas escritas" ahora="Controles automáticos" x={124} y={98} oscuro />
        {cliente > 0 && (
          <div style={{ position: "absolute", left: 1330, top: 300, width: 480, height: 640, borderRadius: 40, background: K.blanco, opacity: cliente, transform: `translateX(${(1 - cliente) * 160}px) scale(${1 + 0.03 * golpe(t, PASO + 1.6, 0.5)})`, boxSizing: "border-box", padding: "42px 44px" }}>
            <div style={letra(36, K.tinta, 800)}>Lo que ve el cliente</div>
            <div style={{ marginTop: 34, height: 250, borderRadius: 24, background: K.lila }} />
            <div style={{ marginTop: 28, height: 18, width: 330, borderRadius: 9, background: K.linea }} />
          </div>
        )}
        <Chip t={t} a={GOLPES[0].t - 0.75} y={GOLPES[0].y} icono="clave" texto="Clave de API" reposo={760} />
        <Chip t={t} a={GOLPES[1].t - 0.75} y={GOLPES[1].y} icono="nota" texto="Nota interna" reposo={560} />
        {t > PASO && t < 29.9 && (
          <div style={{ position: "absolute", left: mix(-300, 1570, entra) - 196, top: mix(864, 858, entra) - 46, width: 392, height: 92, borderRadius: 26, background: K.verde, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, opacity: 1 - ida(t, 29.2, 0.4), zIndex: 6, ...letra(36, K.blanco, 700) }}>
            Propuesta
            <svg width={42} height={42} viewBox="0 0 24 24" fill="none" stroke={K.blanco} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.6 4.6L19 7.5" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(t, PASO + 1.6, 0.5)} opacity={t > PASO + 1.6 ? 1 : 0} /></svg>
          </div>
        )}

        {/* 5 · Revisión */}
        {lamina > 0 && t > 29.4 && t < 37 && <div style={{ position: "absolute", left: 920, top: 156, width: 900, height: 800, borderRadius: 40, background: K.blanco, boxShadow: "0 40px 90px rgba(70,30,150,.18)", opacity: Math.min(1, lamina), transform: `scale(${0.9 + 0.1 * lamina})` }} />}
        <Titulo t={t} a={30.3} b={36.0} x={120} y={404} s={112} c={K.tinta} lineas={["Una segunda", "mirada antes", "de entregar."]} />
        <Versus t={t} a={29.75} b={36.0} gira={31.95} antes="Revisaba su propio trabajo" ahora="Un revisor independiente" x={124} y={300} />

        {/* 6 · Impacto */}
        <Titulo t={t} a={37.5} b={43.4} x={120} y={214} s={104} c={K.tinta} lineas={["Un cambio,", "y todo lo que", "mueve."]} />
        <Versus t={t} a={36.95} b={43.4} gira={39.15} antes="Actualizaba o avisaba" ahora="También respeta tus pausas" x={124} y={112} />
        {t > 37.4 && t < 44.3 && (
          <>
            <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: red }} fill="none" strokeLinecap="round">
              {ARTEFACTOS.map((n, i) => {
                const y = 180 + i * 240;
                return <path key={n} d={`M680 720 C930 720 950 ${y} 1200 ${y}`} stroke={i === 1 ? K.ambar : K.violeta} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(t, 38.0 + i * 0.12, 1)} />;
              })}
            </svg>
            <div style={{ position: "absolute", left: 120, top: 610, width: 560, height: 220, opacity: prog(t, 37.8, 0.6) * red, zIndex: 5, boxSizing: "border-box", padding: "40px 50px" }}>
              <div style={letra(34, K.lila, 600)}>El alta tiene</div>
              <div style={{ position: "relative", height: 92, marginTop: 10, overflow: "hidden", ...letra(76, K.blanco, 800) }}>
                <div style={{ position: "absolute", transform: `translateY(${-cambio * 110}%)` }}>dos pasos</div>
                <div style={{ position: "absolute", transform: `translateY(${(1 - cambio) * 110}%)` }}>tres pasos</div>
              </div>
            </div>
            {ARTEFACTOS.map((n, i) => {
              const v = prog(t, 40.6 + i * 0.28, 0.5);
              return (
                <div key={n} style={{ position: "absolute", left: 1200, top: 180 + i * 240 - 89, width: 600, height: 178, opacity: prog(t, 37.9 + i * 0.08, 0.6) * red, zIndex: 5, boxSizing: "border-box", padding: "42px 48px" }}>
                  <div style={{ ...letra(44, K.tinta, 800), transform: `translateY(${(1 - v) * 24}px)` }}>{n}</div>
                  <div style={{ ...letra(32, i === 1 ? "#92400E" : "#0B7A55", 700), marginTop: 12, opacity: v }}>{i === 1 ? "En pausa, como pediste" : "Actualizado"}</div>
                </div>
              );
            })}
          </>
        )}

        {/* 7 · Sistema de diseño */}
        {t > 43.9 && t < 53.5 && (
          <>
            <div style={{ position: "absolute", left: 1010, top: 110, width: 790, height: 860, borderRadius: 40, background: K.blanco, opacity: hoja, transform: `translateY(${(1 - prog(t, 44.4, 0.9)) * 90}px)` }} />
            <div style={{ position: "absolute", left: 112, top: 592, width: 800, height: 362, borderRadius: 34, background: "rgba(255,255,255,.08)", opacity: hoja, boxSizing: "border-box", padding: "30px 28px", ...letra(32, K.claro, 700) }}>Tu sistema de diseño</div>
            {NOMBRES.map((nombre, n) => {
              const m = muestra(n), nace = n !== NUEVA ? lin(t, 45.6, 45.9) : resorte(t, CREAR + 0.35, 0.9);
              return <div key={nombre} style={{ position: "absolute", left: m.x - m.w / 2, top: m.y - m.h / 2, width: m.w, height: m.h, borderRadius: m.r, background: m.c, opacity: Math.min(1, nace) * (n !== NUEVA ? 0.55 : 1) * hoja, transform: `scale(${n !== NUEVA ? 1 : nace})` }} />;
            })}
            <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: prog(t, 47.9, 0.5) * (1 - lin(t, CREAR, CREAR + 0.3)) }} fill="none" stroke={K.ambar} strokeWidth={5} strokeLinecap="round">
              <rect x={FALTA.x - FALTA.w / 2 + 3} y={FALTA.y - FALTA.h / 2 + 3} width={FALTA.w - 6} height={FALTA.h - 6} rx={22} strokeDasharray="18 16" strokeDashoffset={-t * 26} />
            </svg>
            <div style={{ position: "absolute", left: 1075, top: 646, width: 660, height: 210, borderRadius: 34, background: K.tinta, boxShadow: "0 30px 70px rgba(18,26,47,.38)", zIndex: 6, opacity: Math.min(1, consulta), transform: `translateY(${(1 - consulta) * 40}px) scale(${0.92 + 0.08 * consulta})`, transformOrigin: "50% 0", boxSizing: "border-box", padding: "34px 40px" }}>
              <div style={letra(38, K.blanco, 700)}>Esto falta en tu sistema.</div>
              <div style={{ position: "absolute", left: 40, bottom: 38, ...letra(38, K.claro, 600) }}>¿Lo sumo?</div>
              <div style={{ position: "absolute", right: 34, bottom: 28, borderRadius: 24, padding: "20px 34px", background: K.violeta, transform: `scale(${1 - 0.09 * golpe(t, CREAR - 0.35, 0.35)})`, ...letra(34, K.blanco, 700) }}>Sí, sumalo</div>
            </div>
          </>
        )}
        <Titulo t={t} a={44.7} b={52.2} x={120} y={204} s={104} c={K.blanco} lineas={["Usa lo que ya", "tenés. Consulta", "lo que falta."]} />
        <div style={{ position: "absolute", left: 124, top: 104, borderRadius: 99, padding: "13px 26px", background: K.blanco, opacity: prog(t, 44.4, 0.7) * (1 - ida(t, 52.2, 0.4)), transform: `translateY(${(1 - prog(t, 44.4, 0.7)) * 30}px)`, zIndex: 5, ...letra(32, K.hondo, 800) }}>Tu sistema de diseño manda</div>

        {/* 8 · Reglas del cliente */}
        <Nuevo t={t} a={REGLAS + 0.6} b={AVANZA - 0.7} c={K.hondo} texto={K.blanco} />
        <Titulo t={t} a={REGLAS + 0.8} b={AVANZA - 0.7} x={120} y={330} s={108} c={K.tinta} lineas={["Cada cliente,", "con sus reglas."]} />
        <Bajada t={t} a={REGLAS + 1.7} b={AVANZA - 0.7} y={620} c={K.gris} lineas={["Las cargás una vez y las", "comparte todo el equipo."]} />
        {t > REGLAS + 0.4 && t < AVANZA + 0.4 && (
          <div style={{ opacity: 1 - ida(t, AVANZA - 0.35, 0.35) }}>
            <div style={{ position: "absolute", left: 1006, top: 190, ...letra(34, K.gris, 700), opacity: prog(t, REGLAS + 1, 0.6), zIndex: 5 }}>Reglas del cliente</div>
            {["Cobros", "Fechas", "Listados", "Excepciones"].map((r, i) => <div key={r} style={{ position: "absolute", left: 1036, top: reglaY(i) - 22, ...letra(40, K.hondo, 700), opacity: prog(t, REGLAS + 1.1 + i * 0.1, 0.6), zIndex: 5 }}>{r}</div>)}
            {["Sitio", "App", "Panel"].map((r, i) => (
              <div key={r} style={{ position: "absolute", left: 1520, top: proyectoY(i) - 24, ...letra(44, K.tinta, 800), opacity: prog(t, REGLAS + 1.3 + i * 0.1, 0.6), zIndex: 5 }}>{r}</div>
            ))}
            <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} fill="none" stroke={K.violeta} strokeWidth={6} strokeLinecap="round">
              {VIAJES.map(([r, p], i) => { const a = llega(i) - 0.75; return t > a ? <path key={i} d={`M1354 ${reglaY(r)} C1440 ${reglaY(r)} 1420 ${proyectoY(p)} 1490 ${proyectoY(p)}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(t, a, 0.6)} /> : null; })}
            </svg>
            {VIAJES.map(([, p], i) => <Tilde key={i} t={t} a={llega(i) + 0.25} x={1755} y={proyectoY(p)} s={38} />)}
          </div>
        )}

        {/* 9 · Autonomía */}
        <Nuevo t={t} a={AVANZA + 0.6} b={TUTOR - 0.7} c={K.blanco} texto={K.hondo} />
        <Titulo t={t} a={AVANZA + 0.8} b={TUTOR - 0.7} x={120} y={330} s={108} c={K.blanco} lineas={["Avanza solo.", "Pregunta lo", "importante."]} />
        {t > AVANZA + 0.4 && t < TUTOR + 0.4 && (
          <div style={{ opacity: 1 - ida(t, TUTOR - 0.35, 0.35) }}>
            {["Decide los detalles", "Diseña y prueba", "Revisa el resultado", "Guarda lo que pediste"].map((r, i) => <div key={r} style={{ position: "absolute", left: 1050, top: pasoY(i) - 24, ...letra(44, K.tinta, 700), opacity: prog(t, AVANZA + 1 + i * 0.1, 0.6), zIndex: 5 }}>{r}</div>)}
            {[0, 1, 2, 3].map((i) => <Tilde key={i} t={t} a={hecho(i) + 0.3} x={1735} y={pasoY(i)} s={40} />)}
            <div style={{ position: "absolute", left: 1050, top: pasoY(4) - 24 + 10 * prog(t, FRENA, 0.6), ...letra(44, K.tinta, 800), opacity: prog(t, AVANZA + 1.4, 0.6), zIndex: 5 }}>Borrar archivos</div>
            <div style={{ position: "absolute", left: 1050, top: pasoY(4) + 54, ...letra(34, K.tinta, 600), opacity: prog(t, FRENA + 0.4, 0.5), zIndex: 5 }}>Siempre te pregunta antes</div>
            <div style={{ position: "absolute", left: 1720 - 48, width: 96, top: pasoY(4) + 38 - 34, textAlign: "center", ...letra(62, K.ambar, 800), opacity: prog(t, FRENA + 0.85, 0.3), zIndex: 5 }}>?</div>
          </div>
        )}

        {/* 10 · Tutor de Figma */}
        <Nuevo t={t} a={TUTOR + 0.6} b={CORRE + 43.1} c={K.violeta} texto={K.blanco} />
        <Titulo t={t} a={TUTOR + 0.8} b={CORRE + 43.1} x={120} y={330} s={104} c={K.tinta} lineas={["Aprendé Figma,", "paso a paso."]} />
        {t > TUTOR + 0.4 && t < CORRE + 44.2 && (
          <div style={{ opacity: 1 - ida(t, CORRE + 43.45, 0.35) }}>
            <div style={{ position: "absolute", left: 124, top: 610, width: 136, height: 76, borderRadius: 38, background: t > TUTOR + 1.8 ? K.verde : "#AEB6CE", opacity: prog(t, TUTOR + 0.8, 0.6) }} />
            <div style={{ position: "absolute", left: 290, top: 626, ...letra(42, K.tinta, 700), opacity: prog(t, TUTOR + 1.1, 0.6) }}>Tutor de Figma</div>
            <div style={{ position: "absolute", left: 124, top: 732, ...letra(40, K.gris, 500), lineHeight: 1.35, opacity: prog(t, TUTOR + 2, 0.8) }}>Lo activás cuando querés.<br />Vos diseñás y el tutor te guía.</div>
            <div style={{ position: "absolute", left: 1040, width: 720, top: 195, textAlign: "center", ...letra(40, K.blanco, 700), opacity: prog(t, TUTOR + 1.9, 0.5), zIndex: 5 }}>{t < ordena(2) + 0.7 ? "¿Cómo harías que coincidan?" : "¡Bien! Ahora son iguales."}</div>
            {t > TUTOR + 2.1 && <svg width={64} height={64} viewBox="0 0 24 24" style={{ position: "absolute", left: mano.x, top: mano.y, zIndex: 7, transform: `scale(${1 - 0.2 * [0, 1, 2].reduce((s, i) => s + golpe(t, ordena(i) - 0.15, 0.3), 0)})` }} fill={K.tinta} stroke={K.blanco} strokeWidth={1.6} strokeLinejoin="round"><path d="M5 3 19 11l-6 2-2.5 6z" /></svg>}
          </div>
        )}

        {/* 11 · Cifras y cierre */}
        <Titulo t={u} a={44.5} b={48.8} x={120} y={120} s={112} c={K.blanco} lineas={["Más capacidad, menos texto."]} />
        {u > 44.6 && u < 49.6 && (
          <>
            {filaCifra(0, 470, 44.9, "Especialidades", 1, datos.especialidades)}
            {filaCifra(1, 670, 45.3, "Casos de prueba", 22, datos.casos)}
            {filaCifra(2, 870, 45.7, "Palabras de instrucciones", 19900, datos.palabras)}
            {[[670, 22 / datos.casos, 1, 45.7], [870, 1, datos.palabras / 19900, 46.1]].map(([y, de, h, a]) => (
              <div key={y} style={{ position: "absolute", left: 987, top: y - 35, width: 844, height: 70, borderRadius: 18, background: "rgba(255,255,255,.14)", opacity: prog(u, a - 0.4, 0.6) * cifras, overflow: "hidden" }}>
                <div style={{ width: 844 * mix(0, mix(de, h, suave(u, a + 0.1, a + 1.3)), prog(u, a - 0.4, 0.7)), height: 70, borderRadius: 18, background: K.blanco }} />
              </div>
            ))}
          </>
        )}
        {u > 49.8 && (
          <div style={{ position: "absolute", left: 890, top: 320, width: 140, height: 140, borderRadius: 70, background: K.tinta, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${resorte(u, 49.9, 1)})`, zIndex: 3 }}><Icono n="Orquestar" s={78} c={K.blanco} /></div>
        )}
        <Titulo t={u} a={50.4} b={99} x={0} y={690} s={150} c={K.blanco} lineas={[`Orquestador UX ${datos.version}`]} centro />
        <div style={{ position: "absolute", left: 0, width: 1920, top: 880, textAlign: "center", ...letra(44, K.blanco, 500), opacity: prog(u, 51.2, 1), transform: `translateY(${(1 - prog(u, 51.2, 1)) * 24}px)` }}>Un equipo UX que recuerda, revisa y cuida tus entregas.</div>

        <Piezas t={t} />

        {/* La lupa pasa por encima de las piezas */}
        {t > 30.9 && t < 35.8 && (
          <svg width={440} height={440} viewBox="-220 -220 440 440" style={{ position: "absolute", left: L.x - 220, top: L.y - 220, zIndex: 6, transform: `rotate(${Math.sin(t * 2.2) * 5}deg)` }}>
            <path d="M108 108 190 190" stroke={K.tinta} strokeWidth={30} strokeLinecap="round" />
            <circle r={142} fill="rgba(124,58,237,.10)" stroke={K.tinta} strokeWidth={16} />
            <path d="M-98 -44A108 108 0 0 1 -44 -98" stroke={K.blanco} strokeWidth={12} strokeLinecap="round" fill="none" />
          </svg>
        )}
        {t > 34.95 && t < 36.9 && (
          <div style={{ position: "absolute", left: 1735, top: 80, width: 160, height: 160, borderRadius: 80, background: K.verde, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${listo * (1 - ida(t, 36.3, 0.35))})`, zIndex: 7 }}>
            <svg width={92} height={92} viewBox="0 0 24 24" fill="none" stroke={K.blanco} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.6 4.6L19 7.5" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(t, 35.1, 0.5)} /></svg>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
