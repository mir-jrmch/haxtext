import { useState } from 'react';
import StrokeWidthControl from '../StrokeWidthControl';

export default function StrokeWidthControlExample() {
  const [width, setWidth] = useState(2);
  
  return (
    <div className="p-6 max-w-2xl">
      <StrokeWidthControl value={width} onChange={setWidth} />
    </div>
  );
}
