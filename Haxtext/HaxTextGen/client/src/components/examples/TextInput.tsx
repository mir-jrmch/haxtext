import { useState } from 'react';
import TextInput from '../TextInput';

export default function TextInputExample() {
  const [text, setText] = useState('HAXBALL');
  
  return (
    <div className="p-6 max-w-2xl">
      <TextInput
        value={text}
        onChange={setText}
        characterCount={text.length}
        estimatedSegments={text.length * 9}
      />
    </div>
  );
}
