import * as React from 'react';
import type { GenericCardSlide } from '../types';

const GenericCardSlideComponent: React.FC<{ slide: GenericCardSlide }> = ({
  slide,
}) => {
  return <div className="h-full w-full">{slide.content}</div>;
};

export default GenericCardSlideComponent;
