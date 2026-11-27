import { AbsoluteFill, useCurrentFrame } from "remotion";
import { KongmingLantern, Moon, Stars, wavePath } from "../art";
import { clamp, halfBeatPulse, MOON, PALETTE } from "../theme";

const LANTERNS = Array.from({ length: 16 }, (_, i) => ({
  x: 120 + ((i * 211 + 60) % 1680),
  delay: i * 5.6,
  rise: 260 + (i % 5) * 78,
  scale: 0.42 + (i % 4) * 0.12,
  sway: 14 + (i % 3) * 8,
  phase: (i * 1.9) % 6.28,
}));

export const Scene07Gratitude: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = halfBeatPulse(frame, 5);
  const tilt = -clamp(frame / 70) * 80;
  const camera = 1.02 + clamp(frame / 70) * 0.04;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A1420" }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="s7sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A1420" />
            <stop offset="52%" stopColor="#15303C" />
            <stop offset="82%" stopColor="#5A4A45" />
            <stop offset="100%" stopColor="#8C5F44" />
          </linearGradient>
          <radialGradient id="s7warm">
            <stop offset="0%" stopColor={PALETTE.gold} stopOpacity={0.4} />
            <stop offset="100%" stopColor={PALETTE.gold} stopOpacity={0} />
          </radialGradient>
        </defs>

        <rect width={1920} height={1080} fill="url(#s7sky)" />
        <Stars frame={frame} count={44} maxY={560} />

        <g transform={`translate(0 ${tilt}) scale(${camera})`} style={{ transformOrigin: "50% 70%" }}>
          <Moon x={MOON.x} y={MOON.y} r={MOON.r} dim={0.1} glow={0.9} />
          <ellipse cx={960} cy={840} rx={780} ry={300} fill="url(#s7warm)" opacity={0.65} />

          {/* back hills */}
          <path d={wavePath(700, 30, 0.8)} fill="#132A33" />
          <path d={wavePath(770, 36, 2.2)} fill="#1A3A3F" />

          {/* lanterns behind the front hill */}
          {LANTERNS.map((l, i) => {
            const t = clamp((frame - l.delay) / 58);
            const y = 880 - t * l.rise;
            const x = l.x + Math.sin(frame / 20 + l.phase) * l.sway;
            const appear = clamp((frame - l.delay) / 10);
            if (t <= 0) return null;
            return (
              <g
                key={i}
                transform={`translate(${x} ${y})`}
                opacity={appear * (0.7 + 0.3 * pulse)}
              >
                <KongmingLantern scale={l.scale} glow={0.8 + pulse * 0.5} />
              </g>
            );
          })}

          {/* front hill */}
          <path d={wavePath(900, 34, 3.6)} fill="#0E2029" />
          <path d={wavePath(990, 40, 5.1)} fill="#091820" />
        </g>

        <rect
          width={1920}
          height={1080}
          fill={PALETTE.gold}
          opacity={0.05}
        />
      </svg>
    </AbsoluteFill>
  );
};
