// src/components/shared/CodeWindow.tsx
import React, { useState } from 'react';

export interface CodeWindowProps {
  code: string;
  language?: string;
  showCopy?: boolean;
  style?: React.CSSProperties;
}

export const CodeWindow: React.FC<CodeWindowProps> = ({
  code,
  language = 'tsx',
  showCopy = true,
  style,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Copy failed', err);
    }
  };

  return (
    <div
      className="relative text-[#c6c6c6] bg-[#000] p-4 rounded overflow-x-auto font-mono text-xs"
      style={style}
    >
      {showCopy && (
        <button
          onClick={handleCopy}
          className={
            `absolute top-2 right-2 px-2 py-1 rounded text-xs cursor-pointer border-none transition-colors ` +
            (copied
              ? 'bg-green-500 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100')
          }
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      )}

      <pre className="m-0 whitespace-pre-wrap">
        <code className={`language-${language}`}>{code}</code>
      </pre>
    </div>
  );
};
