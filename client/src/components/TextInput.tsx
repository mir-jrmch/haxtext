import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  characterCount: number;
  estimatedSegments: number;
}

export default function TextInput({
  value,
  onChange,
  characterCount,
  estimatedSegments,
}: TextInputProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label htmlFor="text-input" className="text-sm font-medium uppercase tracking-wide">
          Texto
        </Label>
        <span className="text-xs text-muted-foreground font-mono" data-testid="text-character-count">
          {characterCount} caracteres · ~{estimatedSegments} segmentos
        </span>
      </div>
      <Textarea
        id="text-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Escribe tu texto..."
        className="min-h-[120px] font-mono resize-none"
        data-testid="input-text"
      />
    </div>
  );
}
