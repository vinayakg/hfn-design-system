import developersImg from '../../../src/assets/images/developers.png';
import designersImg from '../../../src/assets/images/designers.jpg';
import contentWritersImg from '../../../src/assets/images/content-writers.png';

export const gettingStartedData = [
  {
    id: 'developers',
    title: 'For Developers',
    description:
      'Build faster with a consistent, scalable, and fully-typed component library.',
    imageSrc: developersImg,
    route: '/getting-started#developers',
    imageAlt: 'Developers',
  },
  {
    id: 'designers',
    title: 'For Designers',
    description:
      'Create interfaces that look great and stay consistent across all platforms.',
    imageSrc: designersImg,
    route: '/getting-started#designers',
    imageAlt: 'Designers',
  },
  {
    id: 'content-writer',
    title: 'For Content Creators',
    description:
      'Craft clear, on-brand, and accessible content using standardized language and tone guidelines.',
    imageSrc: contentWritersImg,
    route: '/getting-started#content-writer',
    imageAlt: 'Content Writer',
  },
];
