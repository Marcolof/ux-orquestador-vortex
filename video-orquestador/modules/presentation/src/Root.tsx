import "./index.css";
import { Composition } from "remotion";
import { Orquestador } from "./Video";
import { FPS, H, TOTAL, W } from "./theme";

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
    </>
  );
};
