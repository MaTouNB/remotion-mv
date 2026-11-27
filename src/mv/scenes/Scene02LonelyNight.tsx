import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  Boat,
  Boy,
  Cloud,
  Moon,
  Sparkle,
  wavePath,
} from "../art";
import {
  MOON,
  beatsBetween,
  beatPulse,
  clamp,
  easeInOut,
  halfBeatPulse,
  PALETTE,
} from "../theme";

const STARS = Array.from({ length: 46 }, (_, i) => ({
  x: ((i * 7919 + 233) % 1860) + 30,
  y: (i * 104729 + 97) % 520,
  size: 2.2 + ((i * 37) % 10) / 3,
  offset: (i * 3) % 7,
}));

export const Scene02LonelyNight: React.FC = () => {
  const frame = useCurrentFrame();
  const beats = beatsBetween(104, 64);

  const zoom = 1.2 - 0.2 * easeInOut(frame / 46);
  const dim = interpolate(frame, [6, 36], [0, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lanternGlow = 0.45 + beatPulse(frame, beats, 9) * 1.1;
  const starPulse = 0.18 + 0.82 * halfBeatPulse(frame, 4);

  const cloudX1 = interpolate(frame, [0, 64], [1620, 900]);
  const cloudX2 = interpolate(frame, [0, 64], [180, 760]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.night }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="s2sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#050D15" />
            <stop offset="55%" stopColor={PALETTE.deepNight} />
            <stop offset="100%" stopColor="#0E2C36" />
          </linearGradient>
          <radialGradient id="s2halo">
            <stop offset="0%" stopColor={PALETTE.goldLight} stopOpacity={0.55} />
            <stop offset="100%" stopColor={PALETTE.goldLight} stopOpacity={0} />
          </radialGradient>
        </defs>

        <rect width={1920} height={1080} fill="url(#s2sky)" />

        <g transform={`scale(${zoom})`} style={{ transformOrigin: "50% 55%" }}>
          <g opacity={starPulse}>
            {STARS.map((star, i) => (
              <g
                key={i}
                transform={`translate(${star.x} ${star.y})`}
                opacity={0.35 + 0.65 * Math.abs(Math.sin((frame + star.offset) / 9))}
              >
                <Sparkle size={star.size} />
              </g>
            ))}
          </g>

          <Moon x={MOON.x} y={MOON.y} r={MOON.r} dim={dim} glow={1.1} />

          <Cloud
            x={cloudX1}
            y={300}
            scale={1.15}
            color="#1B2A38"
            opacity={0.95}
          />
          <Cloud
            x={cloudX2}
            y={250}
            scale={0.9}
            color="#22323F"
            opacity={0.8}
          />

          <ellipse
            cx={880}
            cy={940}
            rx={120}
            ry={70}
            fill="url(#s2halo)"
            opacity={0.55}
          />

          {[
            { baseY: 800, amp: 18, color: "#0F2C36", phase: 0.8 },
            { baseY: 860, amp: 24, color: "#123640", phase: 2.1 },
            { baseY: 930, amp: 30, color: "#17454B", phase: 3.4 },
            { baseY: 1000, amp: 36, color: "#1D5150", phase: 4.6 },
          ].map((wave, index) => (
            <g key={index}>
              <path
                d={wavePath(wave.baseY, wave.amp, wave.phase)}
                fill={wave.color}
              />
              <path
                d={wavePath(wave.baseY, wave.amp, wave.phase)}
                fill="none"
                stroke={PALETTE.foam}
                strokeWidth={2}
                opacity={0.08}
              />
            </g>
          ))}

          <g
            transform={`translate(880 ${940 + Math.sin(frame / 14) * 5})`}
            opacity={0.9}
          >
            <Boat scale={0.62} />
            <g transform="translate(72 -20) scale(0.44)">
              <Boy lanternGlow={lanternGlow} />
            </g>
          </g>
        </g>

        <rect
          width={1920}
          height={1080}
          fill="#0A1A2A"
          opacity={0.08 + 0.08 * clamp(frame / 40)}
        />
      </svg>
    </AbsoluteFill>
  );
};
