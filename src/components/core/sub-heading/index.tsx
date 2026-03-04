export interface SubHeadingProps {
  subHeading: string;
  size: string;
  isInverse: boolean;
}

const subHeadingSize = {
  lg: 'hfn-title-lg',
  md: 'hfn-title-md',
};

export const SubHeading = ({
  subHeading,
  size,
  isInverse = false,
}: SubHeadingProps) => {
  const sizeClassName = subHeadingSize[size] || 'hfn-title-lg';
  return (
    <span
      className={`${sizeClassName} ${
        isInverse ? 'text-white' : 'hfn-text-dark'
      }`}
    >
      {subHeading || ''}
    </span>
  );
};

SubHeading.displayName = 'HFNSubHeading';
