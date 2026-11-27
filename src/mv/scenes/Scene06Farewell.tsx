import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Boat, Boy, Girl, Moon, Stars, wavePath } from "../art";
import {
  MOON,
  beatsBetween,
  beatPulse,
  clamp,
  easeInOut,
  PALETTE,
} from "../theme";

export const Scene06Farewell: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beats = beatsBetween(410, 103);

  const split = easeInOut(clamp((frame - 52) / 20));
  const camera = 1 - split * 0.04;

  const waveArm = 18 + Math.sin(frame / 4.4) * 16 + beatPulse(frame, beats, 5) * 18;
  const drift = interpolate(frame, [0, 103], [0, 60]);
  const lantern = 0.7 + beatPulse(frame, beats, 9) * 0.8;

  const panelIn = spring({
    frame,
    fps,
    config: { damping: 20, mass: 1 },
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
          <linearGradient id="s6sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B1826" />
            <stop offset="55%" stopColor="#1B3444" />
            <stop offset="100%" stopColor="#2E5560" />
          </linearGradient>
          <linearGradient id="s6deck" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6B4450" />
            <stop offset="100%" stopColor="#33202C" />
          </linearGradient>
          <linearGradient id="s6water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E4A52" />
            <stop offset="100%" stopColor="#123039" />
          </linearGradient>
          <linearGradient id="s6shadowRight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#03070C" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#03070C" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="s6shadowLeft" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#03070C" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#03070C" stopOpacity={0} />
          </linearGradient>
        </defs>

        <rect width={1920} height={1080} fill="url(#s6sky)" />
        <Stars frame={frame} count={34} maxY={420} />
        <Moon x={MOON.x} y={MOON.y} r={MOON.r} dim={0.12} glow={0.95} />
        <path d={wavePath(700, 16, 1.4)} fill="#173E49" opacity={0.8} />
        <path d={wavePath(760, 20, 3.1)} fill="#12323E" opacity={0.9} />

        <g transform={`scale(${camera})`} style={{ transformOrigin: "50% 60%" }}>
          {/* dock panel */}
          <g
            transform={`translate(${-split * 470} ${(1 - panelIn) * 120}) rotate(${-split * 1.4} 490 1080)`}
            style={{ filter: "none" }}
          >
            <path d="M0 1080 L0 700 L980 700 L980 1080 Z" fill="url(#s6deck)" />
            <g stroke="#4B2E3C" strokeWidth={4} opacity={0.65}>
              {Array.from({ length: 10 }).map((_, i) => (
                <line key={i} x1={0} y1={730 + i * 36} x2={980} y2={730 + i * 36} />
              ))}
            </g>
            <g stroke="#2A1722" strokeWidth={9} opacity={0.9}>
              <line x1={0} y1={690} x2={980} y2={690} />
              {Array.from({ length: 7 }).map((_, i) => (
                <line key={i} x1={i * 150 + 30} y1={690} x2={i * 150 + 30} y2={720} />
              ))}
            </g>
            <g transform="translate(820 800) scale(1.15)">
              <Girl wave={waveArm} dress={PALETTE.coral} />
            </g>
            <rect x={930} y={690} width={50} height={390} rx={10} fill="#2A1722" />
            <rect x={980} y={690} width={70} height={390} fill="url(#s6shadowRight)" />
            <rect x={470} y={690} width={36} height={390} rx={8} fill="#2A1722" opacity={0.85} />
          </g>

          {/* sea + boat panel */}
          <g transform={`translate(${split * 470} ${(1 - panelIn) * 120}) rotate(${split * 1.4} 1450 1080)`}>
            <path
              d="M980 1080 L980 806 C1090 786 1180 816 1290 806 C1400 796 1490 820 1600 808 C1710 796 1820 816 1920 804 L1920 1080 Z"
              fill="url(#s6water)"
            />
            <path d={wavePath(820, 14, 0.8)} fill="#24565C" opacity={0.9} />
            <path d={wavePath(890, 18, 2.4)} fill="#1B454D" opacity={0.95} />
            <g transform={`translate(${1230 + drift} 880) scale(1.05)`}>
              <g transform={`translate(0 ${Math.sin(frame / 10) * 5})`}>
                <Boat scale={0.88} />
                <g transform="translate(100 -28) scale(0.6)">
                  <Boy lanternGlow={lantern} armLift={0.5} />
                </g>
              </g>
            </g>
            <rect x={980} y={780} width={46} height={300} rx={8} fill="#1A2E36" opacity={0.9} />
            <rect x={910} y={770} width={70} height={310} fill="url(#s6shadowLeft)" />
          </g>
        </g>

        {/* the widening gap highlight */}
        <g opacity={split * 0.9}>
          <rect
            x={960 - 4}
            y={0}
            width={8}
            height={1080}
            fill={PALETTE.cream}
            opacity={0.08}
          />
          <g fill={PALETTE.moon} opacity={0.14 + split * 0.1}>
            <rect x={880} y={930} width={160} height={5} rx={2.5} />
            <rect x={916} y={954} width={88} height={4} rx={2} />
            <rect x={942} y={976} width={36} height={3} rx={1.5} />
          </g>
        </g>

        <rect
          width={1920}
          height={1080}
          fill="#050B12"
          opacity={0.1 + split * 0.1}
        />
      </svg>
    </AbsoluteFill>
  );
};
