import { Audio } from "@remotion/media";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const BAR_COUNT = 64;

export const AudioReactiveTest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const audioData = useAudioData(staticFile("test-tone.wav"));

  if (!audioData) {
    return <AbsoluteFill style={{ backgroundColor: "#0E1F33" }} />;
  }

  const samples = visualizeAudio({
    audioData,
    frame,
    fps,
    numberOfSamples: BAR_COUNT,
  });

  const barWidth = width / BAR_COUNT;
  const beat = Math.pow(1 - (frame % 15) / 15, 3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E1F33" }}>
      <Audio src={staticFile("test-tone.wav")} />
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id="barGradient" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#E4685B" />
            <stop offset="55%" stopColor="#F0B24A" />
            <stop offset="100%" stopColor="#F6E7C9" />
          </linearGradient>
        </defs>
        {samples.map((sample, index) => {
          const value = Math.max(0.02, sample);
          const barHeight = interpolate(value, [0, 1], [24, 620]);
          return (
            <rect
              key={index}
              x={index * barWidth + 6}
              y={height - 120 - barHeight}
              width={barWidth - 12}
              height={barHeight}
              rx={8}
              fill="url(#barGradient)"
              opacity={0.55 + value * 0.45}
            />
          );
        })}
        <circle
          cx={width / 2}
          cy={height - 90}
          r={16 + beat * 6}
          fill="#F6E7C9"
        />
      </svg>
    </AbsoluteFill>
  );
};
