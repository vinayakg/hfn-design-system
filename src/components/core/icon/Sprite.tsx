import { useEffect } from 'react';

interface SpriteProps {
  spriteContent: string;
}

/**
 * Injects an SVG sprite into the document body (hidden).
 * This makes all <use href="#icon-id" /> references work without cross-origin issues.
 */
export function Sprite({ spriteContent }: SpriteProps) {
  useEffect(() => {
    // Check if already injected
    if (document.getElementById('__svg-sprite')) return;

    const div = document.createElement('div');
    div.id = '__svg-sprite';
    div.style.display = 'none';
    div.innerHTML = spriteContent;

    document.body.appendChild(div);

    return () => {
      document.body.removeChild(div);
    };
  }, [spriteContent]);

  return null; // Renders nothing
}
