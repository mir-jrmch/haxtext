import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

interface StrokeWidthControlProps {
  value: number;
  onChange: (value: number) => void;
}

export default function StrokeWidthControl({ value, onChange }: StrokeWidthControlProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium uppercase tracking-wide">
          Espesor del Borde
        </Label>
        <span className="text-xs text-muted-foreground font-mono" data-testid="text-stroke-width">
          {value}px
        </span>
      </div>
      <Slider
        value={[value]}
        onValueChange={(values) => onChange(values[0])}
        min={1}
        max={8}
        step={0.5}
        className="w-full"
        data-testid="slider-stroke-width"
      />
    </div>
  );
}
