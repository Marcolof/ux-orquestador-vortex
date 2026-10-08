import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { E, bump, hexA, lin, mix, prog, win } from "./anim";
import { LOCUCION, MENSAJES } from "./script";
import { C, FPS, SCENES, TIME_SCALE, mono, sans } from "./theme";
import {
  ArrowSpec,
  Arrows,
  AskIcon,
  BackIcon,
  BoltIcon,
  Box,
  Card,
  CheckIcon,
  CodeIcon,
  Cursor,
  CycleIcon,
  DocIcon,
  Dot,
  FlagIcon,
  FolderIcon,
  ImgIcon,
  PencilIcon,
  PlayIcon,
  Pill,
  Skel,
} from "./ui";

const txt = (size: number, weight = 600, color: string = C.ink): React.CSSProperties => ({
  fontFamily: sans,
  fontSize: size,
  fontWeight: weight,
  color,
  lineHeight: 1.2,
});
const monoTxt = (size: number, color: string = C.mute): React.CSSProperties => ({
  fontFamily: mono,
  fontWeight: 500,
  fontSize: size,
  color,
});

const MODEL = { x: 960, y: 500, r: 90 };
const QUOTE = "Mejorá el flujo de creación de reclamos, actualizá su documentación y mostrámelo en el HUB.";
// Clics del cursor en el HUB (segundos de la línea interna): cada uno cae al llegar el cursor y antes del cambio de vista.
const CLICKS = [137.9, 142.5, 148.65, 149.2, 151.75, 155.8];

/** Vista compacta de una tarjeta (zona colapsada): sólo ícono y título */
const CompactRow: React.FC<{ o: number; color: string; icon: React.ReactNode; title: string }> = ({ o, color, icon, title }) =>
  o <= 0.001 ? null : (
    <div style={{ position: "absolute", inset: 0, opacity: o, display: "flex", alignItems: "center", gap: 12, padding: "0 16px" }}>
      <div style={{ width: 40, height: 40, borderRadius: 12, background: hexA(color, 0.12), display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{icon}</div>
      <span style={{ ...txt(17, 700), whiteSpace: "nowrap" }}>{title}</span>
    </div>
  );

/** Capa que ocupa todo el contenedor y se funde */
const Layer: React.FC<{ o: number; children: React.ReactNode }> = ({ o, children }) =>
  o <= 0.001 ? null : <div style={{ position: "absolute", inset: 0, opacity: o }}>{children}</div>;

export const Orquestador: React.FC<{ captions?: boolean }> = ({ captions = false }) => {
  const frame = useCurrentFrame();
  // t está en segundos de la línea de tiempo interna (180 s), comprimida a la duración real.
  const t = (frame / FPS) * TIME_SCALE;

  /* ================= Cámara ================= */
  const K = [0, 105, 108.5, 130, 134, 160, 164.5, 200];
  const cam = (v: number[]) =>
    interpolate(t, K, v, { easing: E, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cs = cam([1, 1, 1.2, 1.2, 1.3, 1.3, 1, 1]);
  const cfx = cam([1600, 1600, 1200, 1200, 1230, 1230, 1600, 1600]);
  const cfy = cam([560, 560, 540, 540, 540, 540, 560, 560]);

  /* ================= Estados globales ================= */
  const hubP = Math.max(0, prog(t, 131, 134.5) - prog(t, 161, 164.5));
  const zoneO = prog(t, 15.4, 17);
  const hubFrameO = prog(t, 131.5, 133.5) * (1 - prog(t, 161.2, 163));

  const vHub = Math.max(
    win(t, 131.6, 139.4, 1.6, 0.4),
    win(t, 149.4, 152.9, 0.4, 0.4),
    win(t, 156, 161.6, 0.4, 0.5),
  );
  const vProtoList = win(t, 139, 143.8, 0.4, 0.4);
  const vProtoScreen = win(t, 143.4, 149.8, 0.4, 0.4);
  const vDocs = win(t, 152.5, 156.4, 0.4, 0.4);
  const cardShellO = Math.max(1 - hubP, vHub);

  /* ================= Modelo: posición vertical ================= */
  // Centrado en su zona (y = 565). Sube a 500 sólo en las escenas que necesitan espacio abajo (3, 4, 5 y 8).
  const MY_C = 565;
  const upW = Math.max(prog(t, 34.6, 35.8) - prog(t, 105, 106.6), prog(t, 159.6, 161));
  const my = mix(MY_C, 500, upW);
  /* ================= Modelo: corrimiento horizontal ================= */
  // Mientras aparece Herramientas (escena 2) el modelo se corre a la izquierda para dejarle lugar a la tarjeta.
  const toolW = win(t, 27.6, 34.9, 0.9, 0.9);
  const mx = mix(MODEL.x, 840, toolW);
  /** punto del borde del modelo, desplazado `off` px en vertical (los conectores llegan en abanico) */
  const edgeL = (off: number) => ({ x: mx - Math.sqrt(98 * 98 - off * off), y: my + off });

  /* ================= Zonas compactas (estilo sidebar) ================= */
  // Cuando su contenido no es relevante, la zona completa se compacta: cada tarjeta queda con ícono y título,
  // a la misma altura, y se expande en su lugar cuando vuelve a importar.
  const cL = prog(t, 59.4, 61) - prog(t, 158.6, 160.6); // Entrada: compacta en las escenas 4 a 7
  const cR = 1 - prog(t, 84.5, 86.5); // Proyecto: compacto hasta que el modelo ejecuta (escena 5)
  const COMPACT_W = 214;
  const ZONE_C = COMPACT_W + 60; // ancho de una zona compacta
  const COMPACT_H = 72;
  const L_W = mix(440, COMPACT_W, cL); // borde izquierdo fijo en 100
  const L_RIGHT = 100 + L_W;
  const R_W = mix(420, COMPACT_W, cR);
  const R_X = mix(1590, 1850 - ZONE_C / 2, cR); // compacto: centrado en su zona
  const R_LEFT = R_X - R_W / 2;
  type LK = "reglas" | "ctx" | "estado";
  const L_Y: Record<LK, number> = { reglas: 452, ctx: 610, estado: 800 };
  const L_H: Record<LK, number> = { reglas: mix(116, COMPACT_H, cL), ctx: mix(150, COMPACT_H, cL), estado: mix(170, COMPACT_H, cL) };
  type RK = "proto" | "docs" | "pres" | "estado";
  const R_Y: Record<RK, number> = { proto: 345, docs: 495, pres: 645, estado: 795 };
  const rightTarget = (k: RK) => ({ x: R_LEFT - 4, y: R_Y[k] });

  /* ================= Pedido ================= */
  const pp = prog(t, 13, 15.6);
  const pedO = prog(t, 0.4, 1.4);
  const pedX = mix(300, 320, pp);
  const pedY = mix(MY_C, 300, pp);
  const pedW = mix(480, 440, pp);
  const pedH = mix(224, 120, pp);
  const pedFs = mix(26, 19, pp);
  // En modo compacto el pedido se reduce a ícono y título, con el borde izquierdo fijo
  const pedWf = mix(pedW, COMPACT_W, cL);
  const pedHf = mix(pedH, COMPACT_H, cL);
  const pedXf = mix(pedX, 100 + COMPACT_W / 2, cL);
  const newReq = prog(t, 169, 170.5);
  const pedGlow = Math.max(bump(t, 35.4, 1.6), bump(t, 169.2, 1.8));

  /* ================= Modelo ================= */
  const modelO = prog(t, 2.2, 3.4);
  const thinkWins: [number, number][] = [
    [5, 7.2],
    [36, 57],
    [61, 69],
    [80, 103],
    [106, 126],
    [162, 167],
  ];
  const think = Math.max(...thinkWins.map(([a, b]) => win(t, a, b, 0.4, 0.4)));
  const phase = 0.5 + 0.5 * Math.sin(t * 5);
  const verbs = ["Interpreta", "Decide", "Usa capacidades", "Valida"];
  const verbIdx = t >= 98 && t < 105 ? 3 : t >= 80 && t < 105 ? 2 : t >= 60 && t < 80 ? 1 : t >= 35 && t < 60 ? 0 : -1;

  /* ================= Cartas de entrada ================= */
  const reglasO = prog(t, 15.9, 17.1);
  const ctxO = prog(t, 19.5, 20.7);
  const estadoO = prog(t, 23.5, 24.7);
  const readReglas = win(t, 42, 44.6, 0.3, 0.5);
  const readEstado = win(t, 45, 47.6, 0.3, 0.5);
  const readCtx = win(t, 48, 50.6, 0.3, 0.5);
  const estadoSync = Math.max(bump(t, 117.3, 1.6), bump(t, 166.3, 1.8));
  const statusGreen = t > 117.5;

  /* ================= Bloques del proyecto ================= */
  const blockBase = prog(t, 30, 31.5) * mix(0.55, 1, prog(t, 35, 36.5));
  const protoFlash = bump(t, 95.2, 1.6);
  const docFlash = bump(t, 111.3, 1.6);
  const presStale = prog(t, 123.5, 124.4);
  const presFlash = bump(t, 123.5, 1.4);
  const childO = prog(t, 106.5, 108) * (1 - hubP);
  const stepsO = win(t, 97.5, 105.8, 0.4, 0.5);

  /* ================= Flechas ================= */
  const arrows: ArrowSpec[] = [];
  const calm = 1 - 0.7 * (prog(t, 105, 107) - prog(t, 160, 163));
  const aMix = (id: string, x1: number, y1: number, x2: number, y2: number, p: number, color: string, extra: Partial<ArrowSpec> = {}) =>
    arrows.push({ id, x1, y1, x2, y2, p, color, ...extra });

  // Entradas → Modelo: llegan en abanico al borde izquierdo del modelo (pedido, reglas, contexto, estado)
  const pedEnd = edgeL(mix(0, -48, pp));
  aMix("ped", pedXf + pedWf / 2, pedY, pedEnd.x, pedEnd.y, prog(t, 4, 5.2), C.in, {
    dot: t > 35.6 && t < 37 ? lin(t, 35.6, 37) : t > 5 && t < 6.4 ? lin(t, 5, 6.4) : -1,
    o: calm,
  });
  // Modelo → Respuesta (escena 1)
  aMix("resp", mx + 98, my, 1352, my, prog(t, 7, 8.2), C.proc, {
    o: 1 - prog(t, 14, 15.4),
    dot: t > 8.2 && t < 9.4 ? lin(t, 8.2, 9.4) : -1,
  });
  // Instrucciones / información (escena 1, huecos)
  aMix("slotA", 960, my - 155, 960, my - 100, prog(t, 10.6, 11.6), C.in, { dashed: true, o: win(t, 10.4, 14.8, 0.5, 0.9) });
  aMix("slotB", 960, my + 175, 960, my + 100, prog(t, 11.8, 12.8), C.in, { dashed: true, o: win(t, 11.6, 14.8, 0.5, 0.9) });
  // Lectura: reglas, contexto, estado (salen del borde derecho de cada tarjeta)
  const readArrow = (id: LK, off: number, a: number, read: number, ra: number, rb: number) => {
    const e = edgeL(off);
    aMix(id, L_RIGHT, L_Y[id], e.x, e.y, prog(t, a, a + 1), C.in, {
      o: calm,
      width: 4 + 3 * read,
      dot: read > 0.05 ? lin(t, ra, rb) : -1,
    });
  };
  readArrow("reglas", -16, 16.6, readReglas, 42, 44.6);
  readArrow("ctx", 16, 20.2, readCtx, 48, 50.6);
  readArrow("estado", 48, 24.2, readEstado, 45, 47.6);
  // Modelo ↔ Herramientas
  const toolsX = mix(1165, 1110, toolW);
  const toolsW = mix(190, 320, toolW);
  const toolsH = mix(100, 176, toolW);
  aMix("tools", mx + 98, my, toolsX - toolsW / 2, my, prog(t, 28.6, 29.3), C.proc);
  // Decisión (escena 4)
  const pick = prog(t, 67, 68.4);
  aMix("decide", 960, my + 98, 960, 668, pick, C.proc, { o: win(t, 66.8, 79.6, 0.3, 0.6), ring: false });
  aMix("consulta", 930, 755, 930, 810, prog(t, 70.4, 71.4), C.proc, { dashed: true, o: win(t, 70.2, 79.6, 0.3, 0.6) });
  aMix("vuelve", 990, 812, 990, 757, prog(t, 75, 76), C.out, { o: win(t, 74.8, 79.6, 0.3, 0.6) });
  // Cadena de capacidades (escena 5)
  aMix("c1", 842, 300, 878, 300, prog(t, 83.5, 84.3), C.proc, { o: win(t, 83.3, 104.6, 0.3, 0.6), width: 3 });
  aMix("c2", 1042, 300, 1078, 300, prog(t, 88.6, 89.4), C.proc, { o: win(t, 88.4, 104.6, 0.3, 0.6), width: 3 });
  // Ejecución (escena 5) y actualización (escena 6)
  // Desde Herramientas hacia el proyecto: llegan al borde izquierdo de la tarjeta
  const toProject = (id: string, k: RK, p: number, color: string, o: number, d0: number, d1: number) => {
    const e = rightTarget(k);
    aMix(id, 1262, my, e.x, e.y, p, color, { o, dot: t > d0 && t < d1 ? lin(t, d0, d1) : -1 });
  };
  toProject("exec", "proto", prog(t, 93, 94.4), C.exec, win(t, 93, 100.5, 0.3, 0.8), 94, 96);
  toProject("upProto", "proto", prog(t, 106.2, 107.4), C.out, win(t, 106.2, 110.5, 0.2, 0.8), 106.8, 108.4);
  toProject("upDocs", "docs", prog(t, 110.6, 111.8), C.out, win(t, 110.6, 115, 0.2, 0.8), 111.2, 112.8);
  toProject("upYaml", "estado", prog(t, 115, 116.2), C.out, win(t, 115, 119.5, 0.2, 0.8), 115.6, 117.2);
  // Actualización del estado (escena 6): del modelo a la tarjeta Estado de la entrada
  const estEdge = { x: mx - Math.sqrt(98 * 98 - 60 * 60), y: my + 60 };
  aMix("upEstado", estEdge.x, estEdge.y, L_RIGHT + 6, L_Y.estado, prog(t, 116.4, 117.4), C.out, {
    o: win(t, 116.4, 120, 0.2, 0.8),
  });
  // Actualización del estado (escena 8): sale de la tarjeta «Cambios · Pendientes · Próximo paso» y llega más abajo
  // que la flecha azul de lectura, para que no se superpongan
  aMix("upEstado8", 668, 832, L_RIGHT + 6, L_Y.estado + 46, prog(t, 165.6, 166.8), C.out, {
    o: win(t, 165.6, 169.6, 0.2, 0.8),
  });
  // Dependencia: del prototipo a la presentación, como un arco por fuera de las tarjetas (escena 6)
  aMix("dep", 1804, R_Y.proto, 1804, R_Y.pres, prog(t, 120.6, 122.2), C.warn, {
    bend: -70,
    dashed: true,
    o: win(t, 120.6, 130.4, 0.3, 0.8) * (1 - hubP),
  });
  // Respuesta final (escena 8)
  aMix("final", 960, my + 98, 960, 676, prog(t, 162.4, 163.6), C.out, { o: win(t, 162.4, 180, 0.3, 0.1), ring: false });
  aMix("loop", 542, 300, 842, 300, prog(t, 172, 173.5), C.in, { o: win(t, 172, 180, 0.3, 0.1) });

  /* ================= Cursor del HUB ================= */
  // Ease-in-out: el cursor llega a cada punto justo en su marca (con ease-out llegaba antes y el clic se veía tarde).
  const CT = [134, 137.7, 141, 142.4, 144.2, 145.8, 147.3, 148.6, 149.15, 151.6, 153.6, 155.7, 157.2];
  const CX = [1760, 1660, 1640, 1620, 1600, 1600, 1600, 1650, 1412, 1650, 1560, 1412, 1700];
  const CY = [700, 425, 455, 465, 464, 548, 632, 690, 316, 555, 420, 316, 780]; // 1412,316 = botón «← HUB»
  const curE = Easing.bezier(0.45, 0, 0.25, 1);
  const curX = interpolate(t, CT, CX, { easing: curE, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const curY = interpolate(t, CT, CY, { easing: curE, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const curO = win(t, 134, 157.6, 0.5, 0.8);
  // Onda del clic: nace en el instante del clic y se expande mientras se desvanece; el cursor se hunde un instante.
  const clickAt = CLICKS.filter((c) => t >= c && t < c + 0.9).pop();
  const ripple = clickAt === undefined ? -1 : lin(t, clickAt, clickAt + 0.9);
  const press = Math.max(...CLICKS.map((c) => bump(t, c, 0.3)));

  /* ================= Bloques: generador ================= */
  const blockGeom = (yT: number, yH: number, hT: number) => ({
    x: mix(R_X, 1600, hubP),
    y: mix(yT, yH, hubP),
    w: mix(R_W, 440, hubP),
    h: mix(mix(hT, COMPACT_H, cR), 110, hubP),
  });
  const gProto = blockGeom(345, 425, 120);
  const gDocs = blockGeom(495, 555, 120);
  const gPres = blockGeom(645, 685, 120);

  const BlockHead: React.FC<{ title: string; path: string; badge: React.ReactNode }> = ({ title, path, badge }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, height: 40 }}>
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: C.outTint,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <FolderIcon size={22} color={C.out} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={txt(23, 700)}>{title}</div>
        <div style={monoTxt(13)}>{path}</div>
      </div>
      {badge}
    </div>
  );

  const Chip: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = C.out }) => (
    <Pill color={color} font={sans} size={14} style={{ fontWeight: 600 }}>
      {children}
    </Pill>
  );

  /* ================= Pie y textos ================= */
  const scene = SCENES.findIndex((s) => t >= s.a && t < s.b);
  const sceneIdx = scene < 0 ? SCENES.length - 1 : scene;

  // Subtítulos: oraciones repartidas en proporción a su largo
  let captionText = "";
  if (captions) {
    const sc = SCENES[sceneIdx];
    const sentences = LOCUCION[sceneIdx].match(/[^.]+\.?/g) ?? [];
    const total = sentences.reduce((n, s) => n + s.length, 0);
    let acc = sc.a + 0.3;
    const span = sc.b - sc.a - 0.6;
    for (const s of sentences) {
      const d = (s.length / total) * span;
      if (t >= acc && t < acc + d) captionText = s.trim();
      acc += d;
    }
  }


  return (
    <AbsoluteFill style={{ background: `radial-gradient(1400px 820px at 50% 46%, #FFFFFF 0%, ${C.bg} 62%, #ECEFF7 100%)`, fontFamily: sans, overflow: "hidden" }}>
      {/* ============ ESCENARIO CON CÁMARA ============ */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          transformOrigin: "0 0",
          translate: `${cfx - cs * 1600}px ${cfy - cs * 560}px`,
          scale: String(cs),
        }}
      >
        {/* Trama de puntos: más grande que el escenario para que la cámara nunca muestre su borde */}
        <div
          style={{
            position: "absolute",
            left: -1200,
            top: -800,
            width: 4400,
            height: 2800,
            backgroundImage: `radial-gradient(circle, ${hexA(C.ink, 0.07)} 1.4px, transparent 1.8px)`,
            backgroundSize: "30px 30px",
          }}
        />

        {/* Zonas */}
        {[
          // Las zonas laterales se compactan como un sidebar: la de entrada hacia la izquierda, la del proyecto hacia la derecha
          { x: 70 + mix(500, ZONE_C, cL) / 2, w: mix(500, ZONE_C, cL), color: C.in, label: "Entrada e información", short: "Entrada", c: cL, side: false },
          { x: 960, w: 620, color: C.proc, label: "Modelo trabajando", short: "", c: 0, side: false },
          { x: 1850 - mix(500, ZONE_C, cR) / 2, w: mix(500, ZONE_C, cR), color: C.out, label: "Proyecto", short: "Proyecto", c: cR, side: true },
        ].map((z) => (
          <Box
            key={z.label}
            x={z.x}
            y={565}
            w={z.w}
            h={770}
            o={zoneO * (z.side ? 1 - hubFrameO * 0.6 : 1)}
            style={{
              borderRadius: 32,
              background: `linear-gradient(180deg, ${hexA(z.color, 0.085)} 0%, ${hexA(z.color, 0.025)} 55%, ${hexA(z.color, 0.05)} 100%)`,
              border: `1.5px solid ${hexA(z.color, 0.2)}`,
              boxShadow: `inset 0 1px 0 ${hexA("#FFFFFF", 0.8)}`,
            }}
          >
            {/* el rótulo se oculta durante el zoom del HUB para que no asome bajo la cabecera */}
            <div style={{ position: "relative", display: "flex", justifyContent: "center", marginTop: 18, height: 30, opacity: 1 - (prog(t, 130, 132) - prog(t, 160, 163)) }}>
              {[
                { l: z.label, o: 1 - z.c },
                { l: z.short, o: z.c },
              ].map((lb) =>
                lb.o > 0.01 && lb.l ? (
                  <span key={lb.l} style={{ position: "absolute", opacity: lb.o, whiteSpace: "nowrap", ...txt(14, 800, z.color), letterSpacing: "0.14em", textTransform: "uppercase", background: hexA("#FFFFFF", 0.85), border: `1.5px solid ${hexA(z.color, 0.22)}`, borderRadius: 99, padding: "5px 16px" }}>
                    {lb.l}
                  </span>
                ) : null,
              )}
            </div>
          </Box>
        ))}

        <Arrows list={arrows} />

        {/* ----- Escena 1: Respuesta ----- */}
        <Card x={1600} y={my} w={400} h={200} color={C.out} o={prog(t, 8, 9.2) * (1 - prog(t, 14, 15.4))} s={mix(0.92, 1, prog(t, 8, 9.2))}>
          <div style={{ padding: 22 }}>
            <Pill color={C.out}>Respuesta</Pill>
            <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14 }}>
              <Skel w="92%" h={12} />
              <Skel w="78%" h={12} />
              <Skel w="60%" h={12} />
            </div>
          </div>
        </Card>

        {/* Huecos: lo que el modelo necesita */}
        <Box x={960} y={my - 200} w={300} h={90} o={win(t, 10.4, 14.8, 0.5, 0.9)} style={{ border: `2px dashed ${C.in}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", background: hexA(C.in, 0.05) }}>
          <span style={txt(22, 700, C.in)}>+ Instrucciones</span>
        </Box>
        <Box x={960} y={my + 220} w={300} h={90} o={win(t, 11.6, 14.8, 0.5, 0.9)} style={{ border: `2px dashed ${C.in}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", background: hexA(C.in, 0.05) }}>
          <span style={txt(22, 700, C.in)}>+ Información</span>
        </Box>

        {/* ----- Pedido ----- */}
        <Card x={pedXf} y={pedY} w={pedWf} h={pedHf} color={C.in} glow={pedGlow} o={pedO} s={mix(0.92, 1, prog(t, 0.4, 1.4))} style={{ overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - cL }}>
            <div style={{ padding: `${mix(22, 16, pp)}px ${mix(26, 20, pp)}px`, position: "relative", height: "100%" }}>
              <Pill color={C.in}>{newReq > 0.5 ? "Nuevo pedido" : "Pedido"}</Pill>
              <div style={{ position: "absolute", left: mix(26, 20, pp), right: mix(26, 20, pp), top: mix(66, 46, pp), opacity: 1 - newReq }}>
                <div style={{ ...txt(pedFs, 600), lineHeight: 1.28 }}>{QUOTE}</div>
              </div>
              <div style={{ position: "absolute", left: 20, right: 20, top: 52, opacity: newReq, display: "flex", flexDirection: "column", gap: 10 }}>
                <Skel w="90%" h={11} color={hexA(C.in, 0.35)} />
                <Skel w="70%" h={11} color={hexA(C.in, 0.35)} />
              </div>
            </div>
          </div>
          <CompactRow o={cL} color={C.in} icon={<PencilIcon size={22} color={C.in} />} title="Pedido" />
        </Card>

        {/* ----- Reglas ----- */}
        <Card x={100 + L_W / 2} y={L_Y.reglas} w={L_W} h={L_H.reglas} color={C.in} glow={Math.max(readReglas, 0.5 * bump(t, 16, 1.4))} o={reglasO} s={mix(0.94, 1, reglasO)} style={{ overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - cL }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "0 22px", height: "100%" }}>
              <DocIcon size={34} color={C.in} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={txt(26, 700)}>Reglas</div>
                  <Pill color={C.in} font={sans} size={13}>del plugin</Pill>
                </div>
                <div style={{ ...monoTxt(14), marginTop: 4 }}>SKILL.md · referencias · escenarios</div>
                <div style={{ ...txt(14, 500, C.mute), marginTop: 2 }}>se leen según la situación</div>
              </div>
            </div>
          </div>
          <CompactRow o={cL} color={C.in} icon={<DocIcon size={22} color={C.in} />} title="Reglas" />
        </Card>

        {/* ----- Contexto ----- */}
        <Card x={100 + L_W / 2} y={L_Y.ctx} w={L_W} h={L_H.ctx} color={C.in} glow={Math.max(readCtx, 0.5 * bump(t, 19.5, 1.4))} o={ctxO} s={mix(0.94, 1, ctxO)} style={{ overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - cL }}>
            <div style={{ padding: "16px 22px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={txt(26, 700)}>Contexto</div>
                <Pill color={C.in} font={sans} size={13}>del proyecto</Pill>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                {[
                  { i: <DocIcon size={26} color={C.in} />, l: "documentos" },
                  { i: <ImgIcon size={26} color={C.in} />, l: "capturas" },
                  { i: <CodeIcon size={26} color={C.in} />, l: "código" },
                ].map((f) => (
                  <div key={f.l} style={{ flex: 1, background: C.inTint, borderRadius: 12, padding: "10px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    {f.i}
                    <span style={txt(14, 600, C.in)}>{f.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <CompactRow o={cL} color={C.in} icon={<ImgIcon size={22} color={C.in} />} title="Contexto" />
        </Card>

        {/* ----- Estado ----- */}
        <Card x={100 + L_W / 2} y={L_Y.estado} w={L_W} h={L_H.estado} color={statusGreen && estadoSync > 0.05 ? C.out : C.in} glow={Math.max(readEstado, estadoSync, 0.5 * bump(t, 23.5, 1.4))} o={estadoO} s={mix(0.94, 1, estadoO)} style={{ overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - cL }}>
            <div style={{ padding: "14px 22px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={txt(26, 700)}>Estado</div>
                  <div style={monoTxt(14)}>.project/project.yaml</div>
                </div>
                <Pill color={C.in} font={sans} size={13}>del proyecto</Pill>
              </div>
              <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 9 }}>
                {[
                  { l: "decisiones", w: "46%" },
                  { l: "avances", w: "58%" },
                  { l: "pendientes", w: "38%" },
                ].map((r) => (
                  <div key={r.l} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ ...monoTxt(14, C.ink), width: 96 }}>{r.l}</span>
                    <Skel w={r.w} h={9} />
                    <div style={{ flex: 1 }} />
                    <Dot color={statusGreen ? C.out : C.line} size={11} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <CompactRow o={cL} color={C.in} icon={<CodeIcon size={22} color={C.in} />} title="Estado" />
        </Card>

        {/* ----- Modelo (posición fija) ----- */}
        <Box x={mx} y={my} w={MODEL.r * 2} h={MODEL.r * 2} o={modelO} s={mix(0.8, 1, modelO)}>
          <div
            style={{
              position: "absolute",
              inset: -14,
              borderRadius: 999,
              border: `3px solid ${hexA(C.proc, think * (0.25 + 0.3 * phase))}`,
              scale: String(1 + 0.1 * phase * think),
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 999,
              background: `radial-gradient(circle at 35% 28%, #FFFFFF 0%, #FFFFFF 45%, ${C.procTint} 100%)`,
              border: `5px solid ${C.proc}`,
              boxShadow: `0 0 0 ${6 * think}px ${hexA(C.proc, 0.15)}, 0 14px 40px rgba(60,30,120,0.22)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
            }}
          >
            <svg width="54" height="54" viewBox="0 0 54 54">
              {[
                [12, 14],
                [12, 40],
                [27, 27],
                [42, 14],
                [42, 40],
              ].map(([cx, cy], i) => (
                <React.Fragment key={i}>
                  {i !== 2 ? <line x1={cx} y1={cy} x2={27} y2={27} stroke={C.proc} strokeWidth={2.5} opacity={0.5} /> : null}
                  <circle cx={cx} cy={cy} r={i === 2 ? 7 : 5} fill={i === 2 ? C.proc : C.procTint} stroke={C.proc} strokeWidth={2.5} />
                </React.Fragment>
              ))}
            </svg>
            <div style={txt(28, 800, C.proc)}>Modelo</div>
          </div>
        </Box>

        {/* Verbos del modelo */}
        <Box x={mx} y={my + 132} w={600} h={30} o={prog(t, 34.4, 35.6) * modelO} style={{ display: "flex", justifyContent: "center", gap: 18, alignItems: "center" }}>
          {verbs.map((v, i) => (
            <span key={v} style={txt(17, verbIdx === i ? 800 : 500, verbIdx === i ? C.proc : C.mute)}>
              {i > 0 ? <span style={{ color: C.line, marginRight: 18 }}>·</span> : null}
              {v}
            </span>
          ))}
        </Box>

        {/* Herramientas */}
        {/* Herramientas: al aparecer se presenta amplia (el modelo se corre a la izquierda) y luego vuelve a su tamaño compacto */}
        <Card x={toolsX} y={my} w={toolsW} h={toolsH} color={C.proc} glow={Math.max(win(t, 93, 100, 0.3, 0.6), win(t, 106, 118, 0.3, 0.6), 0.5 * bump(t, 28, 1.4))} o={prog(t, 28, 29.2)} s={mix(0.94, 1, prog(t, 28, 29.2))} style={{ overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, padding: "12px 0", textAlign: "center", opacity: 1 - toolW }}>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 6 }}>
              <BoltIcon size={20} color={C.proc} />
              <span style={txt(19, 700)}>Herramientas</span>
            </div>
            <div style={{ ...txt(14, 500, C.mute), marginTop: 6 }}>skills instaladas</div>
            <div style={txt(14, 500, C.mute)}>Figma · navegador</div>
          </div>
          <div style={{ position: "absolute", left: 0, top: 0, width: 320, height: 176, padding: "16px 20px", opacity: toolW, boxSizing: "border-box" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <BoltIcon size={22} color={C.proc} />
              <span style={txt(22, 800)}>Herramientas</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
              {["Skills instaladas", "Figma (MCP)", "Navegador", "Node · OpenSpec"].map((h) => (
                <span key={h} style={{ ...txt(13, 600, C.proc), whiteSpace: "nowrap", background: C.procTint, borderRadius: 10, padding: "8px 10px", textAlign: "center" }}>
                  {h}
                </span>
              ))}
            </div>
            <div style={{ ...txt(13, 500, C.mute), marginTop: 10 }}>Las de cada persona; lo que falta, se guía.</div>
          </div>
        </Card>

        {/* Context Engineering (rótulo secundario) */}
        <Box x={960} y={270} w={400} h={40} o={win(t, 31.5, 34.6, 0.5, 0.5)} style={{ textAlign: "center" }}>
          <Pill color={C.proc} font={mono} size={15}>Context Engineering</Pill>
        </Box>

        {/* ----- ESCENA 3: activar y reconocer ----- */}
        <Box x={960} y={300} w={440} h={82} o={win(t, 36.4, 41.4, 0.5, 0.6)} style={{ background: C.proc, borderRadius: 20, boxShadow: "0 10px 28px rgba(124,58,237,.3)", display: "flex", alignItems: "center", gap: 16, padding: "0 24px" }}>
          <div style={{ width: 44, height: 44, borderRadius: 99, background: "rgba(255,255,255,.2)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <PlayIcon size={24} color="#fff" />
            <div style={{ position: "absolute", inset: -6 + -26 * bump(t, 38, 1), borderRadius: 99, border: `3px solid rgba(255,255,255,${0.8 * bump(t, 38, 1)})` }} />
          </div>
          <div>
            <div style={txt(25, 700, "#fff")}>Activar el orquestador</div>
            <div style={{ ...monoTxt(15, "rgba(255,255,255,.8)") }}>ux-orchestrate</div>
          </div>
        </Box>
        {[
          { x: 762, l: "Inspeccionar", a: 41.2 },
          { x: 960, l: "Reconocer el estado", a: 50.5 },
          { x: 1158, l: "Clasificar el trabajo", a: 54 },
        ].map((s, i) => {
          const on = prog(t, s.a, s.a + 0.8);
          const o = win(t, 41, 59.6, 0.5, 0.5);
          return (
            <Box key={s.l} x={s.x} y={300} w={184} h={72} o={o} style={{ background: C.card, border: `2px solid ${on > 0.1 ? C.proc : C.line}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 10px", boxShadow: `0 0 0 ${on * 4}px ${hexA(C.proc, 0.15)}` }}>
              <div>
                <div style={monoTxt(13, on > 0.1 ? C.proc : C.mute)}>{`0${i + 1}`}</div>
                <div style={txt(17, 700, on > 0.1 ? C.ink : C.mute)}>{s.l}</div>
              </div>
            </Box>
          );
        })}
        {/* Clasificación del trabajo: tres grupos, se resalta Construir → Feature o evolutivo */}
        <Box x={960} y={690} w={600} h={46} o={prog(t, 54.4, 55.2) * win(t, 54, 59.6, 0.3, 0.5)} s={mix(0.96, 1, prog(t, 54.4, 55.2))} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          {["Construir", "Evaluar", "Transferir"].map((g) => {
            const on = g === "Construir" ? prog(t, 55.2, 55.9) : 0;
            return (
              <span key={g} style={{ ...txt(17, 700, on > 0.5 ? "#fff" : g === "Construir" ? C.ink : C.mute), background: on > 0.5 ? C.proc : C.card, border: `1.5px solid ${on > 0.5 ? C.proc : C.line}`, borderRadius: 99, padding: "8px 16px", opacity: g === "Construir" ? 1 : mix(1, 0.5, prog(t, 55.2, 55.9)) }}>
                {g}
              </span>
            );
          })}
          <span style={{ ...txt(17, 800, C.proc), opacity: prog(t, 55.8, 56.6), marginLeft: 4 }}>→ Feature o evolutivo</span>
        </Box>
        {[
          { y: 750, c: C.out, l: "Confirmado", d: "Flujo actual de reclamos (aprobado)", a: 51.2 },
          { y: 806, c: C.warn, l: "Supuesto", d: "Reglas de negocio", a: 52.6 },
          { y: 862, c: C.mute, l: "Pendiente", d: "Textos de error", a: 54 },
        ].map((r) => (
          <Box key={r.l} x={960} y={r.y} w={560} h={50} o={prog(t, r.a, r.a + 0.8) * win(t, 51, 59.6, 0.3, 0.5)} s={mix(0.96, 1, prog(t, r.a, r.a + 0.8))} style={{ background: C.card, border: `2px solid ${C.line}`, borderRadius: 14, display: "flex", alignItems: "center", gap: 14, padding: "0 20px" }}>
            <Dot color={r.c} size={14} />
            <span style={{ ...txt(19, 700), width: 130 }}>{r.l}</span>
            <span style={txt(18, 500, C.mute)}>{r.d}</span>
          </Box>
        ))}

        {/* ----- ESCENA 4: decide ----- */}
        <Box x={960} y={300} w={600} h={50} o={win(t, 60.8, 79.4, 0.6, 0.6)} style={{ textAlign: "center" }}>
          <div style={txt(38, 800, C.ink)}>¿Qué conviene hacer ahora?</div>
        </Box>
        {/* Escalera de preguntas: se ilumina Deducir y, al consultar, Escenario */}
        <Box x={960} y={360} w={660} h={38} o={prog(t, 61.4, 62.4) * win(t, 61, 79.4, 0.1, 0.6)} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          {[
            { l: "Deducir", on: prog(t, 62.6, 63.4) },
            { l: "Arranque", on: 0 },
            { l: "Escenario", on: prog(t, 70.4, 71.2) },
            { l: "Proveedor", on: 0 },
            { l: "Autorización", on: 0 },
          ].map((s, i) => (
            <React.Fragment key={s.l}>
              {i > 0 ? <span style={txt(16, 700, C.line)}>›</span> : null}
              <span style={{ ...txt(15, s.on > 0.5 ? 800 : 600, s.on > 0.5 ? C.proc : C.mute), background: s.on > 0.5 ? C.procTint : C.card, border: `1.5px solid ${s.on > 0.5 ? hexA(C.proc, 0.5) : C.line}`, borderRadius: 99, padding: "5px 12px" }}>
                {s.l}
              </span>
            </React.Fragment>
          ))}
        </Box>
        <Box x={960} y={914} w={460} h={34} o={win(t, 72.4, 79.4, 0.6, 0.6)} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <CheckIcon size={20} color={C.out} />
          <span style={txt(18, 600, C.mute)}>HUB pedido: no se pregunta</span>
        </Box>
        {[
          { x: 760, l: "Revisar el flujo", a: 63, chosen: false },
          { x: 960, l: "Actualizar el prototipo", a: 63.6, chosen: true },
          { x: 1160, l: "Completar información", a: 64.2, chosen: false },
        ].map((c) => {
          const o = prog(t, c.a, c.a + 0.8) * win(t, 62, 79.8, 0.1, 0.6);
          const dim = c.chosen ? 1 : mix(1, 0.4, pick);
          return (
            <Box key={c.l} x={c.x} y={715} w={180} h={80} o={o * dim} s={mix(0.94, 1, prog(t, c.a, c.a + 0.8)) * (c.chosen ? 1 + 0.05 * pick : 1)} style={{ background: c.chosen && pick > 0.1 ? C.proc : C.card, border: `2px solid ${c.chosen && pick > 0.1 ? C.proc : C.line}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 12px", boxShadow: c.chosen ? `0 8px 24px ${hexA(C.proc, 0.3 * pick)}` : "none" }}>
              <span style={txt(19, 700, c.chosen && pick > 0.1 ? "#fff" : C.ink)}>{c.l}</span>
            </Box>
          );
        })}
        <Box x={960} y={840} w={430} h={66} o={win(t, 70.2, 79.8, 0.5, 0.6)} style={{ background: C.card, border: `2px solid ${prog(t, 74.4, 75.4) > 0.5 ? C.out : C.proc}`, borderRadius: 16, display: "flex", alignItems: "center", gap: 12, padding: "0 18px" }}>
          {prog(t, 74.4, 75.4) > 0.5 ? <CheckIcon size={26} color={C.out} /> : <AskIcon size={26} color={C.proc} />}
          <div>
            <div style={txt(20, 700)}>Consultar al usuario</div>
            <div style={txt(14, 500, C.mute)}>{prog(t, 74.4, 75.4) > 0.5 ? "decisión resuelta" : "una pregunta · opciones · una recomendada"}</div>
          </div>
        </Box>

        {/* ----- ESCENA 5: capacidades ----- */}
        {[
          { x: 750, l: "Necesidad", a: 81.4 },
          { x: 960, l: "Capacidad", a: 84 },
          { x: 1170, l: "Proveedor", a: 88.8 },
        ].map((s) => (
          <Box key={s.l} x={s.x} y={252} w={160} h={24} o={prog(t, s.a, s.a + 0.6) * win(t, 81, 104.6, 0.1, 0.6)} style={{ textAlign: "center" }}>
            <span style={{ ...monoTxt(14, C.proc), letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.l}</span>
          </Box>
        ))}
        <Box x={750} y={300} w={160} h={64} o={prog(t, 81.4, 82.4) * win(t, 81, 104.6, 0.1, 0.6)} s={mix(0.94, 1, prog(t, 81.4, 82.4))} style={{ background: C.card, border: `2px solid ${C.line}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <span style={txt(18, 700)}>Mejorar el flujo</span>
        </Box>
        <Box x={960} y={300} w={160} h={64} o={prog(t, 84, 84.8) * win(t, 81, 104.6, 0.1, 0.6)} s={mix(0.94, 1, prog(t, 84, 84.8)) * (1 + 0.08 * bump(t, 85.2, 0.8))} style={{ background: C.procTint, border: `2px solid ${C.proc}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", position: "relative" }}>
          <span style={{ ...txt(18, 700), position: "absolute", opacity: 1 - prog(t, 85.2, 85.9) }}>Mejorar el flujo</span>
          <span style={{ ...txt(20, 800, C.proc), position: "absolute", opacity: prog(t, 85.4, 86.2) }}>Prototipo</span>
        </Box>
        <Box x={1170} y={300} w={160} h={64} o={prog(t, 88.8, 89.6) * win(t, 81, 104.6, 0.1, 0.6)} s={mix(0.94, 1, prog(t, 88.8, 89.6))} style={{ background: C.card, border: `2px solid ${prog(t, 89.4, 90) > 0.5 ? C.proc : C.line}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <span style={txt(18, 700, prog(t, 89.4, 90) > 0.5 ? C.ink : C.mute)}>{prog(t, 89.4, 90) > 0.5 ? "Skill elegida" : "¿Cuál?"}</span>
        </Box>
        {/* Tres orígenes del proveedor, en orden: se revisa 1, se elige 2; 3 queda como respaldo */}
        {[
          { n: 1, x: 742, l: "Preferencia guardada", d: "del proyecto o la persona", a: 86.0 },
          { n: 2, x: 960, l: "Skills instaladas", d: "de quien lo usa", a: 86.6 },
          { n: 3, x: 1178, l: "Procedimiento de respaldo", d: "si no hay ninguna", a: 87.2 },
        ].map((p) => {
          const o = prog(t, p.a, p.a + 0.8) * win(t, 85.8, 104.6, 0.1, 0.6);
          const scan = p.n === 1 ? bump(t, 88.0, 1.0) : 0;
          const sel = p.n === 2 ? prog(t, 89.2, 90.2) : 0;
          const alt = p.n === 3 ? bump(t, 91.8, 2.0) : 0;
          const dim = p.n === 2 ? 1 : mix(1, 0.55, prog(t, 89.2, 90.2)) + 0.45 * alt;
          return (
            <Box key={p.l} x={p.x} y={738} w={204} h={112} o={o * Math.min(1, dim)} s={mix(0.94, 1, prog(t, p.a, p.a + 0.8))} style={{ background: sel > 0.5 ? C.procTint : p.n === 3 ? hexA(C.card, 0.6) : C.card, border: `2px ${p.n === 3 ? "dashed" : "solid"} ${sel > 0.5 ? C.proc : p.n === 3 ? C.mute : C.line}`, borderRadius: 18, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 4, padding: "0 12px", boxShadow: `0 0 0 ${(sel + alt + scan) * 4}px ${hexA(C.proc, 0.15)}` }}>
              <span style={{ ...monoTxt(13, sel > 0.5 ? C.proc : C.mute), fontWeight: 700 }}>{`0${p.n}`}</span>
              <div style={txt(18, 700)}>{p.l}</div>
              <div style={txt(13, 500, C.mute)}>{p.d}</div>
            </Box>
          );
        })}
        <Box x={960} y={836} w={640} h={64} o={win(t, 90.6, 104.6, 0.5, 0.6)} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, opacity: prog(t, 90.8, 91.5) }}>
            <AskIcon size={20} color={C.proc} />
            <span style={txt(16, 600, C.ink)}>¿Dos skills parecidas? → pregunta cuál usar</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, opacity: prog(t, 91.8, 92.5) }}>
            <FlagIcon size={20} color={C.mute} />
            <span style={txt(16, 600, C.ink)}>¿Ninguna? → usa el respaldo y lo avisa</span>
          </div>
        </Box>
        <Box x={960} y={912} w={580} h={30} o={win(t, 92.6, 104.6, 0.6, 0.6)} style={{ textAlign: "center" }}>
          <span style={txt(17, 500, C.mute)}>Cada persona tiene skills distintas.</span>
        </Box>

        {/* ----- ESCENA 8: respuesta e iteración ----- */}
        <Card x={960} y={790} w={580} h={230} color={C.out} o={prog(t, 162.6, 163.6)} s={mix(0.95, 1, prog(t, 162.6, 163.6))}>
          <div style={{ padding: "10px 24px", display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-around" }}>
            {[
              { i: <PencilIcon size={28} color={C.out} />, l: "Cambios", d: "qué se modificó y dónde", c: C.out, a: 163.2 },
              { i: <FlagIcon size={28} color={C.warn} />, l: "Pendientes", d: "lo que falta decidir o comprobar", c: C.warn, a: 164.4 },
              { i: <CycleIcon size={28} color={C.proc} />, l: "Próximo paso", d: "siguiente escenario: test de usabilidad", c: C.proc, a: 165.6 },
            ].map((r) => (
              <div key={r.l} style={{ display: "flex", alignItems: "center", gap: 16, opacity: prog(t, r.a, r.a + 0.7) }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: hexA(r.c, 0.12), display: "flex", alignItems: "center", justifyContent: "center" }}>{r.i}</div>
                <div>
                  <div style={txt(24, 700)}>{r.l}</div>
                  <div style={txt(16, 500, C.mute)}>{r.d}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Box x={960} y={300} w={240} h={64} o={prog(t, 171.4, 172.4)} s={mix(0.94, 1, prog(t, 171.4, 172.4))} style={{ background: C.card, border: `3px solid ${C.in}`, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, boxShadow: `0 0 0 ${8 * bump(t, 173.4, 2)}px ${hexA(C.in, 0.18)}` }}>
          <CycleIcon size={26} color={C.in} />
          <span style={txt(22, 800, C.in)}>Inspeccionar</span>
        </Box>

        {/* ----- Proyecto: raíz ----- */}
        <Box x={1590} y={248} w={420} h={26} o={prog(t, 30, 31.5) * (1 - hubP) * (1 - cR)} style={{ textAlign: "center" }}>
          <span style={monoTxt(15, C.out)}>proyecto/ · ubicaciones ilustrativas</span>
        </Box>

        {/* ----- Marco del HUB ----- */}
        <Box x={1600} y={560} w={500} h={640} o={hubFrameO} s={mix(0.97, 1, hubFrameO)} style={{ background: C.card, border: `2px solid ${C.line}`, borderRadius: 22, boxShadow: "0 18px 50px rgba(20,30,60,.14)", overflow: "hidden" }}>
          {/* barra de URL */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 44, background: "#EEF0F6", borderBottom: `2px solid ${C.line}` }}>
            <div style={{ position: "absolute", left: 12, top: 8, display: "flex", gap: 6 }}>
              {["#FF6B6B", "#FFC24B", "#3DD68C"].map((c) => (
                <span key={c} style={{ width: 10, height: 10, borderRadius: 99, background: c, marginTop: 8 }} />
              ))}
            </div>
            <div style={{ position: "absolute", left: 82, top: 7, height: 30, width: 400, background: C.card, borderRadius: 99, display: "flex", alignItems: "center", paddingLeft: 14 }}>
              <span style={monoTxt(14, C.mute)}>localhost</span>
              <span style={{ position: "relative", width: 300, height: 20 }}>
                <span style={{ ...monoTxt(14, C.ink), position: "absolute", left: 0, opacity: vHub }}>/</span>
                <span style={{ ...monoTxt(14, C.ink), position: "absolute", left: 0, opacity: vProtoList }}>/prototipo</span>
                <span style={{ ...monoTxt(14, C.ink), position: "absolute", left: 0, opacity: vProtoScreen }}>/prototipo/crear-reclamo</span>
                <span style={{ ...monoTxt(14, C.ink), position: "absolute", left: 0, opacity: vDocs }}>/documentacion</span>
              </span>
            </div>
          </div>
          {/* volver al HUB */}
          <div style={{ position: "absolute", left: 22, top: 58, opacity: Math.min(1, vProtoList + vProtoScreen + vDocs), display: "flex", alignItems: "center", gap: 6, background: C.outTint, borderRadius: 99, padding: "5px 14px 5px 8px" }}>
            <BackIcon size={18} color={C.out} />
            <span style={txt(16, 700, C.out)}>HUB</span>
          </div>

          {/* vista HUB */}
          <Layer o={vHub}>
            <div style={{ position: "absolute", left: 28, top: 58 }}>
              <div style={txt(28, 800)}>HUB · portal de entregables</div>
              <div style={{ ...monoTxt(14, C.out), marginTop: 6, letterSpacing: "0.1em", textTransform: "uppercase" }}>Módulos</div>
            </div>
          </Layer>
          {/* extracción condicional */}
          <div style={{ position: "absolute", left: 30, right: 30, top: 545, height: 56, opacity: win(t, 156.4, 161.8, 0.5, 0.5), border: `2px dashed ${C.warn}`, borderRadius: 16, display: "flex", alignItems: "center", gap: 12, padding: "0 16px", background: C.warnTint }}>
            <div style={{ flex: 1 }}>
              <div style={txt(16, 700)}>Paquete para desarrollo</div>
            </div>
            <Pill color={C.warn} font={sans} size={14}>sólo en el handoff</Pill>
          </div>

          {/* vista lista del prototipo */}
          <Layer o={vProtoList}>
            <div style={{ position: "absolute", left: 28, top: 110, right: 28 }}>
              <div style={txt(32, 800)}>Prototipo</div>
              <div style={{ ...monoTxt(14, C.out), marginTop: 10, letterSpacing: "0.1em", textTransform: "uppercase" }}>Artefactos</div>
              <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ height: 70, borderRadius: 14, border: `2px solid ${prog(t, 142.7, 143.2) > 0.3 ? C.out : C.line}`, background: C.outTint, display: "flex", alignItems: "center", gap: 14, padding: "0 18px" }}>
                  <DocIcon size={28} color={C.out} />
                  <span style={{ ...txt(22, 700), flex: 1 }}>Propuesta v2</span>
                  <Pill color={C.out} font={sans} size={14}>nueva</Pill>
                </div>
                <div style={{ height: 70, borderRadius: 14, border: `2px solid ${C.line}`, display: "flex", alignItems: "center", gap: 14, padding: "0 18px" }}>
                  <DocIcon size={28} color={C.mute} />
                  <span style={{ ...txt(22, 700, C.ink), flex: 1 }}>Versión aprobada</span>
                  <Pill color={C.mute} font={sans} size={14}>para comparar</Pill>
                </div>
              </div>
            </div>
          </Layer>

          {/* pantalla del prototipo */}
          <Layer o={vProtoScreen}>
            <div style={{ position: "absolute", left: 28, top: 110, right: 28 }}>
              <div style={{ height: 52, borderRadius: 12, background: C.bg, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px" }}>
                <span style={txt(22, 800)}>Crear reclamo</span>
                <Pill color={C.mute} font={sans} size={13}>pantalla de ejemplo</Pill>
              </div>
              {[144.3, 145.8, 147.3].map((a, i) => {
                const f = win(t, a, a + 1.5, 0.3, 0.3);
                return (
                  <div key={a} style={{ marginTop: 22 }}>
                    <Skel w={90 + i * 24} h={10} color={C.mute} style={{ opacity: 0.5 }} />
                    <div style={{ marginTop: 8, height: 44, borderRadius: 10, border: `2px solid ${f > 0.2 ? C.in : C.line}`, background: f > 0.2 ? C.inTint : "#fff", display: "flex", alignItems: "center", padding: "0 14px", boxShadow: `0 0 0 ${f * 4}px ${hexA(C.in, 0.15)}` }}>
                      <Skel w={`${40 + i * 12}%`} h={9} color={f > 0.2 ? hexA(C.in, 0.5) : C.line} />
                    </div>
                  </div>
                );
              })}
              <div style={{ marginTop: 28, width: 170, height: 48, borderRadius: 12, background: C.in, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 0 ${bump(t, 148.65, 0.9) * 6}px ${hexA(C.in, 0.2)}` }}>
                <span style={txt(19, 700, "#fff")}>Enviar</span>
              </div>
            </div>
          </Layer>

          {/* documentación */}
          <Layer o={vDocs}>
            <div style={{ position: "absolute", left: 28, top: 110, right: 28 }}>
              <div style={txt(32, 800)}>Documentación</div>
              <div style={{ ...monoTxt(14, C.out), marginTop: 10, letterSpacing: "0.1em", textTransform: "uppercase" }}>Artefactos</div>
              <div style={{ marginTop: 14, height: 66, borderRadius: 14, border: `2px solid ${C.out}`, background: C.outTint, display: "flex", alignItems: "center", gap: 14, padding: "0 18px" }}>
                <DocIcon size={28} color={C.out} />
                <span style={txt(21, 700)}>Requisitos del cambio</span>
              </div>
              <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 14 }}>
                <Skel w="46%" h={16} color={C.ink} style={{ opacity: 0.75 }} />
                <Skel w="96%" h={10} />
                <Skel w="90%" h={10} />
                <Skel w="94%" h={10} />
                <Skel w="62%" h={10} />
              </div>
            </div>
          </Layer>
        </Box>

        {/* Nota: con un único entregable no hace falta HUB (queda en el hueco libre a la izquierda del HUB) */}
        <Card x={1090} y={800} w={420} h={112} color={C.proc} o={win(t, 150.2, 158.6, 0.6, 0.6)} s={mix(0.95, 1, prog(t, 150.2, 150.9))}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "0 22px", height: "100%" }}>
            <div style={{ width: 46, height: 46, borderRadius: 14, background: C.procTint, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
              <DocIcon size={26} color={C.proc} />
            </div>
            <div>
              <div style={txt(20, 800)}>¿Un único entregable?</div>
              <div style={txt(16, 500, C.mute)}>Un informe va directo, sin HUB.</div>
            </div>
          </div>
        </Card>

        {/* Contorno condicional sobre el prototipo en el HUB */}
        <Box x={1600} y={425} w={456} h={126} o={win(t, 156.6, 161.8, 0.5, 0.5) * hubP} style={{ border: `2px dashed ${C.warn}`, borderRadius: 20 }} />

        {/* ----- Bloques de módulos (árbol ⇄ HUB) ----- */}
        {/* Prototipo */}
        <Card x={gProto.x} y={gProto.y} w={gProto.w} h={gProto.h} color={C.out} glow={Math.max(protoFlash, 0.5 * bump(t, 106.4, 1.4))} o={blockBase * cardShellO} style={{ overflow: "hidden" }} dashed={blockBase < 0.9 && t < 35}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - cR }}>
            <div style={{ padding: "12px 18px", position: "relative", height: "100%" }}>
              <BlockHead
                title="Prototipo"
                path="prototipo/"
                badge={
                  t > 95.4 ? <Pill color={C.out} font={sans} size={13}>actualizado</Pill> : <Pill color={C.mute} font={sans} size={13}>existente</Pill>
                }
              />
              <div style={{ position: "absolute", left: 18, right: 18, bottom: 12, display: "flex", gap: 8, opacity: childO }}>
                <Chip>Propuesta v2 · nueva</Chip>
                <Chip color={C.mute}>Aprobada · intacta</Chip>
              </div>
              <div style={{ position: "absolute", left: 18, right: 18, bottom: 14, display: "flex", alignItems: "center", gap: 8, opacity: stepsO * (1 - hubP) }}>
                <span style={monoTxt(13)}>recorrido</span>
                {[99, 100.6, 102.2].map((a, i) => (
                  <React.Fragment key={a}>
                    <div style={{ width: 16, height: 16, borderRadius: 99, background: t > a ? C.out : C.line, flex: "none" }} />
                    {i < 2 ? (
                      <div style={{ width: 52, height: 4, background: C.line, borderRadius: 9 }}>
                        <div style={{ width: `${lin(t, a + 0.3, a + 1.6) * 100}%`, height: 4, background: C.out, borderRadius: 9 }} />
                      </div>
                    ) : null}
                  </React.Fragment>
                ))}
                <div style={{ opacity: prog(t, 103.2, 104), marginLeft: 4 }}>
                  <CheckIcon size={24} color={C.out} />
                </div>
              </div>
              <div style={{ position: "absolute", left: 18, right: 18, bottom: 10, opacity: hubP * vHub }}>
                <span style={txt(15, 500, C.mute)}>artefactos y versiones</span>
              </div>
            </div>
          </div>
          <CompactRow o={cR} color={C.out} icon={<FolderIcon size={22} color={C.out} />} title="Prototipo" />
        </Card>

        {/* Documentación */}
        <Card x={gDocs.x} y={gDocs.y} w={gDocs.w} h={gDocs.h} color={C.out} glow={docFlash} o={blockBase * cardShellO} style={{ overflow: "hidden" }} dashed={blockBase < 0.9 && t < 35}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - cR }}>
            <div style={{ padding: "12px 18px", position: "relative", height: "100%" }}>
              <BlockHead
                title="Documentación"
                path="documentacion/"
                badge={
                  t > 111.6 ? <Pill color={C.out} font={sans} size={13}>actualizado</Pill> : <Pill color={C.mute} font={sans} size={13}>existente</Pill>
                }
              />
              <div style={{ position: "absolute", left: 18, right: 18, bottom: 12, display: "flex", gap: 8, opacity: childO }}>
                <Chip>requisitos del cambio</Chip>
              </div>
              <div style={{ position: "absolute", left: 18, right: 18, bottom: 10, opacity: hubP * vHub }}>
                <span style={txt(15, 500, C.mute)}>artefactos y versiones</span>
              </div>
            </div>
          </div>
          <CompactRow o={cR} color={C.out} icon={<DocIcon size={22} color={C.out} />} title="Documentación" />
        </Card>

        {/* Presentación */}
        <Card x={gPres.x} y={gPres.y} w={gPres.w} h={gPres.h} color={C.warn} glow={presFlash} o={blockBase * cardShellO} style={{ overflow: "hidden" }} dashed={blockBase < 0.9 && t < 35}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - cR }}>
            <div style={{ padding: "12px 18px", position: "relative", height: "100%" }}>
              <BlockHead
                title="Presentación"
                path="presentaciones/"
                badge={
                  presStale > 0.5 ? (
                    <Pill color={C.warn} font={sans} size={13}>Desactualizada</Pill>
                  ) : (
                    <Pill color={C.out} font={sans} size={13}>
                      <Dot color={C.out} size={8} />
                      Aprobada
                    </Pill>
                  )
                }
              />
              <div style={{ position: "absolute", left: 18, right: 18, bottom: 12, display: "flex", gap: 8, opacity: childO * (1 - presStale) }}>
                <span style={txt(15, 500, C.mute)}>muestra el flujo anterior</span>
              </div>
              {/* aviso visible dentro del propio artefacto */}
              <div style={{ position: "absolute", left: 14, right: 14, bottom: 10, opacity: childO * presStale, display: "flex", alignItems: "center", gap: 8, background: C.warnTint, border: `1.5px solid ${hexA(C.warn, 0.45)}`, borderRadius: 10, padding: "5px 10px" }}>
                <FlagIcon size={16} color={C.warn} />
                <span style={txt(14, 700, C.warn)}>Aviso: muestra el flujo anterior</span>
              </div>
              <div style={{ position: "absolute", left: 18, right: 18, bottom: 10, opacity: hubP * vHub }}>
                <span style={txt(15, 500, C.mute)}>presentación del flujo</span>
              </div>
            </div>
          </div>
          <CompactRow o={cR} color={C.warn} icon={<ImgIcon size={22} color={C.warn} />} title="Presentación" />
        </Card>

        {/* Estado del proyecto dentro del árbol */}
        <Card x={1590} y={795} w={420} h={100} color={C.out} glow={estadoSync} o={prog(t, 114.4, 115.6) * (1 - hubP)}>
          <div style={{ padding: "12px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={txt(23, 700)}>Estado</div>
                <div style={monoTxt(13)}>.project/project.yaml</div>
              </div>
              {t > 117.5 ? <Pill color={C.out} font={sans} size={13}>actualizado</Pill> : null}
            </div>
            <div style={{ ...txt(15, 500, C.mute), marginTop: 8 }}>ubicaciones · decisiones · pendientes</div>
          </div>
        </Card>

        {/* Cursor y clic */}
        <div style={{ position: "absolute", left: curX, top: curY, opacity: curO, translate: "-6px -4px" }}>
          {ripple >= 0 ? (
            <div style={{ position: "absolute", left: -26, top: -26, width: 52, height: 52, borderRadius: 99, border: `3px solid ${C.proc}`, background: hexA(C.proc, 0.12 * (1 - ripple)), opacity: 0.85 * (1 - ripple), scale: String(0.35 + 1.15 * ripple) }} />
          ) : null}
          <div style={{ scale: String(1 - 0.14 * press), transformOrigin: "4px 2px" }}>
            <Cursor />
          </div>
        </div>
      </div>

      {/* ============ CABECERA ============ */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 124, background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg} 78%, ${hexA(C.bg, 0)} 100%)` }}>
        {SCENES.map((s) => {
          const o = win(t, s.a, s.b, 0.5, 0.5);
          if (o <= 0.001) return null;
          const sc = s.n < 3 ? C.in : s.n < 7 ? C.proc : C.out;
          return (
            <div key={s.n} style={{ position: "absolute", left: 70, top: 30, opacity: o, display: "flex", alignItems: "center", gap: 18, translate: `0 ${(1 - o) * 8}px` }}>
              <span style={{ ...monoTxt(22, sc), fontWeight: 700, background: hexA(sc, 0.1), border: `1.5px solid ${hexA(sc, 0.25)}`, borderRadius: 12, padding: "4px 12px" }}>{`0${s.n}`}</span>
              <span style={{ ...txt(36, 800), letterSpacing: "-0.01em" }}>{s.title}</span>
            </div>
          );
        })}
        <div style={{ position: "absolute", right: 70, top: 46, display: "flex", gap: 26, opacity: prog(t, 16.5, 18) }}>
          {[
            { l: "Lectura", c: C.in },
            { l: "Decisión", c: C.proc },
            { l: "Ejecución", c: C.exec },
            { l: "Actualización", c: C.out },
          ].map((k) => (
            <span key={k.l} style={{ display: "inline-flex", alignItems: "center", gap: 9, ...txt(18, 600, C.mute) }}>
              <span style={{ width: 22, height: 5, borderRadius: 9, background: k.c }} />
              {k.l}
            </span>
          ))}
        </div>
      </div>

      {/* ============ PIE ============ */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 96, background: `linear-gradient(0deg, ${C.bg} 0%, ${C.bg} 82%, ${hexA(C.bg, 0)} 100%)` }}>
        {!captions
          ? MENSAJES.map((m) => {
              const o = win(t, m.a, m.b, 0.7, 0.6);
              if (o <= 0.001) return null;
              return (
                <div key={m.text} style={{ position: "absolute", left: m.big ? 200 : 360, right: m.big ? 200 : 360, top: m.big ? 22 : 24, textAlign: "center", opacity: o, translate: `0 ${(1 - o) * 10}px`, ...txt(m.big ? 28 : 26, m.big ? 800 : 600, m.big ? C.proc : C.ink) }}>
                  {m.text}
                </div>
              );
            })
          : captionText ? (
              <div style={{ position: "absolute", left: 300, right: 300, top: 10, textAlign: "center", ...txt(27, 600) }}>{captionText}</div>
            ) : null}
        <div style={{ position: "absolute", right: 70, top: 30, ...monoTxt(14, C.mute), opacity: prog(t, 3, 4) }}>
          Ejemplo ilustrativo · v0.4.0
        </div>
        <div style={{ position: "absolute", left: 70, right: 70, bottom: 18, display: "flex", gap: 8 }}>
          {SCENES.map((s, i) => {
            const sc = s.n < 3 ? C.in : s.n < 7 ? C.proc : C.out;
            const active = i === sceneIdx;
            return (
              <div key={s.n} style={{ flex: 1, height: 6, borderRadius: 9, background: hexA(C.ink, 0.08), overflow: "hidden", boxShadow: active ? `0 0 12px ${hexA(sc, 0.45)}` : "none" }}>
                <div style={{ width: `${lin(t, s.a, s.b) * 100}%`, height: 6, borderRadius: 9, background: `linear-gradient(90deg, ${hexA(sc, 0.7)}, ${sc})` }} />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
