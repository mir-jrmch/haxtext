import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export type FontType = "geometric" | "monospace" | "clean" | "bold" | "rounded" | "condensed" | "wide" | "elegant";

interface FontSelectorProps {
  selected: FontType;
  onChange: (font: FontType) => void;
}

const fonts: { value: FontType; label: string; preview: string }[] = [
  { value: "geometric", label: "Geometric", preview: "geometric" },
  { value: "monospace", label: "Monospace", preview: "monospace" },
  { value: "clean", label: "Clean", preview: "clean" },
  { value: "bold", label: "Bold", preview: "bold" },
  { value: "rounded", label: "Rounded", preview: "rounded" },
  { value: "condensed", label: "Condensed", preview: "condensed" },
  { value: "wide", label: "Wide", preview: "wide" },
  { value: "elegant", label: "Elegant", preview: "elegant" },
];

export default function FontSelector({ selected, onChange }: FontSelectorProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium uppercase tracking-wide">
        Fuente
      </Label>
      <RadioGroup value={selected} onValueChange={(value) => onChange(value as FontType)}>
        <div className="grid grid-cols-2 gap-2">
          {fonts.map((font) => (
            <div key={font.value} className="relative">
              <RadioGroupItem
                value={font.value}
                id={font.value}
                className="peer sr-only"
                data-testid={`radio-font-${font.value}`}
              />
              <Label
                htmlFor={font.value}
                className="flex flex-col items-center justify-center gap-1 rounded-md border-2 border-border bg-background p-3 hover-elevate active-elevate-2 cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-foreground transition-colors"
              >
                <span className="text-2xl font-mono" data-testid={`text-font-preview-${font.value}`}>Aa</span>
                <span className="text-xs font-medium">{font.label}</span>
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
