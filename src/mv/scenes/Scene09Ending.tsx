import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Boat, Boy, Moon, Stars, wavePath } from "../art";
import { clamp, easeInOut, PALETTE } from "../theme";

const WAVES = [
  { baseY: 760, amp: 18, color: "#14323C", beat: 0 },
  { baseY: 810, amp: 22, color: "#194049", beat: 13 },
  { baseY: 865, amp: 26, color: "#1F4C51", beat: 26 },
  { baseY: 920, amp: 30, color: "#265A58", beat: 39 },
  { baseY: 980, amp: 34, color: "#2E6960", beat: 54 },
];

export const Scene09Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeOut = interpolate(frame, [56, 68], [0, 0.86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sail = easeInOut(clamp(frame / 62));
  const boatX = 960 - sail * 20;
  const boatY = 900 - sail * 120;
  const boatScale = 0.8 - sail * 0.35;
  const boatOpacity = 1 - clamp((frame - 50) / 16);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.night }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="s9sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071119" />
            <stop offset="55%" stopColor="#0E2532" />
            <stop offset="100%" stopColor="#1B4650" />
          </linearGradient>
          <radialGradient id="s9glow">
            <stop offset="0%" stopColor={PALETTE.moon} stopOpacity={0.35} />
            <stop offset="100%" stopColor={PALETTE.moon} stopOpacity={0} />
          </radialGradient>
          <radialGradient id="s9reflection">
            <stop offset="0%" stopColor={PALETTE.moon} stopOpacity={0.4} />
            <stop offset="100%" stopColor={PALETTE.moon} stopOpacity={0} />
          </radialGradient>
        </defs>

        <rect width={1920} height={1080} fill="url(#s9sky)" />
        <Stars frame={frame} count={40} maxY={520} />

        <circle cx={960} cy={600} r={420} fill="url(#s9glow)" />
        <Moon x={960} y={600} r={190} dim={0.05} glow={1.1} />
        <ellipse cx={960} cy={880} rx={210} ry={300} fill="url(#s9reflection)" opacity={0.4} />

        {WAVES.map((wave, index) => {
          const fall = spring({
            frame: frame - wave.beat,
            fps,
            config: { damping: 20, mass: 1, stiffness: 60 },
          });
          return (
            <g key={index} transform={`translate(0 ${fall * 90})`}>
              <g transform="translate(0 14)" fill={PALETTE.ink} opacity={0.28}>
                <path d={wavePath(wave.baseY, wave.amp, index * 1.4)} />
              </g>
              <path
                d={wavePath(wave.baseY, wave.amp, index * 1.4)}
                fill={wave.color}
              />
              <path
                d={wavePath(wave.baseY, wave.amp, index * 1.4)}
                fill="none"
                stroke={PALETTE.cream}
                strokeWidth={3}
                opacity={0.12}
              />
            </g>
          );
        })}

        <g
          transform={`translate(${boatX} ${boatY}) scale(${boatScale})`}
          opacity={boatOpacity}
        >
          <g transform={`translate(0 ${Math.sin(frame / 10) * 4})`}>
            <Boat />
            <g transform="translate(104 -22) scale(0.6)">
              <Boy lanternGlow={0.7} />
            </g>
          </g>
        </g>

        <rect
          width={1920}
          height={1080}
          fill="#03070C"
          opacity={fadeOut}
        />
      </svg>
    </AbsoluteFill>
  );
};
