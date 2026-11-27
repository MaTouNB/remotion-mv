import { Composition } from "remotion";
import { AudioReactiveTest } from "./AudioReactiveTest";
import { PaperCutMV, PaperCutMVWithAudio } from "./mv/MV";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./mv/theme";
import { PaperCutTest } from "./PaperCutTest";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PaperCutMV"
        component={PaperCutMV}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PaperCutMVWithAudio"
        component={PaperCutMVWithAudio}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PaperCutTest"
        component={PaperCutTest}
        durationInFrames={90}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "PAPER",
          subtitle: "BEAT",
        }}
      />
      <Composition
        id="AudioBarsTest"
        component={AudioReactiveTest}
        durationInFrames={90}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
