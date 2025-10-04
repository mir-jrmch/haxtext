import OutputPanel from '../OutputPanel';
import { Toaster } from "@/components/ui/toaster";

export default function OutputPanelExample() {
  const mockHbsContent = `{
  "name": "HaxText Output",
  "width": 1000,
  "height": 600,
  "segments": [
    { "v0": { "x": -100, "y": 0 }, "v1": { "x": -80, "y": -50 }, "curve": 10, "color": "FFFFFF", "vis": true }
  ]
}`;

  return (
    <>
      <div className="p-6 max-w-2xl">
        <OutputPanel hbsContent={mockHbsContent} fileName="haxtext_output.hbs" />
      </div>
      <Toaster />
    </>
  );
}
