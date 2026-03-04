export interface HeadingProps {
  content: string;
  size: string;
  isInverse: boolean;
}

const headingSize = {
  xxl: 'hfn-h1',
  xl: 'hfn-h2',
  lg: 'hfn-h3',
  md: 'hfn-h4',
  sm: 'hfn-h5',
};

export const Heading = ({ content, size, isInverse = false }: HeadingProps) => {
  return (
    <span
      className={`${headingSize[size]} ${
        isInverse ? 'text-white' : 'hfn-text-dark'
      }`}
    >
      {content}
    </span>
  );
};

Heading.displayName = 'HFNHeading';
