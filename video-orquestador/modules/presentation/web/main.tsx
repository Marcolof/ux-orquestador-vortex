import React, { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Player, PlayerRef } from "@remotion/player";
import { Orquestador } from "../src/Video";
import { DURATION, FPS, H, SCENES, TIME_SCALE, TOTAL, W } from "../src/theme";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
// SCENES está en segundos de la línea interna; el reproductor trabaja en segundos reales.
const real = (timeline: number) => timeline / TIME_SCALE;
const RATES = [0.75, 1, 1.5, 2];

const App: React.FC = () => {
  const ref = useRef<PlayerRef>(null);
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState(0);
  const [captions, setCaptions] = useState(false);
  const [rate, setRate] = useState(1);

  useEffect(() => {
    const p = ref.current;
    if (!p) return;
    const onF = (e: { detail: { frame: number } }) => setFrame(e.detail.frame);
    const onP = () => setPlaying(true);
    const onPa = () => setPlaying(false);
    p.addEventListener("frameupdate", onF);
    p.addEventListener("play", onP);
    p.addEventListener("pause", onPa);
    p.addEventListener("ended", onPa);
    return () => {
      p.removeEventListener("frameupdate", onF);
      p.removeEventListener("play", onP);
      p.removeEventListener("pause", onPa);
      p.removeEventListener("ended", onPa);
    };
  }, []);

  const seek = useCallback((s: number) => ref.current?.seekTo(Math.round(Math.max(0, Math.min(TOTAL - 1, s * FPS)))), []);
  const toggle = useCallback(() => ref.current?.toggle(), []);
  const t = frame / FPS;
  const cur = Math.max(0, SCENES.findIndex((s) => t >= real(s.a) && t < real(s.b)));

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.code === "Space") { e.preventDefault(); toggle(); }
      if (e.code === "ArrowRight") seek(t + 5);
      if (e.code === "ArrowLeft") seek(t - 5);
      if (e.code === "ArrowDown") seek(real(SCENES[Math.min(7, cur + 1)].a));
      if (e.code === "ArrowUp") seek(real(SCENES[Math.max(0, cur - 1)].a));
      if (e.key === "s") setRate((r) => RATES[(RATES.indexOf(r) + 1) % RATES.length]);
      if (e.key === "f") ref.current?.requestFullscreen();
      if (e.key === "c") setCaptions((c) => !c);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [t, cur, seek, toggle]);

  const btn: React.CSSProperties = { font: "600 14px Inter, system-ui, sans-serif", border: "1px solid #D5DAE8", background: "#fff", color: "#121A2F", borderRadius: 10, padding: "8px 14px", cursor: "pointer" };

  return (
    <div style={{ maxWidth: 1600, margin: "0 auto", padding: "12px 16px 28px", fontFamily: "Inter, system-ui, sans-serif", color: "#121A2F" }}>
      {/* Bloque principal (título + video + controles): su ancho sale de la altura disponible para que entre en la pantalla sin scroll */}
      <div style={{ width: "min(100%, max(480px, calc((100dvh - 168px) * 16 / 9)))", margin: "0 auto" }}>
      <a href="../../../index.html" style={{ display: "inline-block", marginBottom: 6, font: "700 14px Inter, system-ui, sans-serif", color: "#7C3AED", textDecoration: "none" }}>← Volver al Hub</a>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
        <h1 style={{ font: "800 22px Inter, system-ui, sans-serif", margin: 0 }}>Project Orchestrator UX 0.4.0 · cómo funciona</h1>
        <span style={{ color: "#68718F", fontSize: 13 }}>Espacio: play/pausa · ← → ±5 s · ↑ ↓ escena · S velocidad · C subtítulos · F pantalla completa</span>
      </div>
      <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 12px 40px rgba(20,30,60,.14)", border: "1px solid #D5DAE8" }}>
        <Player
          ref={ref}
          component={Orquestador}
          inputProps={{ captions }}
          durationInFrames={TOTAL}
          fps={FPS}
          compositionWidth={W}
          compositionHeight={H}
          style={{ width: "100%" }}
          clickToPlay
          playbackRate={rate}
          acknowledgeRemotionLicense
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
        <button style={{ ...btn, minWidth: 92 }} onClick={toggle}>{playing ? "Pausa" : t >= DURATION - 0.1 ? "Repetir" : "Reproducir"}</button>
        <span style={{ fontVariantNumeric: "tabular-nums", fontSize: 14, minWidth: 90 }}>{fmt(t)} / {fmt(DURATION)}</span>
        <input type="range" min={0} max={TOTAL - 1} value={frame} onChange={(e) => seek(Number(e.target.value) / FPS)} style={{ flex: 1, accentColor: "#7C3AED" }} aria-label="Posición del video" />
        <div role="group" aria-label="Velocidad" style={{ display: "inline-flex", border: "1px solid #D5DAE8", borderRadius: 10, overflow: "hidden" }}>
          {RATES.map((r) => (
            <button key={r} aria-pressed={rate === r} onClick={() => setRate(r)} style={{ ...btn, border: 0, borderRadius: 0, padding: "8px 11px", fontVariantNumeric: "tabular-nums", background: rate === r ? "#7C3AED" : "#fff", color: rate === r ? "#fff" : "#121A2F" }}>{`${r}×`}</button>
          ))}
        </div>
        <button style={{ ...btn, background: captions ? "#F0E8FF" : "#fff" }} onClick={() => setCaptions(!captions)}>Subtítulos</button>
        <button style={btn} onClick={() => ref.current?.requestFullscreen()}>Pantalla completa</button>
      </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 8, marginTop: 18 }}>
        {SCENES.map((s, i) => (
          <button key={s.n} onClick={() => { seek(real(s.a)); ref.current?.play(); }} style={{ ...btn, textAlign: "left", display: "flex", gap: 10, background: i === cur ? "#F0E8FF" : "#fff", borderColor: i === cur ? "#7C3AED" : "#D5DAE8" }}>
            <span style={{ color: "#7C3AED", fontFamily: "monospace" }}>{`0${s.n}`}</span>
            <span style={{ flex: 1 }}>{s.title}</span>
            <span style={{ color: "#68718F", fontWeight: 500 }}>{fmt(real(s.a))}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
