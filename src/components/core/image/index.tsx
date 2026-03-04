export type ImageProps = {
  src: string;
  alt: string;
};

export function Image({ src, alt }: ImageProps) {
  return (
    <img
      src={src}
      alt={alt || ''}
      className={`w-full h-full object-cover rounded-lg`}
    />
  );
}

Image.displayName = 'HFNImage';
