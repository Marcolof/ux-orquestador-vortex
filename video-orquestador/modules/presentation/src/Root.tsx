import "./index.css";
import { Composition } from "remotion";
import { Orquestador } from "./Video";
import { FPS, H, TOTAL, W } from "./theme";
import { Comparacion } from "./comparacion/Comparacion";
import { FPS as FPS_C, TOTAL as TOTAL_C } from "./comparacion/tiempo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Orquestador"
        component={Orquestador}
        durationInFrames={TOTAL}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ captions: false }}
      />
      <Composition
        id="OrquestadorSubtitulado"
        component={Orquestador}
        durationInFrames={TOTAL}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ captions: true }}
      />
      <Composition id="Comparacion" component={Comparacion} durationInFrames={TOTAL_C} fps={FPS_C} width={W} height={H} />
    </>
  );
};
