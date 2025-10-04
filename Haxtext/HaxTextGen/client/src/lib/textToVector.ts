export interface HbsVertex {
  x: number;
  y: number;
}

export interface HbsSegment {
  v0: number;
  v1: number;
  vis: boolean;
  color: string;
  curve?: number;
}

export interface HbsMap {
  name: string;
  width: number;
  height: number;
  vertexes: HbsVertex[];
  segments: HbsSegment[];
  goals: any[];
  discs: any[];
  planes: any[];
}

export type FontType = "geometric" | "monospace" | "clean" | "bold" | "rounded" | "condensed" | "wide" | "elegant";

interface CharacterSegment {
  v0: { x: number; y: number };
  v1: { x: number; y: number };
  curve?: number;
  color: string;
  vis: boolean;
}

const characterPatterns: Record<string, CharacterSegment[]> = {
  A: [
    { v0: { x: 0, y: 0 }, v1: { x: 15, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 15, y: -50 }, v1: { x: 30, y: 0 }, color: "FFFFFF", vis: true },
    { v0: { x: 8, y: -25 }, v1: { x: 22, y: -25 }, color: "FFFFFF", vis: true },
  ],
  B: [
    { v0: { x: 0, y: 0 }, v1: { x: 0, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -50 }, v1: { x: 20, y: -50 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: -50 }, v1: { x: 20, y: -25 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: -25 }, v1: { x: 0, y: -25 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -25 }, v1: { x: 22, y: -25 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 22, y: -25 }, v1: { x: 22, y: 0 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 22, y: 0 }, v1: { x: 0, y: 0 }, curve: 10, color: "FFFFFF", vis: true },
  ],
  C: [
    { v0: { x: 30, y: -45 }, v1: { x: 25, y: -50 }, curve: 5, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -50 }, v1: { x: 5, y: -50 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 5, y: -50 }, v1: { x: 0, y: -45 }, curve: 5, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -45 }, v1: { x: 0, y: -5 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -5 }, v1: { x: 5, y: 0 }, curve: 5, color: "FFFFFF", vis: true },
    { v0: { x: 5, y: 0 }, v1: { x: 25, y: 0 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: 0 }, v1: { x: 30, y: -5 }, curve: 5, color: "FFFFFF", vis: true },
  ],
  D: [
    { v0: { x: 0, y: 0 }, v1: { x: 0, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -50 }, v1: { x: 15, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 15, y: -50 }, v1: { x: 25, y: -40 }, curve: 15, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -40 }, v1: { x: 25, y: -10 }, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -10 }, v1: { x: 15, y: 0 }, curve: 15, color: "FFFFFF", vis: true },
    { v0: { x: 15, y: 0 }, v1: { x: 0, y: 0 }, color: "FFFFFF", vis: true },
  ],
  E: [
    { v0: { x: 0, y: 0 }, v1: { x: 0, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -50 }, v1: { x: 25, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -25 }, v1: { x: 20, y: -25 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: 0 }, v1: { x: 25, y: 0 }, color: "FFFFFF", vis: true },
  ],
  F: [
    { v0: { x: 0, y: 0 }, v1: { x: 0, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -50 }, v1: { x: 25, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -25 }, v1: { x: 20, y: -25 }, color: "FFFFFF", vis: true },
  ],
  G: [
    { v0: { x: 30, y: -45 }, v1: { x: 25, y: -50 }, curve: 5, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -50 }, v1: { x: 5, y: -50 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 5, y: -50 }, v1: { x: 0, y: -45 }, curve: 5, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -45 }, v1: { x: 0, y: -5 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -5 }, v1: { x: 5, y: 0 }, curve: 5, color: "FFFFFF", vis: true },
    { v0: { x: 5, y: 0 }, v1: { x: 25, y: 0 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: 0 }, v1: { x: 30, y: -5 }, curve: 5, color: "FFFFFF", vis: true },
    { v0: { x: 30, y: -5 }, v1: { x: 30, y: -20 }, color: "FFFFFF", vis: true },
    { v0: { x: 30, y: -20 }, v1: { x: 18, y: -20 }, color: "FFFFFF", vis: true },
  ],
  H: [
    { v0: { x: 0, y: 0 }, v1: { x: 0, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: 0 }, v1: { x: 25, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -25 }, v1: { x: 25, y: -25 }, color: "FFFFFF", vis: true },
  ],
  I: [
    { v0: { x: 0, y: -50 }, v1: { x: 20, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 10, y: -50 }, v1: { x: 10, y: 0 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: 0 }, v1: { x: 20, y: 0 }, color: "FFFFFF", vis: true },
  ],
  J: [
    { v0: { x: 25, y: -50 }, v1: { x: 25, y: -5 }, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -5 }, v1: { x: 20, y: 0 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: 0 }, v1: { x: 5, y: 0 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 5, y: 0 }, v1: { x: 0, y: -5 }, curve: 8, color: "FFFFFF", vis: true },
  ],
  K: [
    { v0: { x: 0, y: 0 }, v1: { x: 0, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -25 }, v1: { x: 25, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -25 }, v1: { x: 25, y: 0 }, color: "FFFFFF", vis: true },
  ],
  L: [
    { v0: { x: 0, y: -50 }, v1: { x: 0, y: 0 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: 0 }, v1: { x: 25, y: 0 }, color: "FFFFFF", vis: true },
  ],
  M: [
    { v0: { x: 0, y: 0 }, v1: { x: 0, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -50 }, v1: { x: 15, y: -30 }, color: "FFFFFF", vis: true },
    { v0: { x: 15, y: -30 }, v1: { x: 30, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 30, y: -50 }, v1: { x: 30, y: 0 }, color: "FFFFFF", vis: true },
  ],
  N: [
    { v0: { x: 0, y: 0 }, v1: { x: 0, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -50 }, v1: { x: 25, y: 0 }, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: 0 }, v1: { x: 25, y: -50 }, color: "FFFFFF", vis: true },
  ],
  O: [
    { v0: { x: 5, y: -50 }, v1: { x: 20, y: -50 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: -50 }, v1: { x: 25, y: -45 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -45 }, v1: { x: 25, y: -5 }, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -5 }, v1: { x: 20, y: 0 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: 0 }, v1: { x: 5, y: 0 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 5, y: 0 }, v1: { x: 0, y: -5 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -5 }, v1: { x: 0, y: -45 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -45 }, v1: { x: 5, y: -50 }, curve: 8, color: "FFFFFF", vis: true },
  ],
  P: [
    { v0: { x: 0, y: 0 }, v1: { x: 0, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -50 }, v1: { x: 20, y: -50 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: -50 }, v1: { x: 25, y: -45 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -45 }, v1: { x: 25, y: -30 }, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -30 }, v1: { x: 20, y: -25 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: -25 }, v1: { x: 0, y: -25 }, curve: 10, color: "FFFFFF", vis: true },
  ],
  Q: [
    { v0: { x: 5, y: -50 }, v1: { x: 20, y: -50 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: -50 }, v1: { x: 25, y: -45 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -45 }, v1: { x: 25, y: -5 }, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -5 }, v1: { x: 20, y: 0 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: 0 }, v1: { x: 5, y: 0 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 5, y: 0 }, v1: { x: 0, y: -5 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -5 }, v1: { x: 0, y: -45 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -45 }, v1: { x: 5, y: -50 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 15, y: -15 }, v1: { x: 28, y: 5 }, color: "FFFFFF", vis: true },
  ],
  R: [
    { v0: { x: 0, y: 0 }, v1: { x: 0, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -50 }, v1: { x: 20, y: -50 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: -50 }, v1: { x: 25, y: -45 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -45 }, v1: { x: 25, y: -30 }, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -30 }, v1: { x: 20, y: -25 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: -25 }, v1: { x: 0, y: -25 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 12, y: -25 }, v1: { x: 25, y: 0 }, color: "FFFFFF", vis: true },
  ],
  S: [
    { v0: { x: 25, y: -45 }, v1: { x: 20, y: -50 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: -50 }, v1: { x: 5, y: -50 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 5, y: -50 }, v1: { x: 0, y: -45 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -45 }, v1: { x: 0, y: -35 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -35 }, v1: { x: 5, y: -30 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 5, y: -30 }, v1: { x: 20, y: -30 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: -30 }, v1: { x: 25, y: -25 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -25 }, v1: { x: 25, y: -5 }, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -5 }, v1: { x: 20, y: 0 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: 0 }, v1: { x: 5, y: 0 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 5, y: 0 }, v1: { x: 0, y: -5 }, curve: 8, color: "FFFFFF", vis: true },
  ],
  T: [
    { v0: { x: 0, y: -50 }, v1: { x: 30, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 15, y: -50 }, v1: { x: 15, y: 0 }, color: "FFFFFF", vis: true },
  ],
  U: [
    { v0: { x: 0, y: -50 }, v1: { x: 0, y: -5 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: -5 }, v1: { x: 5, y: 0 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 5, y: 0 }, v1: { x: 20, y: 0 }, curve: 10, color: "FFFFFF", vis: true },
    { v0: { x: 20, y: 0 }, v1: { x: 25, y: -5 }, curve: 8, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -5 }, v1: { x: 25, y: -50 }, color: "FFFFFF", vis: true },
  ],
  V: [
    { v0: { x: 0, y: -50 }, v1: { x: 15, y: 0 }, color: "FFFFFF", vis: true },
    { v0: { x: 15, y: 0 }, v1: { x: 30, y: -50 }, color: "FFFFFF", vis: true },
  ],
  W: [
    { v0: { x: 0, y: -50 }, v1: { x: 8, y: 0 }, color: "FFFFFF", vis: true },
    { v0: { x: 8, y: 0 }, v1: { x: 15, y: -30 }, color: "FFFFFF", vis: true },
    { v0: { x: 15, y: -30 }, v1: { x: 22, y: 0 }, color: "FFFFFF", vis: true },
    { v0: { x: 22, y: 0 }, v1: { x: 30, y: -50 }, color: "FFFFFF", vis: true },
  ],
  X: [
    { v0: { x: 0, y: -50 }, v1: { x: 25, y: 0 }, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -50 }, v1: { x: 0, y: 0 }, color: "FFFFFF", vis: true },
  ],
  Y: [
    { v0: { x: 0, y: -50 }, v1: { x: 15, y: -25 }, color: "FFFFFF", vis: true },
    { v0: { x: 30, y: -50 }, v1: { x: 15, y: -25 }, color: "FFFFFF", vis: true },
    { v0: { x: 15, y: -25 }, v1: { x: 15, y: 0 }, color: "FFFFFF", vis: true },
  ],
  Z: [
    { v0: { x: 0, y: -50 }, v1: { x: 25, y: -50 }, color: "FFFFFF", vis: true },
    { v0: { x: 25, y: -50 }, v1: { x: 0, y: 0 }, color: "FFFFFF", vis: true },
    { v0: { x: 0, y: 0 }, v1: { x: 25, y: 0 }, color: "FFFFFF", vis: true },
  ],
  " ": [],
};

const fontConfigs: Record<FontType, { charWidth: number; curveMultiplier: number; scaleY: number }> = {
  geometric: { charWidth: 35, curveMultiplier: 1, scaleY: 1 },
  monospace: { charWidth: 30, curveMultiplier: 0.3, scaleY: 1 },
  clean: { charWidth: 32, curveMultiplier: 1.2, scaleY: 1 },
  bold: { charWidth: 40, curveMultiplier: 0.8, scaleY: 1.1 },
  rounded: { charWidth: 38, curveMultiplier: 2, scaleY: 1 },
  condensed: { charWidth: 25, curveMultiplier: 0.5, scaleY: 1.2 },
  wide: { charWidth: 45, curveMultiplier: 1.5, scaleY: 0.9 },
  elegant: { charWidth: 33, curveMultiplier: 1.8, scaleY: 1.05 },
};

export function textToSegments(text: string, fontType: FontType = "geometric"): CharacterSegment[] {
  const segments: CharacterSegment[] = [];
  const config = fontConfigs[fontType];
  const { charWidth, curveMultiplier, scaleY } = config;
  let offsetX = 0;

  const upperText = text.toUpperCase();

  for (let i = 0; i < upperText.length; i++) {
    const char = upperText[i];
    const pattern = characterPatterns[char];

    if (pattern) {
      const charSegments = pattern.map((seg) => ({
        ...seg,
        v0: { x: seg.v0.x + offsetX, y: seg.v0.y * scaleY },
        v1: { x: seg.v1.x + offsetX, y: seg.v1.y * scaleY },
        curve: seg.curve !== undefined ? seg.curve * curveMultiplier : undefined,
      }));
      segments.push(...charSegments);
      offsetX += charWidth;
    } else if (char === " ") {
      offsetX += charWidth;
    }
  }

  const centerOffset = -(offsetX / 2) + charWidth / 2;
  return segments.map((seg) => ({
    ...seg,
    v0: { x: seg.v0.x + centerOffset, y: seg.v0.y },
    v1: { x: seg.v1.x + centerOffset, y: seg.v1.y },
  }));
}

export function generateHbsMap(text: string, fontType: FontType = "geometric"): HbsMap {
  const characterSegments = textToSegments(text, fontType);

  const vertexes: HbsVertex[] = [];
  const segments: HbsSegment[] = [];
  const vertexMap = new Map<string, number>();

  const getOrCreateVertex = (x: number, y: number): number => {
    const key = `${x.toFixed(2)},${y.toFixed(2)}`;
    
    if (vertexMap.has(key)) {
      return vertexMap.get(key)!;
    }

    const index = vertexes.length;
    vertexes.push({ x, y });
    vertexMap.set(key, index);
    return index;
  };

  for (const seg of characterSegments) {
    const v0Index = getOrCreateVertex(seg.v0.x, seg.v0.y);
    const v1Index = getOrCreateVertex(seg.v1.x, seg.v1.y);

    const segment: HbsSegment = {
      v0: v0Index,
      v1: v1Index,
      vis: seg.vis,
      color: seg.color,
    };

    if (seg.curve !== undefined && seg.curve !== 0) {
      segment.curve = seg.curve;
    }

    segments.push(segment);
  }

  return {
    name: "HaxText Output",
    width: 1000,
    height: 600,
    vertexes,
    segments,
    goals: [],
    discs: [],
    planes: [],
  };
}

export function estimateSegmentCount(text: string): number {
  let count = 0;
  const upperText = text.toUpperCase();

  for (const char of upperText) {
    const pattern = characterPatterns[char];
    if (pattern) {
      count += pattern.length;
    }
  }

  return count;
}
