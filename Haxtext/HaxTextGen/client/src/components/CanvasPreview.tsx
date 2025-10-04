import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

interface HbsSegment {
  v0: { x: number; y: number };
  v1: { x: number; y: number };
  curve?: number;
  color: string;
  vis: boolean;
}

interface CanvasPreviewProps {
  segments: HbsSegment[];
  strokeWidth?: number;
}

export default function CanvasPreview({ segments, strokeWidth = 2 }: CanvasPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "hsl(0 0% 4%)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(canvas.width / 2 + offset.x, canvas.height / 2 + offset.y);
    ctx.scale(zoom, zoom);

    ctx.strokeStyle = "hsl(0 0% 98%)";
    ctx.lineWidth = strokeWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    segments.forEach((segment) => {
      ctx.beginPath();
      ctx.moveTo(segment.v0.x, segment.v0.y);

      if (segment.curve !== undefined) {
        const midX = (segment.v0.x + segment.v1.x) / 2;
        const midY = (segment.v0.y + segment.v1.y) / 2;
        const dx = segment.v1.x - segment.v0.x;
        const dy = segment.v1.y - segment.v0.y;
        const length = Math.sqrt(dx * dx + dy * dy);
        const perpX = -dy / length;
        const perpY = dx / length;
        const cpX = midX + perpX * segment.curve;
        const cpY = midY + perpY * segment.curve;

        ctx.quadraticCurveTo(cpX, cpY, segment.v1.x, segment.v1.y);
      } else {
        ctx.lineTo(segment.v1.x, segment.v1.y);
      }

      ctx.stroke();
    });

    ctx.restore();
  }, [segments, zoom, offset, strokeWidth]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.2, 0.5));
  };

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium uppercase tracking-wide">
          Vista Previa
        </span>
        <div className="flex items-center gap-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={handleZoomOut}
            data-testid="button-zoom-out"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleZoomIn}
            data-testid="button-zoom-in"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleReset}
            data-testid="button-reset-view"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <div className="border border-border rounded-md overflow-hidden bg-[hsl(0_0%_4%)]">
        <canvas
          ref={canvasRef}
          width={800}
          height={400}
          className="w-full cursor-move"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          data-testid="canvas-preview"
        />
      </div>
      <p className="text-xs text-muted-foreground text-center">
        Arrastra para mover · Usa los botones para hacer zoom
      </p>
    </div>
  );
}
