import colorsImg from '@/assets/dashboard/colors.png';
import shadowsImg from '@/assets/dashboard/shadows.png';
import typographyImg from '@/assets/dashboard/typography.png';

export const tokensData = [
  {
    id: 'colors',
    title: 'Colors',
    description:
      'A unified color palette to ensure visual harmony and accessibility.',
    imageSrc: colorsImg,
    route: 'play/?path=/story/tokens-colors--all-colors',
    imageAlt: 'Colors',
  },
  {
    id: 'shadows',
    title: 'Shadows',
    description:
      'Depth and hierarchy made simple with predefined shadow styles.',
    imageSrc: shadowsImg,
    imageAlt: 'Shadows',
    route: 'play/?path=/story/tokens-shadows--all-shadows',
  },
  {
    id: 'typography',
    title: 'Typography',
    description:
      'Consistent text styling for clear, readable, and elegant interfaces.',
    imageSrc: typographyImg,
    imageAlt: 'Typography',
    route: 'play/?path=/story/tokens-typography--headings',
  },
];
