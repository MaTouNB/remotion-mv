import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Boy,
  Boat,
  Cloud,
  Moon,
  Stars,
  wavePath,
} from "../art";
import { beatsBetween, beatPulse, MOON, PALETTE, WIDTH } from "../theme";

const WAVES = [
  { baseY: 770, amp: 22, color: PALETTE.seaDeep, beat: 2, phase: 0.4 },
  { baseY: 815, amp: 26, color: "#164049", beat: 15, phase: 1.1 },
  { baseY: 860, amp: 30, color: PALETTE.seaMid, beat: 27, phase: 2.2 },
  { baseY: 905, amp: 34, color: "#245C58", beat: 40, phase: 3.3 },
  { baseY: 950, amp: 38, color: PALETTE.seaLight, beat: 53, phase: 4.1 },
  { baseY: 1000, amp: 42, color: "#35776C", beat: 65, phase: 5.2 },
];

export const Scene01SetSail: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beats = beatsBetween(0, 104);

  const moonRise = spring({
    frame,
    fps,
    config: { damping: 18, mass: 1.1 },
  });
  const moonIn = 0.82 + 0.18 * moonRise;

  const boatSpring = spring({
    frame: frame - 78,
    fps,
    config: { damping: 13, mass: 1 },
  });

  const lanternGlow = 0.75 + beatPulse(frame, beats, 11) * 0.7;
  const camera = 1 + frame * 0.0006;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.night }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="s1sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.night} />
            <stop offset="52%" stopColor={PALETTE.deepNight} />
            <stop offset="78%" stopColor="#13414A" />
            <stop offset="100%" stopColor={PALETTE.teal} />
          </linearGradient>
          <linearGradient id="s1reflection" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.moon} stopOpacity={0.4} />
            <stop offset="100%" stopColor={PALETTE.moon} stopOpacity={0} />
          </linearGradient>
        </defs>

        <rect width={1920} height={1080} fill="url(#s1sky)" />

        <g transform={`scale(${camera})`} style={{ transformOrigin: "50% 100%" }}>
          <Stars frame={frame} count={40} maxY={560} />

          <g
            transform={`translate(${MOON.x} ${MOON.y - (1 - moonRise) * 70})`}
            opacity={moonIn}
          >
            <Moon x={0} y={0} r={MOON.r} glow={1.05} />
          </g>

          <Cloud
            x={420}
            y={430}
            scale={0.8}
            color="#1B3040"
            opacity={0.55}
          />
          <Cloud
            x={1500}
            y={520}
            scale={0.62}
            color="#1B3040"
            opacity={0.4}
          />



          {WAVES.map((wave, index) => {
            const rise = spring({
              frame: frame - wave.beat,
              fps,
              config: { damping: 16, mass: 0.85, stiffness: 110 },
            });
            const y = (1 - rise) * 190;
            return (
              <g key={index}>
                <g transform={`translate(0 ${y})`}>
                  <g transform="translate(0 14)" fill={PALETTE.ink} opacity={0.3}>
                    <path d={wavePath(wave.baseY, wave.amp, wave.phase)} />
                  </g>
                  <path
                    d={wavePath(wave.baseY, wave.amp, wave.phase)}
                    fill={wave.color}
                  />
                  <path
                    d={wavePath(wave.baseY, wave.amp, wave.phase)}
                    fill="none"
                    stroke={PALETTE.cream}
                    strokeWidth={3}
                    opacity={0.14}
                  />
                </g>
                {index === 3 && (
                  <g
                    transform={`translate(980 ${880 + (1 - boatSpring) * 260})`}
                    opacity={boatSpring}
                  >
                    <g transform={`translate(0 ${Math.sin(frame / 11) * 4})`}>
                      <Boat scale={0.92} />
                      <g transform="translate(108 -20) scale(0.62)">
                        <Boy lanternGlow={lanternGlow} />
                      </g>
                    </g>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        <rect
          width={WIDTH}
          height={1080}
          fill={PALETTE.night}
          opacity={0.12}
        />
      </svg>
    </AbsoluteFill>
  );
};
