import CardImage from '../../../src/assets/dashboard/card-min.png';
import ContactFormImage from '../../../src/assets/dashboard/contact-form.png';
import FAQImage from '../../../src/assets/dashboard/FAQ.png';
import CarosuleImage from '../../../src/assets/dashboard/carosule.png';
import GridImage from '../../../src/assets/dashboard/datatable.png';

export const blocksData = [
  {
    id: 'card',
    title: 'Card',
    description:
      'A flexible UI container for displaying details with headers, media, and actions.',
    imageSrc: CardImage,
    route: 'play/?path=/story/blocks-card--variant',
    imageAlt: 'Card',
  },
  {
    id: 'contactForm',
    title: 'Contact Form',
    description:
      'A structured form component for capturing user details such as name, email, phone etc.',
    imageSrc: ContactFormImage,
    route: 'play/?path=/docs/blocks-contact-form--docs',
    imageAlt: 'Contact Form',
  },
  {
    id: 'dynamicForm',
    title: 'Dynamic Form',
    description:
      'A structured form component for capturing user details such as name, email, phone etc.',
    imageSrc: ContactFormImage,
    route: 'play/?path=/docs/blocks-dynamic-form--docs',
    imageAlt: 'Dynamic Form',
  },
  {
    id: 'faq',
    title: 'FAQ',
    description:
      'Collapsible list of common questions and answers to help users quickly find information',
    imageSrc: FAQImage,
    route: 'play/?path=/docs/blocks-faq--docs',
    imageAlt: 'FAQ',
  },
  {
    id: 'pressrelease',
    title: 'Press Release',
    description:
      'Rotating content slider that showcases press releases with headlines, summaries and dates',
    imageSrc: CarosuleImage,
    route: 'play/?path=/docs/blocks-pressrelease--docs',
    imageAlt: 'Press Realease',
  },
  {
    id: 'principlegrid',
    title: 'Principle Grid',
    description:
      'Structured grid that displays key details with an icon, title, and description',
    imageSrc: GridImage,
    route: 'play/?path=/docs/blocks-pressrelease--docs',
    imageAlt: 'Press Realease',
  },
];
