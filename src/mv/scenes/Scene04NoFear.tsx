import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Boy, Boat, Cloud, Moon, wavePath } from "../art";
import {
  MOON,
  beatsBetween,
  beatPulse,
  clamp,
  easeInOut,
  PALETTE,
} from "../theme";

const Whale: React.FC = () => (
  <g>
    <path
      d="M-250 0 C-230 -95 -100 -132 20 -110 C130 -90 200 -30 220 20 C170 82 40 112 -70 92 C-170 74 -250 52 -250 0 Z"
      fill="#1C4652"
    />
    <path
      d="M-250 0 C-230 -95 -100 -132 20 -110 C130 -90 200 -30 220 20 C170 82 40 112 -70 92 C-170 74 -250 52 -250 0 Z"
      fill="none"
      stroke={PALETTE.cream}
      strokeWidth={3}
      opacity={0.2}
    />
    <path
      d="M-205 34 C-110 86 -6 90 96 38 C56 86 -64 108 -164 74 Z"
      fill="#3C7C74"
      opacity={0.9}
    />
    <path
      d="M-160 26 C-120 48 -80 56 -40 56 M-172 6 C-132 28 -96 36 -62 36 M-178 -14 C-146 4 -114 12 -86 14"
      stroke={PALETTE.cream}
      strokeWidth={4}
      opacity={0.3}
      fill="none"
    />
    <circle cx={120} cy={-42} r={9} fill={PALETTE.ink} />
    <circle cx={123} cy={-44} r={3} fill={PALETTE.cream} />
    <path
      d="M214 4 C252 -78 316 -92 324 -54 C304 -44 278 -10 256 12 Z"
      fill="#1C4652"
    />
    <path
      d="M214 26 C252 98 310 106 316 74 C296 66 272 40 254 18 Z"
      fill="#173D48"
    />
  </g>
);

export const Scene04NoFear: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beats = beatsBetween(219, 90);

  const wallIn = spring({
    frame,
    fps,
    config: { damping: 18, mass: 1.3, stiffness: 80 },
  });

  const climb = easeInOut(clamp((frame - 4) / 70));
  const boatX = 590 + climb * 25;
  const boatY = 930 - climb * 310;
  const boatTilt = -3 - climb * 10;

  const moonDim = interpolate(frame, [42, 56], [0.86, 0.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const jump = spring({
    frame: frame - 74,
    fps,
    config: { damping: 13, mass: 1.1, stiffness: 65 },
  });
  const whaleY = 950 - jump * 400;
  const whaleRot = -24 + jump * 18;
  const splash = spring({
    frame: frame - 74,
    fps,
    config: { damping: 15, mass: 0.7 },
  });

  const lantern = 0.85 + beatPulse(frame, beats, 10) * 0.6;
  const camera = 1.02 + frame * 0.0007;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A1B26" }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="s4sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#081521" />
            <stop offset="48%" stopColor="#133A46" />
            <stop offset="100%" stopColor="#2A6264" />
          </linearGradient>
          <linearGradient id="s4wall" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#123843" />
            <stop offset="55%" stopColor="#1D5560" />
            <stop offset="100%" stopColor="#37847B" />
          </linearGradient>
          <radialGradient id="s4foam">
            <stop offset="0%" stopColor={PALETTE.cream} stopOpacity={0.55} />
            <stop offset="100%" stopColor={PALETTE.cream} stopOpacity={0} />
          </radialGradient>
        </defs>

        <rect width={1920} height={1080} fill="url(#s4sky)" />

        <g transform={`scale(${camera})`} style={{ transformOrigin: "52% 60%" }}>
          <Moon x={MOON.x} y={MOON.y} r={MOON.r} dim={moonDim} glow={1.15} />
          <Cloud x={1240} y={230} scale={1.05} color="#122633" opacity={0.85 - moonDim * 0.3} />
          <Cloud x={1720} y={150} scale={0.6} color="#152B37" opacity={0.55} />

          {/* distant sea */}
          <path d={wavePath(700, 22, 0.6)} fill="#123842" />
          <path d={wavePath(750, 30, 2.1)} fill="#174750" />

          {/* giant wave wall */}
          <g transform={`translate(0 ${(1 - wallIn) * 460})`}>
            <path
              d="M-40 1080 L-40 620 C-10 500 110 430 250 424 C410 416 530 480 590 610 C630 700 650 830 670 960 L690 1080 Z"
              fill="url(#s4wall)"
            />
            <path
              d="M-40 620 C-10 500 110 430 250 424 C410 416 530 480 590 610"
              fill="none"
              stroke={PALETTE.cream}
              strokeWidth={18}
              opacity={0.22}
              strokeLinecap="round"
            />
            <path
              d="M-40 620 C-10 500 110 430 250 424 C410 416 530 480 590 610"
              fill="none"
              stroke={PALETTE.cream}
              strokeWidth={6}
              opacity={0.55}
              strokeLinecap="round"
            />
            <path
              d="M-40 700 C0 590 120 520 250 512 C390 504 490 560 540 670"
              fill="none"
              stroke={PALETTE.foam}
              strokeWidth={4}
              opacity={0.18}
            />
            <path
              d="M40 590 C120 486 250 430 390 438 C488 444 552 492 578 556 C524 500 440 472 348 476 C246 481 152 520 92 588 Z"
              fill="#3C8A80"
              opacity={0.85}
            />
            <path
              d="M40 590 C120 486 250 430 390 438 C488 444 552 492 578 556"
              fill="none"
              stroke={PALETTE.cream}
              strokeWidth={7}
              opacity={0.45}
              strokeLinecap="round"
            />
            <g stroke={PALETTE.cream} strokeWidth={5} opacity={0.35} strokeLinecap="round" fill="none">
              <path d="M120 414 Q170 372 228 360" />
              <path d="M250 396 Q300 352 362 344" />
              <path d="M380 400 Q428 366 480 366" />
            </g>
            <ellipse cx={330} cy={440} rx={150} ry={54} fill="url(#s4foam)" />
            {Array.from({ length: 12 }).map((_, i) => (
              <circle
                key={i}
                cx={180 + i * 26}
                cy={430 + Math.sin(i * 1.4) * 18}
                r={5 + (i % 3) * 4}
                fill={PALETTE.cream}
                opacity={0.55}
              />
            ))}
            <path
              d="M520 1080 C520 900 610 780 760 740 C880 708 980 760 1020 860 L1040 1080 Z"
              fill="#174A53"
              opacity={0.85}
            />
          </g>

          {/* boat climbing the face */}
          <g
            transform={`translate(${boatX} ${boatY + Math.sin(frame / 9) * 4}) rotate(${boatTilt})`}
          >
            <Boat scale={0.82} />
            <g transform="translate(94 -24) scale(0.56)">
              <Boy lanternGlow={lantern} armLift={0.2} face />
            </g>
          </g>

          {/* whale breach */}
          <g
            transform={`translate(1400 ${whaleY}) rotate(${whaleRot})`}
            opacity={clamp((frame - 71) / 5)}
          >
            <g transform="scale(0.95)">
              <Whale />
            </g>
          </g>

          {/* breach splash */}
          <g opacity={clamp((frame - 74) / 5)}>
            <ellipse
              cx={1400}
              cy={958}
              rx={120 + splash * 240}
              ry={24 + splash * 46}
              fill="none"
              stroke={PALETTE.foam}
              strokeWidth={7}
            />
            <ellipse
              cx={1400}
              cy={958}
              rx={56 + splash * 120}
              ry={12 + splash * 20}
              fill="none"
              stroke={PALETTE.cream}
              strokeWidth={4}
              opacity={0.75}
            />
            <g fill={PALETTE.cream} opacity={0.7}>
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = Math.PI + (i / 15) * Math.PI;
                const dist = 40 + splash * (140 + (i % 5) * 50);
                return (
                  <circle
                    key={i}
                    cx={1400 + Math.cos(angle) * dist}
                    cy={958 + Math.sin(angle) * dist * 0.62}
                    r={5 + (i % 3) * 5}
                  />
                );
              })}
            </g>
          </g>

          {/* foreground swell */}
          <path d={wavePath(985, 40, 4.4)} fill="#0E2C37" opacity={0.95} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
