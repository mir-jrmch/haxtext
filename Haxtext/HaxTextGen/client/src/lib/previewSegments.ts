export interface PreviewSegment {
  v0: { x: number; y: number };
  v1: { x: number; y: number };
  curve?: number;
  color: string;
  vis: boolean;
}

export function hbsToPreviewSegments(vertexes: Array<{ x: number; y: number }>, segments: Array<{ v0: number; v1: number; curve?: number; color: string; vis: boolean }>): PreviewSegment[] {
  return segments.map(seg => ({
    v0: vertexes[seg.v0],
    v1: vertexes[seg.v1],
    curve: seg.curve,
    color: seg.color,
    vis: seg.vis,
  }));
}
