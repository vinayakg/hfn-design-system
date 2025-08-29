import React from 'react';

const TypographyBox = ({
  className = '',
  sample = 'Sample text',
}: {
  className?: string;
  sample?: string;
}) => {
  return <div className={className}>{sample}</div>;
};

export default TypographyBox;
