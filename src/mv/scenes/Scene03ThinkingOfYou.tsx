import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Boy, Girl, Sparkle, wavePath } from "../art";
import {
  beatsBetween,
  beatIndex,
  beatPulse,
  clamp,
  PALETTE,
} from "../theme";

const SPARKS = [
  { x: -120, y: -80, size: 7, phase: 0 },
  { x: 90, y: -140, size: 5, phase: 1.6 },
  { x: 150, y: 60, size: 8, phase: 3.1 },
  { x: -40, y: 150, size: 5, phase: 4.4 },
  { x: -160, y: 40, size: 6, phase: 2.2 },
];

export const Scene03ThinkingOfYou: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beats = beatsBetween(168, 51);

  const warmth = clamp(frame / 41);
  const index = Math.max(0, beatIndex(frame, beats));
  const pulse = beatPulse(frame, beats, 9);
  const grow = 0.58 + 0.155 * Math.min(index + 1, 4) + pulse * 0.04;
  const bubble = 250 * grow;

  const bubbleIn = spring({
    frame: frame - 4,
    fps,
    config: { damping: 15, mass: 0.9 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.night }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="s3sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A1723" />
            <stop offset="62%" stopColor="#173B44" />
            <stop offset="100%" stopColor="#3A5E55" />
          </linearGradient>
          <radialGradient id="s3warm">
            <stop offset="0%" stopColor={PALETTE.goldLight} stopOpacity={0.5} />
            <stop offset="100%" stopColor={PALETTE.goldLight} stopOpacity={0} />
          </radialGradient>
          <radialGradient id="s3bubble">
            <stop offset="0%" stopColor={PALETTE.cream} />
            <stop offset="70%" stopColor="#F0C9AE" />
            <stop offset="100%" stopColor={PALETTE.rose} />
          </radialGradient>
          <clipPath id="s3clip">
            <circle cx={0} cy={0} r={bubble} />
          </clipPath>
        </defs>

        <rect width={1920} height={1080} fill="url(#s3sky)" />

        <ellipse
          cx={1370}
          cy={420}
          rx={520}
          ry={420}
          fill="url(#s3warm)"
          opacity={0.35 + warmth * 0.45}
        />

        <g opacity={0.9}>
          <path
            d={wavePath(880, 26, 1.2)}
            fill="#12363E"
            opacity={0.9}
          />
          <path d={wavePath(960, 34, 2.6)} fill="#194650" opacity={0.9} />
          <path d={wavePath(1040, 40, 3.9)} fill="#21565A" opacity={0.9} />
        </g>

        <g transform="translate(610 1150) scale(2.75)">
          <Boy lanternGlow={0.9 + pulse * 0.5} armLift={0.35} face />
        </g>

        <ellipse
          cx={880}
          cy={720}
          rx={260}
          ry={330}
          fill="url(#s3warm)"
          opacity={0.28 + warmth * 0.3}
        />

        {/* thought trail */}
        <g opacity={clamp((frame - 6) / 8)}>
          <circle cx={900} cy={600} r={26} fill={PALETTE.cream} opacity={0.85} />
          <circle cx={980} cy={520} r={38} fill={PALETTE.cream} opacity={0.9} />
          <circle cx={1090} cy={445} r={52} fill={PALETTE.cream} opacity={0.95} />
        </g>

        <g
          transform={`translate(1370 340) scale(${bubbleIn})`}
          opacity={bubbleIn}
        >
          <circle
            r={bubble}
            fill="url(#s3bubble)"
            stroke={PALETTE.cream}
            strokeWidth={4}
            opacity={0.97}
          />
          <g clipPath="url(#s3clip)">
            <rect
              x={-bubble}
              y={-bubble}
              width={bubble * 2}
              height={bubble * 2}
              fill="url(#s3bubble)"
            />
            <path
              d={`M ${-bubble} ${bubble * 0.62} Q ${-bubble * 0.5} ${bubble * 0.54} 0 ${bubble * 0.62} T ${bubble} ${bubble * 0.62} L ${bubble} ${bubble * 1.2} L ${-bubble} ${bubble * 1.2} Z`}
              fill={PALETTE.goldLight}
              opacity={0.42}
            />
            <path
              d={`M ${-bubble} ${bubble * 0.62} Q ${-bubble * 0.5} ${bubble * 0.54} 0 ${bubble * 0.62} T ${bubble} ${bubble * 0.62}`}
              fill="none"
              stroke={PALETTE.cream}
              strokeWidth={3}
              opacity={0.6}
            />
            <g transform={`translate(0 ${bubble * 0.62}) scale(${bubble / 290})`}>
              <Girl wave={0} dress={PALETTE.coral} />
            </g>
            {SPARKS.map((spark, i) => (
              <g
                key={i}
                transform={`translate(${spark.x} ${spark.y})`}
                opacity={0.35 + 0.65 * Math.abs(Math.sin(frame / 10 + spark.phase))}
                fill={PALETTE.cream}
              >
                <Sparkle size={spark.size} />
              </g>
            ))}
          </g>
          <circle
            r={bubble}
            fill="none"
            stroke={PALETTE.cream}
            strokeWidth={6}
            opacity={0.55}
          />
        </g>

        <rect
          width={1920}
          height={1080}
          fill={PALETTE.amber}
          opacity={warmth * 0.12}
        />
      </svg>
    </AbsoluteFill>
  );
};
