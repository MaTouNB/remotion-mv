import { Audio } from "@remotion/media";
import { Star } from "@remotion/shapes";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  title: string;
  subtitle: string;
};

const WIDTH = 1920;
const HEIGHT = 1080;
const BEAT_FRAMES = 15; // 120 BPM at 30 FPS

const PAPER = {
  cream: "#F6E7C9",
  sand: "#E9CFA3",
  coral: "#E4685B",
  rust: "#C4503F",
  mustard: "#F0B24A",
  teal: "#2E6B68",
  deepTeal: "#173F3F",
  navy: "#0E1F33",
  ink: "#201A17",
};

const scallopPath = (baseY: number, size: number, height: number) => {
  const points: string[] = [`M0 ${baseY}`];
  for (let x = 0; x < WIDTH; x += size) {
    points.push(
      `Q ${x + size / 2} ${baseY - height} ${x + size} ${baseY}`,
    );
  }
  points.push(`L ${WIDTH} ${HEIGHT}`, `L 0 ${HEIGHT}`, "Z");
  return points.join(" ");
};

const hillPath = (baseY: number, amplitude: number, phase: number) => {
  const points: string[] = [`M0 ${baseY}`];
  const step = 120;
  for (let x = 0; x <= WIDTH + step; x += step) {
    const y =
      baseY -
      amplitude * Math.sin((x / WIDTH) * Math.PI * 3 + phase) -
      amplitude * 0.35 * Math.sin((x / WIDTH) * Math.PI * 7 + phase * 2);
    points.push(`L ${x} ${y.toFixed(1)}`);
  }
  points.push(`L ${WIDTH} ${HEIGHT}`, `L 0 ${HEIGHT}`, "Z");
  return points.join(" ");
};

const MusicNote: React.FC<{ color: string; scale?: number }> = ({
  color,
  scale = 1,
}) => {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx={0} cy={0} rx={20} ry={14} fill={color} transform="rotate(-22)" />
      <rect x={16} y={-96} width={7} height={96} rx={3} fill={color} />
      <path
        d="M23 -96 C 62 -88 70 -58 56 -30 C 60 -58 44 -70 23 -74 Z"
        fill={color}
      />
    </g>
  );
};

const PaperCloud: React.FC<{ color: string }> = ({ color }) => {
  return (
    <g fill={color}>
      <ellipse cx={0} cy={0} rx={92} ry={46} />
      <ellipse cx={-70} cy={14} rx={58} ry={32} />
      <ellipse cx={74} cy={12} rx={64} ry={34} />
      <ellipse cx={18} cy={-34} rx={54} ry={40} />
    </g>
  );
};

export const PaperCutTest: React.FC<Props> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const beat = Math.pow(1 - (frame % BEAT_FRAMES) / BEAT_FRAMES, 3);

  const sunIn = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.9 },
  });
  const layerIn = (delay: number) =>
    spring({
      frame: frame - delay,
      fps,
      config: { damping: 18, mass: 0.8 },
    });

  const titleIn = spring({
    frame: frame - 14,
    fps,
    config: { damping: 200, mass: 1.1 },
  });

  const drift = interpolate(frame, [0, durationInFrames], [0, -90], {
    extrapolateRight: "clamp",
  });

  const sunScale = 0.7 + sunIn * 0.3 + beat * 0.035;

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER.navy }}>
      <Audio src={staticFile("test-tone.wav")} volume={0.85} />

      {/* Sky */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${PAPER.navy} 0%, ${PAPER.deepTeal} 46%, ${PAPER.teal} 74%, ${PAPER.sand} 100%)`,
        }}
      />

      {/* Sun */}
      <div
        style={{
          position: "absolute",
          left: 1290,
          top: 250,
          width: 380,
          height: 380,
          transform: `translate(-50%, -50%) scale(${sunScale})`,
        }}
      >
        <svg width={380} height={380} viewBox="-190 -190 380 380">
          <defs>
            <radialGradient id="sunGlow">
              <stop offset="0%" stopColor={PAPER.mustard} stopOpacity={0.5} />
              <stop offset="55%" stopColor={PAPER.mustard} stopOpacity={0.16} />
              <stop offset="100%" stopColor={PAPER.mustard} stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle r={190} fill="url(#sunGlow)" />
          <g
            style={{
              filter: "drop-shadow(0 24px 30px rgba(8, 20, 28, 0.45))",
            }}
          >
            <circle
              r={150}
              fill="none"
              stroke={PAPER.cream}
              strokeWidth={2}
              strokeDasharray="8 12"
              opacity={0.5}
              transform={`rotate(${frame * 0.8})`}
            />
            <circle
              r={126}
              fill="none"
              stroke={PAPER.cream}
              strokeWidth={3}
              strokeDasharray="2 16"
              opacity={0.55}
              transform={`rotate(${frame * -1.2})`}
            />
            <circle r={104} fill={PAPER.mustard} />
            <circle r={104} fill={PAPER.coral} opacity={beat * 0.35} />
            <circle r={72} fill={PAPER.cream} opacity={0.22} />
          </g>
        </svg>
      </div>

      {/* Paper stars */}
      {[
        { x: 250, y: 110, size: 30, offset: 0 },
        { x: 1750, y: 160, size: 40, offset: 9 },
        { x: 720, y: 80, size: 24, offset: 18 },
      ].map((star) => {
        const twinkle =
          0.45 + 0.55 * Math.abs(Math.sin((frame + star.offset) / 18));
        return (
          <div
            key={star.x}
            style={{
              position: "absolute",
              left: star.x,
              top: star.y,
              opacity: twinkle,
              transform: `translate(-50%, -50%) rotate(${frame * 0.4 + star.offset}deg)`,
            }}
          >
            <Star
              points={5}
              innerRadius={star.size * 0.45}
              outerRadius={star.size}
              fill={PAPER.cream}
            />
          </div>
        );
      })}

      {/* Clouds */}
      <svg
        width={WIDTH}
        height={HEIGHT}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <g
          transform={`translate(${1000 + drift * 0.6} 320)`}
          opacity={0.35}
          style={{ filter: "drop-shadow(0 14px 16px rgba(6, 16, 24, 0.35))" }}
        >
          <PaperCloud color={PAPER.cream} />
        </g>
        <g
          transform={`translate(${560 - drift * 0.4} 175)`}
          opacity={0.22}
          style={{ filter: "drop-shadow(0 14px 16px rgba(6, 16, 24, 0.35))" }}
        >
          <PaperCloud color={PAPER.cream} />
        </g>
      </svg>

      {/* Floating music notes */}
      <svg
        width={WIDTH}
        height={HEIGHT}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <g
          transform={`translate(${860 + drift * 0.5} ${690 + Math.sin(frame / 22) * 18})`}
        >
          <g transform="translate(5 14)" opacity={0.4}>
            <MusicNote color="#08131C" scale={1.15} />
          </g>
          <MusicNote color={PAPER.cream} scale={1.15} />
        </g>
        <g
          transform={`translate(${1130 - drift * 0.35} ${500 + Math.sin(frame / 17 + 2) * 22})`}
        >
          <g transform="translate(5 14)" opacity={0.4}>
            <MusicNote color="#08131C" scale={0.85} />
          </g>
          <MusicNote color={PAPER.mustard} scale={0.85} />
        </g>
        <g
          transform={`translate(${1640 + drift * 0.3} ${600 + Math.sin(frame / 19 + 4) * 16})`}
        >
          <g transform="translate(5 14)" opacity={0.4}>
            <MusicNote color="#08131C" scale={1} />
          </g>
          <MusicNote color={PAPER.coral} scale={1} />
        </g>
      </svg>

      {/* Paper-cut landscape, back to front */}
      <svg
        width={WIDTH}
        height={HEIGHT}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <filter id="paperGrain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves={4}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <linearGradient id="farGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PAPER.teal} />
            <stop offset="100%" stopColor={PAPER.deepTeal} />
          </linearGradient>
        </defs>

        {/* Far mountains */}
        <g
          transform={`translate(${drift * 0.15} ${(1 - layerIn(0)) * 220})`}
          style={{
            filter: "drop-shadow(0 -8px 18px rgba(8, 20, 28, 0.45))",
          }}
        >
          <path d={hillPath(700, 90, 0.4)} fill="url(#farGlow)" opacity={0.95} />
          <path
            d={hillPath(700, 90, 0.4)}
            fill="none"
            stroke={PAPER.cream}
            strokeWidth={3}
            opacity={0.18}
          />
        </g>

        {/* Mid hills */}
        <g
          transform={`translate(${drift * 0.3} ${(1 - layerIn(6)) * 260})`}
          style={{
            filter: "drop-shadow(0 -10px 22px rgba(8, 20, 28, 0.5))",
          }}
        >
          <path d={hillPath(800, 70, 2.1)} fill={PAPER.teal} />
          <path
            d={hillPath(800, 70, 2.1)}
            fill="none"
            stroke={PAPER.cream}
            strokeWidth={4}
            opacity={0.14}
          />
        </g>

        {/* Scalloped paper strip */}
        <g
          transform={`translate(${drift * 0.45} ${(1 - layerIn(12)) * 300})`}
          style={{
            filter: "drop-shadow(0 -14px 26px rgba(8, 20, 28, 0.55))",
          }}
        >
          <path d={scallopPath(900, 120, 46)} fill={PAPER.coral} />
          <path
            d={scallopPath(900, 120, 46)}
            fill="none"
            stroke={PAPER.cream}
            strokeWidth={4}
            opacity={0.2}
          />
        </g>

        {/* Mustard layer */}
        <g
          transform={`translate(${drift * 0.62} ${(1 - layerIn(18)) * 340})`}
          style={{
            filter: "drop-shadow(0 -14px 26px rgba(8, 20, 28, 0.5))",
          }}
        >
          <path d={scallopPath(975, 170, 40)} fill={PAPER.mustard} />
        </g>

        {/* Deep foreground */}
        <g
          transform={`translate(${drift * 0.85} ${(1 - layerIn(24)) * 380})`}
          style={{
            filter: "drop-shadow(0 -18px 30px rgba(6, 14, 22, 0.6))",
          }}
        >
          <path d={scallopPath(1045, 240, 34)} fill={PAPER.ink} />
        </g>

        {/* Paper grain overlay */}
        <rect
          width={WIDTH}
          height={HEIGHT}
          filter="url(#paperGrain)"
          opacity={0.13}
          style={{ mixBlendMode: "overlay" }}
        />
      </svg>

      {/* Beat pulse rings */}
      <svg
        width={WIDTH}
        height={HEIGHT}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        style={{ position: "absolute", inset: 0, opacity: 0.35 }}
      >
        <circle
          cx={1290}
          cy={250}
          r={140 + (1 - beat) * 120}
          fill="none"
          stroke={PAPER.cream}
          strokeWidth={3}
          opacity={beat * 0.6}
        />
      </svg>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 250,
          transform: `translateY(${(1 - titleIn) * 70}px)`,
          opacity: titleIn,
          filter: "drop-shadow(0 18px 22px rgba(6, 14, 22, 0.55))",
        }}
      >
        <div
          style={{
            fontFamily: '"Avenir Next", "Futura", "Helvetica Neue", sans-serif',
            fontWeight: 800,
            fontSize: 168,
            lineHeight: 0.9,
            letterSpacing: -4,
            color: PAPER.cream,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: '"Avenir Next", "Futura", "Helvetica Neue", sans-serif',
            fontWeight: 700,
            fontSize: 92,
            letterSpacing: 26,
            color: PAPER.mustard,
            WebkitTextStroke: `2px ${PAPER.rust}`,
            opacity: 0.95,
          }}
        >
          {subtitle}
        </div>
        <div
          style={{
            marginTop: 38,
            width: 360 * titleIn,
            height: 12,
            borderRadius: 6,
            backgroundColor: PAPER.cream,
            opacity: 0.7,
          }}
        />
      </div>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, rgba(4,10,16,0.45) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
