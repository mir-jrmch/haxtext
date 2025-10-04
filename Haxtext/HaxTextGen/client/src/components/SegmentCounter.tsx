import { Progress } from "@/components/ui/progress";
import { AlertTriangle, AlertCircle, CheckCircle } from "lucide-react";

interface SegmentCounterProps {
  current: number;
  max: number;
}

export default function SegmentCounter({ current, max }: SegmentCounterProps) {
  const percentage = (current / max) * 100;
  const isWarning = current > 200 && current <= max;
  const isError = current > max;
  const isValid = current <= 200;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium uppercase tracking-wide">
          Segmentos
        </span>
        <div className="flex items-center gap-2">
          {isValid && current > 0 && (
            <CheckCircle className="w-4 h-4 text-chart-3" />
          )}
          {isWarning && (
            <AlertTriangle className="w-4 h-4 text-chart-4" />
          )}
          {isError && (
            <AlertCircle className="w-4 h-4 text-destructive" />
          )}
          <span
            className={`text-2xl font-mono font-semibold ${
              isError ? "text-destructive" : isWarning ? "text-chart-4" : "text-foreground"
            }`}
            data-testid="text-segment-count"
          >
            {current} / {max}
          </span>
        </div>
      </div>
      <Progress
        value={Math.min(percentage, 100)}
        className="h-2"
        data-testid="progress-segments"
      />
      {isError && (
        <p className="text-xs text-destructive" data-testid="text-segment-error">
          ⚠ Excede el límite. Reduce el texto o cambia la fuente.
        </p>
      )}
      {isWarning && (
        <p className="text-xs text-chart-4" data-testid="text-segment-warning">
          ⚠ Cerca del límite. Considera reducir el texto.
        </p>
      )}
    </div>
  );
}
