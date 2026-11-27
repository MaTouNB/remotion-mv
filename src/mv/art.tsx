import { useId } from "react";
import { HEIGHT, PALETTE, WIDTH } from "./theme";

const uid = (raw: string) => raw.replace(/:/g, "");

export const wavePath = (
  baseY: number,
  amplitude: number,
  phase: number,
  freq = 1.15,
): string => {
  const points: string[] = [`M0 ${baseY}`];
  const step = 80;
  for (let x = 0; x <= WIDTH + step; x += step) {
    const y =
      baseY -
      Math.sin((x / WIDTH) * Math.PI * 2 * freq + phase) * amplitude -
      Math.sin((x / WIDTH) * Math.PI * 5.3 + phase * 1.7) * amplitude * 0.32;
    points.push(`L ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  points.push(`L ${WIDTH} ${HEIGHT + 120}`, `L 0 ${HEIGHT + 120}`, "Z");
  return points.join(" ");
};

export const scallopPath = (
  baseY: number,
  size: number,
  height: number,
): string => {
  const points: string[] = [`M0 ${baseY}`];
  for (let x = 0; x < WIDTH; x += size) {
    points.push(`Q ${x + size / 2} ${baseY - height} ${x + size} ${baseY}`);
  }
  points.push(`L ${WIDTH} ${HEIGHT + 120}`, `L 0 ${HEIGHT + 120}`, "Z");
  return points.join(" ");
};



export const Vignette: React.FC<{ strength?: number }> = ({
  strength = 0.42,
}) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      background: `radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 42%, rgba(3,8,14,${strength}) 100%)`,
    }}
  />
);

export const Moon: React.FC<{
  x: number;
  y: number;
  r: number;
  dim?: number;
  glow?: number;
  craters?: boolean;
}> = ({ x, y, r, dim = 0, glow = 1, craters = true }) => {
  const id = `moon-${uid(useId())}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={PALETTE.moon} stopOpacity={0.5 * glow} />
          <stop offset="42%" stopColor={PALETTE.goldLight} stopOpacity={0.2 * glow} />
          <stop offset="100%" stopColor={PALETTE.goldLight} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle r={r * 2.6} fill={`url(#${id})`} />
      <circle r={r} fill={PALETTE.moon} />
      {craters && (
        <g fill={PALETTE.moonShade} opacity={0.55}>
          <circle cx={-r * 0.32} cy={-r * 0.22} r={r * 0.17} />
          <circle cx={r * 0.28} cy={r * 0.12} r={r * 0.12} />
          <circle cx={r * 0.02} cy={r * 0.46} r={r * 0.08} />
          <circle cx={-r * 0.12} cy={-r * 0.5} r={r * 0.06} />
        </g>
      )}
      <circle r={r} fill={PALETTE.night} opacity={dim * 0.72} />
    </g>
  );
};

export const Sparkle: React.FC<{ size?: number }> = ({ size = 8 }) => {
  const s = size;
  return (
    <path
      d={`M0 ${-s} L ${s * 0.18} ${-s * 0.18} L ${s} 0 L ${s * 0.18} ${s * 0.18} L 0 ${s} L ${-s * 0.18} ${s * 0.18} L ${-s} 0 L ${-s * 0.18} ${-s * 0.18} Z`}
    />
  );
};

export const Stars: React.FC<{
  frame: number;
  count?: number;
  color?: string;
  density?: number;
  maxY?: number;
}> = ({ frame, count = 42, color = PALETTE.cream, maxY = 620 }) => {
  const stars = Array.from({ length: count }, (_, i) => {
    const x = ((i * 7919 + 233) % WIDTH) + ((i * 31) % 60);
    const y = (i * 104729 + 97) % maxY;
    const size = 2.4 + ((i * 37) % 10) / 3;
    return { x, y, size, phase: (i * 1.7) % 6.28 };
  });
  return (
    <g fill={color}>
      {stars.map((star, i) => {
        const blink =
          0.25 + 0.75 * Math.abs(Math.sin(frame / (11 + (i % 6)) + star.phase));
        return (
          <g
            key={i}
            transform={`translate(${star.x} ${star.y})`}
            opacity={blink}
          >
            <Sparkle size={star.size} />
          </g>
        );
      })}
    </g>
  );
};

export const Cloud: React.FC<{
  x: number;
  y: number;
  scale?: number;
  color?: string;
  opacity?: number;
}> = ({ x, y, scale = 1, color = PALETTE.inkSoft, opacity = 0.9 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <g fill={PALETTE.ink} opacity={0.12} transform="translate(0 6)">
      <ellipse rx={150} ry={54} />
      <ellipse cx={-96} cy={18} rx={84} ry={40} />
      <ellipse cx={104} cy={14} rx={92} ry={44} />
    </g>
    <g fill={color}>
      <ellipse rx={150} ry={54} />
      <ellipse cx={-96} cy={18} rx={84} ry={40} />
      <ellipse cx={104} cy={14} rx={92} ry={44} />
      <ellipse cx={-10} cy={-40} rx={78} ry={50} />
      <ellipse cx={70} cy={-26} rx={52} ry={38} />
    </g>
  </g>
);

export const Boat: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <g transform="translate(0 16)" fill={PALETTE.ink} opacity={0.3}>
      <path d="M-140 -20 L140 -20 L96 62 L-96 62 Z" />
    </g>
    <path d="M-140 -20 L140 -20 L96 62 L-96 62 Z" fill={PALETTE.cream} />
    <path
      d="M-140 -20 L140 -20 L128 6 L-128 6 Z"
      fill={PALETTE.coral}
      opacity={0.92}
    />
    <path d="M-140 -20 L-128 6 L-104 6 L-116 -20 Z" fill={PALETTE.coralDeep} opacity={0.5} />
    <path d="M0 -20 L0 -186 L104 -20 Z" fill={PALETTE.cream} />
    <path d="M0 -186 L-78 -20 L0 -20 Z" fill={PALETTE.moonShade} />
    <path d="M0 -186 L0 -20" stroke={PALETTE.coralDeep} strokeWidth={3} opacity={0.45} />
    <path
      d="M-104 6 L-96 62 L-70 62 L-78 6 Z"
      fill={PALETTE.coralDeep}
      opacity={0.22}
    />
  </g>
);

export const Lantern: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  glow?: number;
}> = ({ x = 0, y = 0, scale = 1, glow = 1 }) => {
  const id = `lantern-${uid(useId())}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={PALETTE.goldLight} stopOpacity={0.75 * glow} />
          <stop offset="45%" stopColor={PALETTE.gold} stopOpacity={0.28 * glow} />
          <stop offset="100%" stopColor={PALETTE.gold} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle r={78} fill={`url(#${id})`} />
      <path d="M-20 0 L20 0 L16 54 L-16 54 Z" fill={PALETTE.amber} />
      <path d="M-14 4 L14 4 L11 50 L-11 50 Z" fill={PALETTE.goldLight} opacity={0.85} />
      <rect x={-24} y={-7} width={48} height={9} rx={3} fill={PALETTE.gold} />
      <rect x={-20} y={54} width={40} height={7} rx={3} fill={PALETTE.coralDeep} />
      <path d="M-4 61 L4 61 L2 74 L-2 74 Z" fill={PALETTE.gold} />
    </g>
  );
};

export const Boy: React.FC<{
  lanternGlow?: number;
  armLift?: number;
  face?: boolean;
}> = ({ lanternGlow = 1, armLift = 0, face = false }) => (
  <g>
    <rect x={-22} y={-74} width={18} height={76} rx={8} fill={PALETTE.inkSoft} />
    <rect x={4} y={-74} width={18} height={76} rx={8} fill={PALETTE.inkSoft} />
    <path
      d="M-44 -158 Q0 -174 44 -158 L38 -66 Q0 -50 -38 -66 Z"
      fill={PALETTE.gold}
    />
    <path
      d="M-34 -170 Q0 -156 34 -170 L30 -188 Q0 -174 -30 -188 Z"
      fill={PALETTE.coral}
    />
    <path d="M28 -178 Q46 -162 38 -140 L24 -148 Z" fill={PALETTE.coralDeep} />
    <circle cy={-210} r={34} fill={PALETTE.skin} />
    <path
      d="M-37 -214 Q-34 -254 0 -256 Q34 -254 37 -214 Q18 -232 0 -228 Q-18 -232 -37 -214 Z"
      fill={PALETTE.hair}
    />
    {face && (
      <g>
        <circle cx={-12} cy={-212} r={3.6} fill={PALETTE.ink} />
        <circle cx={12} cy={-212} r={3.6} fill={PALETTE.ink} />
        <path
          d="M-9 -198 Q0 -191 9 -198"
          stroke={PALETTE.ink}
          strokeWidth={2.6}
          fill="none"
          strokeLinecap="round"
          opacity={0.75}
        />
        <circle cx={-23} cy={-202} r={5} fill={PALETTE.coral} opacity={0.3} />
        <circle cx={23} cy={-202} r={5} fill={PALETTE.coral} opacity={0.3} />
      </g>
    )}
    <path
      d="M-36 -152 Q-50 -122 -46 -94"
      stroke={PALETTE.gold}
      strokeWidth={15}
      fill="none"
      strokeLinecap="round"
    />
    <circle cx={-46} cy={-92} r={6} fill={PALETTE.skin} />
    <path
      d={`M36 -152 Q64 ${-158 - armLift * 20} 78 ${-138 - armLift * 26}`}
      stroke={PALETTE.gold}
      strokeWidth={16}
      fill="none"
      strokeLinecap="round"
    />
    <circle cx={78} cy={-138 - armLift * 26} r={6} fill={PALETTE.skin} />
    <line
      x1={78}
      y1={-138 - armLift * 26}
      x2={94}
      y2={-120 - armLift * 26}
      stroke={PALETTE.inkSoft}
      strokeWidth={3}
    />
    <Lantern x={94} y={-120 - armLift * 26} glow={lanternGlow} scale={0.92} />
  </g>
);

export const Girl: React.FC<{
  wave?: number;
  dress?: string;
  hair?: string;
}> = ({ wave = 0, dress = PALETTE.rose, hair = PALETTE.hair }) => (
  <g>
    <rect x={-16} y={-52} width={14} height={54} rx={7} fill={PALETTE.inkSoft} />
    <rect x={2} y={-52} width={14} height={54} rx={7} fill={PALETTE.inkSoft} />
    <path
      d="M-34 -150 Q0 -166 34 -150 L76 -18 Q0 6 -76 -18 Z"
      fill={dress}
    />
    <path
      d="M-76 -18 Q0 6 76 -18 L72 -4 Q0 20 -72 -4 Z"
      fill={PALETTE.coralDeep}
      opacity={0.28}
    />
    <circle cy={-196} r={30} fill={PALETTE.skin} />
    <path
      d="M-32 -198 Q-42 -252 0 -254 Q42 -252 32 -198 Q36 -148 24 -126 Q12 -158 0 -158 Q-12 -158 -24 -126 Q-36 -148 -32 -198 Z"
      fill={hair}
    />
    <path
      d="M-28 -146 Q-46 -124 -44 -100"
      stroke={dress}
      strokeWidth={15}
      fill="none"
      strokeLinecap="round"
    />
    <circle cx={-44} cy={-98} r={7} fill={PALETTE.skin} />
    <g transform={`rotate(${wave} 30 -150)`}>
      <path
        d="M30 -150 Q46 -160 52 -182"
        stroke={dress}
        strokeWidth={15}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M52 -182 Q58 -194 64 -202"
        stroke={PALETTE.skin}
        strokeWidth={11}
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={64} cy={-204} r={9} fill={PALETTE.skin} />
    </g>
  </g>
);

export const KongmingLantern: React.FC<{
  scale?: number;
  glow?: number;
  color?: string;
}> = ({ scale = 1, glow = 1, color = PALETTE.amber }) => {
  const id = `kong-${uid(useId())}`;
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={PALETTE.goldLight} stopOpacity={0.55 * glow} />
          <stop offset="55%" stopColor={PALETTE.gold} stopOpacity={0.2 * glow} />
          <stop offset="100%" stopColor={PALETTE.gold} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cy={0} r={150} fill={`url(#${id})`} />
      <path
        d="M-46 -34 Q-46 -86 0 -88 Q46 -86 46 -34 L34 58 L-34 58 Z"
        fill={color}
      />
      <path
        d="M-36 -30 Q-36 -74 0 -76 Q36 -74 36 -30 L26 50 L-26 50 Z"
        fill={PALETTE.goldLight}
        opacity={0.55}
      />
      <path
        d="M-46 -34 Q-46 -86 0 -88 Q46 -86 46 -34"
        fill="none"
        stroke={PALETTE.coralDeep}
        strokeWidth={4}
        opacity={0.5}
      />
      <g stroke={PALETTE.coralDeep} strokeWidth={2.5} fill="none" opacity={0.22}>
        <path d="M-31 -18 C-10 -8 10 -8 31 -18" />
        <path d="M-28 12 C-9 20 9 20 28 12" />
      </g>
      <ellipse cy={58} rx={34} ry={9} fill={PALETTE.coralDeep} opacity={0.65} />
      <ellipse cy={58} rx={22} ry={5.5} fill={PALETTE.cream} opacity={0.95} />
      <path d="M0 65 L0 80" stroke={PALETTE.gold} strokeWidth={4} />
    </g>
  );
};

export const CrowdFigure: React.FC<{
  scale?: number;
  color?: string;
  flip?: boolean;
  hat?: boolean;
}> = ({ scale = 1, color = PALETTE.plum, flip = false, hat = false }) => (
  <g transform={`scale(${flip ? -scale : scale} ${scale})`}>
    <ellipse cx={0} cy={0} rx={34} ry={7} fill={PALETTE.ink} opacity={0.28} />
    <path d="M-8 0 L-18 -74 L-4 -76 L4 0 Z" fill={color} opacity={0.82} />
    <path d="M4 0 L22 -4 L30 -72 L16 -74 Z" fill={color} opacity={0.82} />
    <path d="M-34 -142 Q0 -160 34 -142 L40 -62 L-40 -62 Z" fill={color} />
    <path
      d="M-32 -138 Q-48 -104 -34 -74"
      stroke={color}
      strokeWidth={13}
      fill="none"
      strokeLinecap="round"
    />
    <rect x={-9} y={-160} width={18} height={20} fill={color} />
    <circle cy={-180} r={22} fill={color} />
    {hat ? (
      <g fill={PALETTE.ink} opacity={0.5}>
        <path d="M-30 -188 Q0 -196 30 -188 L30 -184 Q0 -192 -30 -184 Z" />
        <path d="M-18 -188 L-12 -208 L12 -208 L18 -188 Z" />
      </g>
    ) : (
      <path
        d="M-22 -188 Q-20 -204 0 -204 Q20 -204 22 -188 Q0 -196 -22 -188 Z"
        fill={PALETTE.ink}
        opacity={0.4}
      />
    )}
  </g>
);
