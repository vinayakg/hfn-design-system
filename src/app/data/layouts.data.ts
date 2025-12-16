import containerImg from '../../../src/assets/dashboard/container.png';
import gridImg from '../../../src/assets/dashboard/grid.png';
import spacingImg from '../../../src/assets/dashboard/spacing.png';

export const layoutsData = [
  {
    id: 'container',
    title: 'Container',
    description:
      'Provides a flexible wrapper that adapts to screen sizes and ensures consistent horizontal padding across all breakpoints.',
    imageSrc: containerImg,
    route: 'play/?path=/story/layout-container--variants',
    imageAlt: 'Colors',
  },
  {
    id: 'grid',
    title: 'Grid',
    description:
      'A 12-column grid system that allows content to align perfectly and maintain visual rhythm across different viewports.',
    imageSrc: gridImg,
    imageAlt: 'Shadows',
    route: 'play/?path=/docs/layout-grid--docs',
  },
  {
    id: 'spacing',
    title: 'Spacing',
    description:
      'Standardized spacing tokens to maintain consistent padding, margins, and gaps across UI elements and layouts.',
    imageSrc: spacingImg,
    imageAlt: 'Typography',
    route: 'play/?path=/story/layout-spacing--margins',
  },
];
