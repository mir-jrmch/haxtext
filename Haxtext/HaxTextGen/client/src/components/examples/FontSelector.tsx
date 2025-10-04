import { useState } from 'react';
import FontSelector, { FontType } from '../FontSelector';

export default function FontSelectorExample() {
  const [font, setFont] = useState<FontType>('geometric');
  
  return (
    <div className="p-6 max-w-2xl">
      <FontSelector selected={font} onChange={setFont} />
    </div>
  );
}
