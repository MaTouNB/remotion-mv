import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Cloud, CrowdFigure, Girl, wavePath } from "../art";
import {
  beatsBetween,
  beatPulse,
  PALETTE,
} from "../theme";

type Walker = {
  offset: number;
  scale: number;
  color: string;
  flip: boolean;
  hat: boolean;
};

const LAYERS: { y: number; speed: number; opacity: number; walkers: Walker[] }[] = [
  {
    y: 800,
    speed: 0.32,
    opacity: 0.55,
    walkers: Array.from({ length: 9 }, (_, i) => ({
      offset: i * 270 + 60,
      scale: 0.48,
      color: "#5C3350",
      flip: i % 2 === 0,
      hat: i % 3 === 0,
    })),
  },
  {
    y: 870,
    speed: 0.62,
    opacity: 0.85,
    walkers: Array.from({ length: 9 }, (_, i) => ({
      offset: i * 260 + 180,
      scale: 0.7,
      color: "#743B56",
      flip: i % 3 !== 0,
      hat: i % 4 === 1,
    })),
  },
  {
    y: 980,
    speed: -1.05,
    opacity: 1,
    walkers: Array.from({ length: 8 }, (_, i) => ({
      offset: i * 300 + 40,
      scale: 0.98,
      color: "#2A1626",
      flip: true,
      hat: i % 2 === 0,
    })),
  },
];

export const Scene05Crowd: React.FC = () => {
  const frame = useCurrentFrame();
  const beats = beatsBetween(309, 101);
  const step = beatPulse(frame, beats, 6) * 12;
  const pan = 40 - frame * 0.8;

  const walkerX = (layerIndex: number, offset: number, speed: number) => {
    const total = 2360;
    const raw = offset + frame * speed + step * Math.sign(speed);
    const wrapped = ((raw % total) + total) % total;
    return wrapped - 220 + pan * (0.4 + layerIndex * 0.3);
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#2B1F33" }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="s5sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2B1F33" />
            <stop offset="38%" stopColor="#6E3F58" />
            <stop offset="68%" stopColor="#C97C86" />
            <stop offset="86%" stopColor="#EBA09A" />
            <stop offset="100%" stopColor="#F3BEB0" />
          </linearGradient>
          <linearGradient id="s5sun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.cream} />
            <stop offset="100%" stopColor={PALETTE.rose} />
          </linearGradient>
          <radialGradient id="s5sunGlow">
            <stop offset="0%" stopColor={PALETTE.goldLight} stopOpacity={0.55} />
            <stop offset="100%" stopColor={PALETTE.goldLight} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="s5deck" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9A5C6C" />
            <stop offset="100%" stopColor="#57303F" />
          </linearGradient>
        </defs>

        <rect width={1920} height={1080} fill="url(#s5sky)" />

        <circle cx={1460} cy={600} r={300} fill="url(#s5sunGlow)" />
        <circle cx={1460} cy={600} r={116} fill="url(#s5sun)" opacity={0.95} />
        <g opacity={0.35}>
          <Cloud x={420} y={300} scale={1.1} color="#8C5568" opacity={0.45} />
          <Cloud x={1180} y={220} scale={0.8} color="#A2677A" opacity={0.4} />
          <Cloud x={1700} y={380} scale={0.9} color="#7C4A5E" opacity={0.45} />
        </g>

        {/* distant water */}
        <path d={wavePath(650, 14, 0.6)} fill="#B36E7B" opacity={0.55} />
        <path d={wavePath(690, 18, 2.2)} fill="#8C5568" opacity={0.7} />
        <path d={wavePath(730, 22, 3.6)} fill="#6E3F58" opacity={0.8} />

        {/* dock deck */}
        <path d="M0 780 L1920 780 L1920 1080 L0 1080 Z" fill="url(#s5deck)" />
        <g stroke="#5B3044" strokeWidth={4} opacity={0.6}>
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={0} y1={800 + i * 34} x2={1920} y2={800 + i * 34} />
          ))}
        </g>
        <path
          d="M0 780 L1920 780"
          stroke={PALETTE.rose}
          strokeWidth={8}
          opacity={0.55}
        />

        {/* railing */}
        <g stroke="#3A2030" strokeWidth={10} opacity={0.9}>
          <line x1={0} y1={700} x2={1920} y2={700} />
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={i} x1={i * 160 + 40} y1={700} x2={i * 160 + 40} y2={790} />
          ))}
        </g>

        {LAYERS.map((layer, layerIndex) => (
          <g key={layerIndex} opacity={layer.opacity}>
            {layer.walkers.map((walker, i) => (
              <g
                key={i}
                transform={`translate(${walkerX(layerIndex, walker.offset, layer.speed)} ${layer.y + Math.sin((frame + i * 20) / 8) * 2})`}
              >
                <CrowdFigure
                  scale={walker.scale}
                  color={walker.color}
                  flip={walker.flip}
                  hat={walker.hat}
                />
              </g>
            ))}
          </g>
        ))}

        {/* she is somewhere in the crowd */}
        <g
          transform={`translate(${1520 - frame * 0.62 + pan * 0.6} ${868 + Math.sin(frame / 9) * 1.5}) scale(0.62)`}
        >
          <ellipse cx={0} cy={2} rx={44} ry={8} fill={PALETTE.ink} opacity={0.28} />
          <Girl wave={8} dress={PALETTE.coral} />
        </g>

        {/* foreground post */}
        <g>
          <rect x={-10} y={690} width={46} height={400} rx={12} fill="#2A1725" />
          <circle cx={13} cy={690} r={28} fill="#2A1725" />
          <rect x={-40} y={1070} width={120} height={30} rx={10} fill="#1D0F19" />
        </g>

        <rect
          width={1920}
          height={1080}
          fill={PALETTE.goldLight}
          opacity={0.07}
        />
      </svg>
    </AbsoluteFill>
  );
};
