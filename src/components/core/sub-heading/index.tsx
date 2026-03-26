export interface SubHeadingProps {
  content: string;
  size: string;
  isInverse?: boolean;
}

const subHeadingConfig = {
  lg: { className: 'hfn-title-lg' },
  sm: { className: 'hfn-title-md' },
};

export const SubHeading = ({
  content,
  size,
  isInverse = false,
}: SubHeadingProps) => {
  return (
    <div
      className={`${subHeadingConfig[size].className} ${
        isInverse ? 'text-white' : 'hfn-text-dark'
      } hfn-mb-2`}
    >
      {content}
    </div>
  );
};

SubHeading.displayName = 'HFNSubHeading';
