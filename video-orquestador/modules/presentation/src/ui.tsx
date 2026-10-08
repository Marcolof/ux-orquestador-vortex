import React from "react";
import { C, mono, sans } from "./theme";
import { hexA } from "./anim";

/* ---------- Posicionamiento por centro ---------- */
export const Box: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  o?: number;
  s?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ x, y, w, h, o = 1, s = 1, style, children }) => {
  if (o <= 0.001) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        opacity: o,
        scale: String(s),
        boxSizing: "border-box",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Tarjeta blanca con anillo de "consulta" (glow 0..1) */
export const Card: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  color?: string;
  glow?: number;
  o?: number;
  s?: number;
  dashed?: boolean;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ x, y, w, h, color = C.in, glow = 0, o = 1, s = 1, dashed, style, children }) => (
  <Box
    x={x}
    y={y}
    w={w}
    h={h}
    o={o}
    s={s}
    style={{
      background: dashed ? "transparent" : C.card,
      border: dashed ? `2px dashed ${C.line}` : `1.5px solid ${hexA(C.ink, 0.08)}`,
      borderRadius: 20,
      boxShadow: dashed
        ? "none"
        : `0 0 0 ${2 + glow * 4}px ${hexA(color, glow)}, 0 1px 2px rgba(20,30,60,0.05), 0 12px 32px rgba(20,30,60,0.08)`,
      fontFamily: sans,
      color: C.ink,
      ...style,
    }}
  >
    {children}
  </Box>
);

export const Pill: React.FC<{
  color: string;
  tint?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  font?: string;
  size?: number;
}> = ({ color, tint, children, style, font = mono, size = 14 }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontFamily: font,
      fontWeight: 700,
      fontSize: size,
      padding: "3px 11px",
      borderRadius: 99,
      color,
      background: tint ?? hexA(color, 0.12),
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </span>
);

export const Dot: React.FC<{ color: string; size?: number }> = ({ color, size = 12 }) => (
  <span
    style={{
      display: "inline-block",
      width: size,
      height: size,
      borderRadius: 99,
      background: color,
      flex: "none",
    }}
  />
);

/** Esqueleto de texto */
export const Skel: React.FC<{ w: number | string; h?: number; color?: string; style?: React.CSSProperties }> = ({
  w,
  h = 10,
  color = C.line,
  style,
}) => <div style={{ width: w, height: h, borderRadius: 99, background: color, ...style }} />;

/* ---------- Íconos ---------- */
const Svg: React.FC<{ size?: number; color?: string; fill?: string; children: React.ReactNode }> = ({
  size = 28,
  color = C.ink,
  fill = "none",
  children,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke={color}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flex: "none" }}
  >
    {children}
  </svg>
);
type IP = { size?: number; color?: string };
export const DocIcon: React.FC<IP> = (p) => (
  <Svg {...p}>
    <path d="M6 3h8l4 4v14H6z" />
    <path d="M14 3v4h4M9 12h6M9 16h6" />
  </Svg>
);
export const ImgIcon: React.FC<IP> = (p) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10" r="1.5" />
    <path d="M3 18l6-5 4 3 3-2 5 4" />
  </Svg>
);
export const CodeIcon: React.FC<IP> = (p) => (
  <Svg {...p}>
    <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" />
  </Svg>
);
export const CheckIcon: React.FC<IP> = (p) => (
  <Svg {...p}>
    <path d="M5 12l5 5 9-10" />
  </Svg>
);
export const BackIcon: React.FC<IP> = (p) => (
  <Svg {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Svg>
);
export const PlayIcon: React.FC<IP> = (p) => (
  <Svg {...p} fill={p.color ?? C.ink}>
    <path d="M8 5l11 7-11 7z" />
  </Svg>
);
export const CycleIcon: React.FC<IP> = (p) => (
  <Svg {...p}>
    <path d="M20 12a8 8 0 1 1-3-6.2M20 4v5h-5" />
  </Svg>
);
export const FolderIcon: React.FC<IP> = (p) => (
  <Svg {...p}>
    <path d="M3 7h6l2 2h10v10H3z" />
  </Svg>
);
export const AskIcon: React.FC<IP> = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01" />
  </Svg>
);
export const PencilIcon: React.FC<IP> = (p) => (
  <Svg {...p}>
    <path d="M4 20l4-1 11-11-3-3L5 16z" />
  </Svg>
);
export const FlagIcon: React.FC<IP> = (p) => (
  <Svg {...p}>
    <path d="M5 21V4M5 5h12l-2 4 2 4H5" />
  </Svg>
);
export const BoltIcon: React.FC<IP> = (p) => (
  <Svg {...p}>
    <path d="M13 3L5 14h6l-1 7 8-11h-6z" />
  </Svg>
);
export const Cursor: React.FC = () => (
  <svg width="30" height="34" viewBox="0 0 24 28" style={{ filter: "drop-shadow(0 3px 4px rgba(0,0,0,.25))" }}>
    <path d="M3 2l16 9-7 2-3 7z" fill={C.ink} stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

/* ---------- Flechas ---------- */
export type ArrowSpec = {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  p: number; // 0..1 dibujo
  color: string;
  width?: number;
  dashed?: boolean;
  bend?: number; // curvatura lateral (legado); si se omite se usa `shape`
  /** forma de la curva: "auto" (S suave, horizontal o vertical según la dirección), "vh" (sale vertical, llega horizontal), "hv" (sale horizontal, llega vertical) */
  shape?: "auto" | "vh" | "hv";
  dot?: number; // 0..1 posición del pulso (negativo = sin pulso)
  o?: number;
  ring?: boolean; // aro en el origen (por defecto sí)
};

/** Conector: aro en el origen, curva cúbica suave y punta abierta (chevron) */
const Arrow: React.FC<{ a: ArrowSpec }> = ({ a }) => {
  const { x1, y1, x2, y2, p, color, width = 4, dashed, bend, shape = "auto", dot = -1, o = 1, ring = true } = a;
  if ((p <= 0.001 && dot < 0) || o <= 0.001) return null;
  const dx = x2 - x1;
  const dy = y2 - y1;
  let c1x: number, c1y: number, c2x: number, c2y: number;
  if (bend !== undefined) {
    // cuadrática con desplazamiento lateral, expresada como cúbica
    const len = Math.hypot(dx, dy) || 1;
    const qx = (x1 + x2) / 2 - (dy / len) * bend;
    const qy = (y1 + y2) / 2 + (dx / len) * bend;
    c1x = x1 + (2 / 3) * (qx - x1);
    c1y = y1 + (2 / 3) * (qy - y1);
    c2x = x2 + (2 / 3) * (qx - x2);
    c2y = y2 + (2 / 3) * (qy - y2);
  } else if (shape === "vh") {
    [c1x, c1y, c2x, c2y] = [x1, y1 + 0.6 * dy, x2 - 0.6 * dx, y2];
  } else if (shape === "hv") {
    [c1x, c1y, c2x, c2y] = [x1 + 0.6 * dx, y1, x2, y2 - 0.6 * dy];
  } else if (Math.abs(dx) >= Math.abs(dy) * 0.6) {
    [c1x, c1y, c2x, c2y] = [x1 + 0.5 * dx, y1, x2 - 0.5 * dx, y2];
  } else {
    [c1x, c1y, c2x, c2y] = [x1, y1 + 0.5 * dy, x2, y2 - 0.5 * dy];
  }
  const d = `M${x1} ${y1} C${c1x} ${c1y} ${c2x} ${c2y} ${x2} ${y2}`;
  // dirección de llegada (tangente final); si el control coincide con el extremo, se usa el anterior
  const tx = Math.hypot(x2 - c2x, y2 - c2y) > 0.5 ? x2 - c2x : x2 - c1x;
  const ty = Math.hypot(x2 - c2x, y2 - c2y) > 0.5 ? y2 - c2y : y2 - c1y;
  const ang = Math.atan2(ty, tx);
  const hl = 6 + width * 2.2;
  const spread = 0.72; // apertura del chevron (radianes a cada lado)
  const h1x = x2 - Math.cos(ang - spread) * hl;
  const h1y = y2 - Math.sin(ang - spread) * hl;
  const h2x = x2 - Math.cos(ang + spread) * hl;
  const h2y = y2 - Math.sin(ang + spread) * hl;
  const headO = Math.max(0, Math.min(1, (p - 0.86) / 0.14));
  const ringO = Math.max(0, Math.min(1, p / 0.12));
  const u = dot;
  const b = (k0: number, k1: number, k2: number, k3: number) =>
    (1 - u) ** 3 * k0 + 3 * (1 - u) ** 2 * u * k1 + 3 * (1 - u) * u * u * k2 + u ** 3 * k3;
  const ringR = 4 + width * 0.9;
  return (
    <g opacity={o}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={dashed ? "0.025 0.02" : 1}
        strokeDashoffset={dashed ? 0 : 1 - p}
        opacity={dashed ? p : 1}
      />
      <path
        d={`M${h1x} ${h1y} L${x2} ${y2} L${h2x} ${h2y}`}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={headO}
      />
      {ring ? <circle cx={x1} cy={y1} r={ringR} fill="#FFFFFF" stroke={color} strokeWidth={Math.max(2.5, width * 0.8)} opacity={ringO} /> : null}
      {dot >= 0 && dot <= 1 ? (
        <circle cx={b(x1, c1x, c2x, x2)} cy={b(y1, c1y, c2y, y2)} r={9} fill={color} stroke="#fff" strokeWidth={3} />
      ) : null}
    </g>
  );
};

export const Arrows: React.FC<{ list: ArrowSpec[] }> = ({ list }) => (
  <svg
    width={1920}
    height={1080}
    viewBox="0 0 1920 1080"
    style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
  >
    {list.map((a) => (
      <Arrow key={a.id} a={a} />
    ))}
  </svg>
);
