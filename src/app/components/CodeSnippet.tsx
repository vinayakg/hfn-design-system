import React, { useState } from 'react';

interface CodeSnippetProps {
  code: string;
}

const CodeSnippet: React.FC<CodeSnippetProps> = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      style={{
        position: 'relative',
        background: '#1e1e1e',
        color: '#fff',
        padding: '16px',
        borderRadius: '10px',
        fontSize: '14px',
        overflowX: 'auto',
      }}
    >
      <button
        onClick={copyToClipboard}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: '#444',
          color: '#fff',
          border: 'none',
          padding: '6px 12px',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '12px',
        }}
      >
        {copied ? 'Copied!' : 'Copy'}
      </button>

      <pre style={{ margin: 0 }}>
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CodeSnippet;
