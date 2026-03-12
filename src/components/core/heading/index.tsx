export interface HeadingProps {
  content: string;
  size: string;
  isInverse?: boolean;
}

const headingConfig = {
  xxl: { className: 'hfn-h1', tag: 'h1', margin: 'hfn-mb-4' },
  xl: { className: 'hfn-h2', tag: 'h2', margin: 'hfn-mb-4' },
  lg: { className: 'hfn-h3', tag: 'h3', margin: 'hfn-mb-4' },
  md: { className: 'hfn-h4', tag: 'h4', margin: 'hfn-mb-2' },
  sm: { className: 'hfn-h5', tag: 'h5', margin: 'hfn-mb-2' },
};

export const Heading = ({ content, size, isInverse = false }: HeadingProps) => {
  const Tag = headingConfig[size].tag;
  const margin = headingConfig[size].margin;

  return (
    <Tag
      className={`${headingConfig[size].className} ${
        isInverse ? 'text-white' : 'hfn-text-dark'
      } ${margin}`}
    >
      {content}
    </Tag>
  );
};

Heading.displayName = 'HFNHeading';
