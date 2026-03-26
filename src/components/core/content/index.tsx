export interface ContentProps {
  content: string;
  size: string;
  isInverse?: boolean;
  isDisable?: boolean;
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
  return (
    <p
      className={`hfn-mb-4 ${contentSize[size]} ${
        isDisable
          ? 'text-black/50'
          : isInverse
            ? 'text-white'
            : 'hfn-text-normal'
      }`}
    >
      {content}
    </p>
  );
};

Content.displayName = 'HFNContent';
