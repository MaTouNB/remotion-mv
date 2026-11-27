export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;
export const DURATION_IN_FRAMES = 735;
export const OUTPUT_FILENAME = "paper-cut-mv.mp4";

export const PALETTE = {
  night: "#081521",
  deepNight: "#0C1F2E",
  seaDeep: "#10303B",
  seaMid: "#1B4A50",
  seaLight: "#2C6B66",
  foam: "#CFE3D6",
  moon: "#F7E8C8",
  moonShade: "#E4CDA0",
  cream: "#F4E3C3",
  ink: "#0A1017",
  inkSoft: "#17222E",
  coral: "#E4685B",
  coralDeep: "#B84A42",
  rose: "#EBA09A",
  dusk: "#C97C86",
  plum: "#6E3F58",
  gold: "#F2B24A",
  goldLight: "#FFD98A",
  amber: "#F09A3E",
  teal: "#2E6B68",
  skin: "#E8B98E",
  skinShade: "#C9946C",
  hair: "#231A19",
} as const;

export const MOON = { x: 960, y: 300, r: 190 };

export const SHOTS = [
  { id: "s1", from: 0, duration: 104 },
  { id: "s2", from: 104, duration: 64 },
  { id: "s3", from: 168, duration: 51 },
  { id: "s4", from: 219, duration: 90 },
  { id: "s5", from: 309, duration: 101 },
  { id: "s6", from: 410, duration: 103 },
  { id: "s7", from: 513, duration: 90 },
  { id: "s8", from: 603, duration: 63 },
  { id: "s9", from: 666, duration: 69 },
] as const;

// Beat locations detected with librosa (143.55 BPM), converted to frames.
export const BEAT_FRAMES = [
  2, 15, 27, 40, 53, 65, 78, 91, 104, 117, 130, 142, 155, 168, 180, 194, 206,
  219, 232, 245, 257, 270, 283, 295, 309, 321, 334, 347, 359, 372, 385, 398,
  410, 424, 436, 449, 462, 474, 488, 500, 513, 526, 538, 551, 564, 577, 589,
  603, 615, 628, 641, 653, 666, 679, 692, 705, 720, 734,
];

export const beatsBetween = (from: number, duration: number): number[] =>
  BEAT_FRAMES.filter((f) => f >= from && f < from + duration).map((f) => f - from);

export const lastBeat = (frame: number, beats: number[]): number | null => {
  let found: number | null = null;
  for (const beat of beats) {
    if (beat <= frame) found = beat;
  }
  return found;
};

export const beatPulse = (
  frame: number,
  beats: number[],
  decay = 10,
): number => {
  const beat = lastBeat(frame, beats);
  if (beat === null) return 0;
  const progress = Math.max(0, 1 - (frame - beat) / decay);
  return progress * progress;
};

export const beatIndex = (frame: number, beats: number[]): number => {
  let index = -1;
  beats.forEach((beat, i) => {
    if (beat <= frame) index = i;
  });
  return index;
};

// Half-beat grid (≈6.42 frames at 143.55 BPM / 30fps)
export const halfBeatPulse = (frame: number, decay = 6): number => {
  const phase = (frame % 6.42) / 6.42;
  return Math.pow(1 - phase, decay / 6);
};

export const clamp = (value: number, min = 0, max = 1): number =>
  Math.min(max, Math.max(min, value));

export const easeInOut = (t: number): number => {
  const x = clamp(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
};

export const lerp = (from: number, to: number, t: number): number =>
  from + (to - from) * clamp(t);
