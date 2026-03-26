export interface SubHeadingProps {
  content: string;
  size: string;
  isInverse?: boolean;
}

const subHeadingConfig = {
  lg: { className: 'hfn-title-lg', margin: 'hfn-mb-1' },
  sm: { className: 'hfn-title-md', margin: 'hfn-mb-1' },
};

export const SubHeading = ({
  content,
  size,
  isInverse = false,
}: SubHeadingProps) => {
  const margin = subHeadingConfig[size].margin;

  return (
    <div
      className={`${subHeadingConfig[size].className} ${
        isInverse ? 'text-white' : 'hfn-text-dark'
      } ${margin}`}
    >
      {content}
    </div>
  );
};

SubHeading.displayName = 'HFNSubHeading';
