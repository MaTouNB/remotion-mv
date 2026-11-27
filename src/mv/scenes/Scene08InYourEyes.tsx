import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Boat, Boy, Cloud, Girl, Moon, Stars, wavePath } from "../art";
import { clamp, easeInOut, PALETTE } from "../theme";

const LASHES = [-0.95, -0.72, -0.5, -0.28, 0.28, 0.5, 0.72, 0.95];

const Reflection: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="s8refSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#33253C" />
        <stop offset="38%" stopColor="#7A4A52" />
        <stop offset="66%" stopColor="#C97C72" />
        <stop offset="100%" stopColor="#E9A98C" />
      </linearGradient>
      <linearGradient id="s8refSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2A5A5E" />
        <stop offset="100%" stopColor="#173C46" />
      </linearGradient>
      <radialGradient id="s8refSun">
        <stop offset="0%" stopColor={PALETTE.cream} stopOpacity={0.9} />
        <stop offset="100%" stopColor={PALETTE.cream} stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#s8refSky)" />
    <Stars frame={0} count={26} maxY={420} color="#F7E1C0" />
    <circle cx={1340} cy={400} r={300} fill="url(#s8refSun)" />
    <circle cx={1340} cy={400} r={120} fill={PALETTE.cream} opacity={0.92} />
    <Cloud x={480} y={250} scale={0.9} color="#8C5560" opacity={0.35} />
    <path d={wavePath(760, 18, 1.1)} fill="url(#s8refSea)" />
    <path d={wavePath(830, 22, 2.9)} fill="#1E4850" />
    <path d={wavePath(910, 26, 4.4)} fill="#183D47" />
    <g transform="translate(940 880) scale(1.32)">
      <g transform={`translate(0 ${Math.sin(0.5) * 3})`}>
        <Boat />
        <g transform="translate(96 -6) scale(0.52)">
          <Boy lanternGlow={1} face />
        </g>
        <g transform="translate(-34 -8) scale(0.5)">
          <Girl wave={0} dress={PALETTE.coral} />
        </g>
      </g>
    </g>
    <rect
      width={1920}
      height={1080}
      fill={PALETTE.gold}
      opacity={0.06}
    />
  </g>
);

export const Scene08InYourEyes: React.FC = () => {
  const frame = useCurrentFrame();

  const eyeIn = clamp((frame - 4) / 14);
  const t = clamp((frame - 22) / 34);
  const zoom = 1 + 3.2 * easeInOut(t);
  const reveal = 232 * (zoom - 1) * 1.6;
  const flash = Math.sin(clamp((zoom - 1.2) / 1.6) * Math.PI) * 0.12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#071019" }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="s8sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071019" />
            <stop offset="58%" stopColor="#102834" />
            <stop offset="100%" stopColor="#1C4148" />
          </linearGradient>
          <radialGradient id="s8iris">
            <stop offset="0%" stopColor={PALETTE.moon} />
            <stop offset="58%" stopColor={PALETTE.moonShade} />
            <stop offset="100%" stopColor={PALETTE.gold} />
          </radialGradient>
          <clipPath id="s8eye">
            <path d="M300 500 Q620 210 960 200 Q1300 210 1620 500 Q1300 790 960 800 Q620 790 300 500 Z" />
          </clipPath>
          <clipPath id="s8reveal">
            <circle cx={960} cy={500} r={Math.max(0, reveal)} />
          </clipPath>
        </defs>

        <rect width={1920} height={1080} fill="url(#s8sky)" />
        <Stars frame={frame} count={36} maxY={700} />
        <Moon x={960} y={500} r={190} dim={0.05} glow={1.2} />

        <g
          opacity={eyeIn}
          transform={`translate(960 500) scale(${zoom}) translate(-960 -500)`}
        >
          <Moon x={960} y={500} r={190} dim={0.05} glow={1.2} />

          <path
            d="M300 500 Q620 210 960 200 Q1300 210 1620 500 Q1300 790 960 800 Q620 790 300 500 Z"
            fill={PALETTE.cream}
            opacity={0.97}
          />
          <g clipPath="url(#s8eye)">
            <circle cx={960} cy={500} r={232} fill="url(#s8iris)" />
            <circle
              cx={960}
              cy={500}
              r={232}
              fill="none"
              stroke={PALETTE.inkSoft}
              strokeWidth={6}
              opacity={0.28}
            />
            <path
              d="M780 430 Q880 350 1010 372"
              fill="none"
              stroke={PALETTE.cream}
              strokeWidth={26}
              strokeLinecap="round"
              opacity={0.35}
            />
            <path
              d="M300 500 Q620 210 960 200 Q1300 210 1620 500"
              fill="none"
              stroke={PALETTE.inkSoft}
              strokeWidth={10}
              opacity={0.5}
            />
            <path
              d="M300 500 Q620 790 960 800 Q1300 790 1620 500"
              fill="none"
              stroke={PALETTE.inkSoft}
              strokeWidth={8}
              opacity={0.35}
            />
            <g stroke={PALETTE.inkSoft} strokeWidth={7} strokeLinecap="round" opacity={0.65}>
              {LASHES.map((t2, i) => {
                const x = 960 + t2 * 620;
                const y = 500 - Math.sqrt(Math.max(0, 1 - t2 * t2)) * 290;
                const nx = t2 * 46;
                const ny = -Math.sqrt(Math.max(0, 1 - t2 * t2)) * 46;
                return <line key={i} x1={x} y1={y} x2={x + nx} y2={y + ny} />;
              })}
            </g>
          </g>
          <path
            d="M560 300 Q760 150 960 148 Q1160 150 1360 300"
            fill="none"
            stroke={PALETTE.inkSoft}
            strokeWidth={8}
            opacity={0.25}
          />
        </g>

        <g clipPath="url(#s8reveal)" transform={`scale(${1.04 - 0.04 * t})`} style={{ transformOrigin: "50% 50%" }}>
          <Reflection />
        </g>
        <rect width={1920} height={1080} fill={PALETTE.cream} opacity={flash} />
        <rect width={1920} height={1080} fill="#050B12" opacity={0.06} />
      </svg>
    </AbsoluteFill>
  );
};
