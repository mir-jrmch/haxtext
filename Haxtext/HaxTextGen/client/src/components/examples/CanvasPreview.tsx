import CanvasPreview from '../CanvasPreview';

export default function CanvasPreviewExample() {
  const mockSegments = [
    { v0: { x: -100, y: 0 }, v1: { x: -80, y: -50 }, curve: 10, color: 'FFFFFF', vis: true },
    { v0: { x: -80, y: -50 }, v1: { x: -60, y: -50 }, color: 'FFFFFF', vis: true },
    { v0: { x: -60, y: -50 }, v1: { x: -40, y: 0 }, curve: -10, color: 'FFFFFF', vis: true },
    { v0: { x: 0, y: -50 }, v1: { x: 0, y: 0 }, color: 'FFFFFF', vis: true },
    { v0: { x: 0, y: -25 }, v1: { x: 30, y: -25 }, color: 'FFFFFF', vis: true },
    { v0: { x: 50, y: -50 }, v1: { x: 50, y: 0 }, color: 'FFFFFF', vis: true },
    { v0: { x: 50, y: -50 }, v1: { x: 80, y: -50 }, curve: 5, color: 'FFFFFF', vis: true },
    { v0: { x: 80, y: -50 }, v1: { x: 80, y: 0 }, curve: 5, color: 'FFFFFF', vis: true },
    { v0: { x: 80, y: 0 }, v1: { x: 50, y: 0 }, curve: 5, color: 'FFFFFF', vis: true },
  ];

  return (
    <div className="p-6">
      <CanvasPreview segments={mockSegments} />
    </div>
  );
}
