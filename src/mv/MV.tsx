import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Vignette } from "./art";
import { Scene01SetSail } from "./scenes/Scene01SetSail";
import { Scene02LonelyNight } from "./scenes/Scene02LonelyNight";
import { Scene03ThinkingOfYou } from "./scenes/Scene03ThinkingOfYou";
import { Scene04NoFear } from "./scenes/Scene04NoFear";
import { Scene05Crowd } from "./scenes/Scene05Crowd";
import { Scene06Farewell } from "./scenes/Scene06Farewell";
import { Scene07Gratitude } from "./scenes/Scene07Gratitude";
import { Scene08InYourEyes } from "./scenes/Scene08InYourEyes";
import { Scene09Ending } from "./scenes/Scene09Ending";
import { PALETTE, SHOTS } from "./theme";

const SCENES = [
  Scene01SetSail,
  Scene02LonelyNight,
  Scene03ThinkingOfYou,
  Scene04NoFear,
  Scene05Crowd,
  Scene06Farewell,
  Scene07Gratitude,
  Scene08InYourEyes,
  Scene09Ending,
];

const NAMES = [
  "01 启航",
  "02 孤夜",
  "03 想着你",
  "04 不惶恐",
  "05 人来人往",
  "06 离开",
  "07 感谢",
  "08 你眼中",
  "09 尾声",
];

const Scenes: React.FC = () => {
  return (
    <>
      {SHOTS.map((shot, index) => {
        const Scene = SCENES[index];
        return (
          <Sequence
            key={shot.id}
            from={shot.from}
            durationInFrames={shot.duration}
            name={NAMES[index]}
          >
            <Scene />
            <Vignette />
          </Sequence>
        );
      })}
    </>
  );
};

/** Silent cut, for adding music + voiceover inside Douyin. */
export const PaperCutMV: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.night }}>
      <Scenes />
    </AbsoluteFill>
  );
};

/** Same picture with the reference audio baked in. */
export const PaperCutMVWithAudio: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.night }}>
      <Audio src={staticFile("bgm-normalized.wav")} />
      <Scenes />
    </AbsoluteFill>
  );
};
