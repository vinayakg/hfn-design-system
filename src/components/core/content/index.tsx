export interface ContentProps {
  content: string;
  size: string;
  isInverse: boolean;
  //isCaption: boolean;
  isDisable: boolean;
}

const contentSize = {
  lg: 'hfn-display-1',
  sm: 'hfn-display-3',
  caption: 'hfn-caption',
};

export const Content = ({
  content,
  size,
  isInverse = false,
  isDisable = false,
}: ContentProps) => {
  const sizeClassName = contentSize[size] || 'hfn-display-1';
  return (
    <span
      className={`${sizeClassName} ${
        isDisable ? 'text-black/50' : isInverse ? 'text-white' : 'hfn-text-dark'
      }`}
    >
      {content || ''}
    </span>
  );
};

Content.displayName = 'HFNContent';
