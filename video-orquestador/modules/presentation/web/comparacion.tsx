import React, { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Player, PlayerRef } from "@remotion/player";
import { Comparacion } from "../src/comparacion/Comparacion";
import { DURACION, ESCENAS, FPS, TOTAL } from "../src/comparacion/tiempo";
import { crearSonido } from "./sonido";

const reloj = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const PORTADA = Math.round(11.2 * FPS);

const CLAVE = "orquestador-ux-sonido";
const guardado = () => { try { return localStorage.getItem(CLAVE) !== "no"; } catch { return true; } };
const sonido = crearSonido();

const App: React.FC = () => {
  const ref = useRef<PlayerRef>(null);
  const [anda, setAnda] = useState(false);
  const [cuadro, setCuadro] = useState(0);
  const [empezo, setEmpezo] = useState(false);
  const [suena, setSuena] = useState(guardado);

  useEffect(() => {
    sonido.activar(suena);
    try { localStorage.setItem(CLAVE, suena ? "si" : "no"); } catch { /* sin almacenamiento, vale para esta visita */ }
  }, [suena]);

  useEffect(() => {
    const p = ref.current;
    if (!p) return;
    const enCuadro = (e: { detail: { frame: number } }) => { setCuadro(e.detail.frame); sonido.seguir(e.detail.frame / FPS, p.isPlaying()); };
    const si = () => setAnda(true), no = () => setAnda(false);
    p.addEventListener("frameupdate", enCuadro);
    p.addEventListener("play", si);
    p.addEventListener("pause", no);
    p.addEventListener("ended", no);
    return () => {
      p.removeEventListener("frameupdate", enCuadro);
      p.removeEventListener("play", si);
      p.removeEventListener("pause", no);
      p.removeEventListener("ended", no);
    };
  }, []);

  const ir = useCallback((s: number) => { setEmpezo(true); ref.current?.seekTo(Math.round(Math.max(0, Math.min(TOTAL - 1, s * FPS)))); }, []);
  const alternar = useCallback(() => {
    sonido.despertar();
    if (!empezo) { ir(0); ref.current?.play(); } else ref.current?.toggle();
  }, [empezo, ir]);
  const t = empezo ? cuadro / FPS : 0;
  const actual = ESCENAS.reduce((n, e, i) => (t >= e.a ? i : n), 0);
  const final = empezo && !anda && t >= DURACION - 0.1;

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const enControl = (e.target as HTMLElement).closest("button, input, a");
      if (e.code === "Space" && !enControl) { e.preventDefault(); alternar(); }
      if (e.code === "ArrowRight" && !enControl) ir(t + 5);
      if (e.code === "ArrowLeft" && !enControl) ir(t - 5);
      if (e.key.toLowerCase() === "f") ref.current?.requestFullscreen();
      if (e.key.toLowerCase() === "m") setSuena((v) => !v);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [t, alternar, ir]);

  return (
    <main>
      <a className="volver" href="../../../../index.html">← Volver al Hub</a>
      <h1>El nuevo Orquestador UX</h1>
      <div className="marco">
        <Player ref={ref} component={Comparacion} durationInFrames={TOTAL} fps={FPS} compositionWidth={1920} compositionHeight={1080} initialFrame={PORTADA} moveToBeginningWhenEnded={false} style={{ width: "100%" }} acknowledgeRemotionLicense />
        <button className={anda ? "tapa" : "tapa ver"} onClick={alternar} aria-label={anda ? "Pausar" : final ? "Ver de nuevo" : "Reproducir"}>
          <span><svg viewBox="0 0 24 24" width="46" height="46" fill="currentColor"><path d="M8 5.2v13.6L19 12z" /></svg></span>
        </button>
      </div>
      <div className="controles">
        <button className="principal" onClick={() => { if (final) ir(0); alternar(); }}>{anda ? "Pausar" : final ? "Ver de nuevo" : "Reproducir"}</button>
        <input type="range" min={0} max={TOTAL - 1} value={empezo ? cuadro : 0} onChange={(e) => ir(Number(e.target.value) / FPS)} aria-label="Posición del video" aria-valuetext={`${reloj(t)} de ${reloj(DURACION)}`} />
        <span className="tiempo">{reloj(t)} / {reloj(DURACION)}</span>
        <button className="sonido" aria-pressed={suena} onClick={() => { sonido.despertar(); setSuena(!suena); }}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />{suena ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.5a8 8 0 0 1 0 11" /> : <path d="m16 9.5 5 5M21 9.5l-5 5" />}</svg>
          Sonido
        </button>
        <button onClick={() => ref.current?.requestFullscreen()}>Pantalla completa</button>
      </div>
      <nav aria-label="Partes del video">
        {ESCENAS.map((e, i) => (
          <button key={e.titulo} aria-current={empezo && i === actual ? "true" : undefined} onClick={() => { sonido.despertar(); const andaba = ref.current?.isPlaying(); ir(e.a + (i ? 0.1 : 0)); if (!andaba) ref.current?.play(); /* si andaba, el reproductor retoma solo */ }}><span>{e.titulo}</span><span className="tiempo">{reloj(e.a)}</span></button>
        ))}
      </nav>
    </main>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
