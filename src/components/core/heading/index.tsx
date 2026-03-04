export interface HeadingProps {
  heading: string;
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

export const Heading = ({ heading, size, isInverse = false }: HeadingProps) => {
  const sizeClassName = headingSize[size] || 'hfn-h1';
  return (
    <span
      className={`${sizeClassName} ${
        isInverse ? 'text-white' : 'hfn-text-dark'
      }`}
    >
      {heading || ''}
    </span>
  );
};

Heading.displayName = 'HFNHeading';
