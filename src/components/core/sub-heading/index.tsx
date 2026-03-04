export interface SubHeadingProps {
  content: string;
  size: string;
  isInverse: boolean;
}

const subHeadingSize = {
  lg: 'hfn-title-lg',
  sm: 'hfn-title-md',
};

export const SubHeading = ({
  content,
  size,
  isInverse = false,
}: SubHeadingProps) => {
  return (
    <span
      className={`${subHeadingSize[size]} ${
        isInverse ? 'text-white' : 'hfn-text-dark'
      }`}
    >
      {content}
    </span>
  );
};

SubHeading.displayName = 'HFNSubHeading';
