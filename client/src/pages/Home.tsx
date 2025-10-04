import { useState, useEffect } from "react";
import Header from "@/components/Header";
import TextInput from "@/components/TextInput";
import FontSelector, { type FontType } from "@/components/FontSelector";
import SegmentCounter from "@/components/SegmentCounter";
import StrokeWidthControl from "@/components/StrokeWidthControl";
import CanvasPreview from "@/components/CanvasPreview";
import OutputPanel from "@/components/OutputPanel";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { generateHbsMap, estimateSegmentCount } from "@/lib/textToVector";
import { hbsToPreviewSegments, type PreviewSegment } from "@/lib/previewSegments";

export default function Home() {
  const [text, setText] = useState("HAXBALL");
  const [font, setFont] = useState<FontType>("geometric");
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [previewSegments, setPreviewSegments] = useState<PreviewSegment[]>([]);
  const [hbsContent, setHbsContent] = useState("");
  const [segmentCount, setSegmentCount] = useState(0);

  const maxSegments = 255;

  useEffect(() => {
    const count = estimateSegmentCount(text);
    setSegmentCount(count);
  }, [text]);

  const handleGenerate = () => {
    const hbsMap = generateHbsMap(text, font);
    const content = JSON.stringify(hbsMap, null, 2);
    setHbsContent(content);

    const preview = hbsToPreviewSegments(hbsMap.vertexes, hbsMap.segments);
    setPreviewSegments(preview);
  };

  useEffect(() => {
    if (text) {
      handleGenerate();
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <TextInput
              value={text}
              onChange={setText}
              characterCount={text.length}
              estimatedSegments={segmentCount}
            />

            <FontSelector selected={font} onChange={setFont} />

            <StrokeWidthControl value={strokeWidth} onChange={setStrokeWidth} />

            <SegmentCounter current={segmentCount} max={maxSegments} />

            <Button
              onClick={handleGenerate}
              className="w-full"
              disabled={segmentCount > maxSegments}
              data-testid="button-generate"
            >
              <Play className="w-4 h-4 mr-2" />
              Generar Mapa
            </Button>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <CanvasPreview segments={previewSegments} strokeWidth={strokeWidth} />

            <OutputPanel
              hbsContent={hbsContent}
              fileName="haxtext_output.hbs"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
