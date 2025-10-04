import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Copy, Check, ChevronDown, ChevronUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface OutputPanelProps {
  hbsContent: string;
  fileName: string;
}

export default function OutputPanel({ hbsContent, fileName }: OutputPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleDownload = () => {
    const blob = new Blob([hbsContent], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Descarga completada",
      description: `Archivo ${fileName} descargado exitosamente.`,
    });
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(hbsContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    toast({
      title: "Copiado",
      description: "Contenido copiado al portapapeles.",
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium uppercase tracking-wide">
          Salida
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          data-testid="button-toggle-output"
        >
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </Button>
      </div>

      {isExpanded && (
        <div className="relative">
          <pre className="bg-muted border border-border rounded-md p-4 overflow-x-auto text-xs font-mono max-h-64 overflow-y-auto">
            <code data-testid="code-output">{hbsContent}</code>
          </pre>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleCopy}
            className="absolute top-2 right-2"
            data-testid="button-copy"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </Button>
        </div>
      )}

      <Button
        onClick={handleDownload}
        className="w-full"
        data-testid="button-download"
      >
        <Download className="w-4 h-4 mr-2" />
        Descargar {fileName}
      </Button>
    </div>
  );
}
