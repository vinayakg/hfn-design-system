import cardImage from '../../../src/assets/dashboard/card-min.png';
import contactFormImage from '../../../src/assets/dashboard/contact-form.png';
import faqImage from '../../../src/assets/dashboard/FAQ.png';
import carosuleImage from '../../../src/assets/dashboard/carosule.png';
import gridImage from '../../../src/assets/dashboard/datatable.png';

export const blocksData = [
  {
    id: 'card',
    title: 'Card',
    description:
      'A flexible UI container for displaying details with headers, media, and actions.',
    imageSrc: cardImage,
    route: '?path=/story/blocks-card--variant',
    imageAlt: 'Card',
  },
  {
    id: 'contactForm',
    title: 'Contact Form',
    description:
      'A structured form component for capturing user details such as name, email, phone etc.',
    imageSrc: contactFormImage,
    route: '?path=/docs/blocks-contact-form--docs',
    imageAlt: 'Contact Form',
  },
  {
    id: 'dynamicForm',
    title: 'Dynamic Form',
    description:
      'A structured form component for capturing user details such as name, email, phone etc.',
    imageSrc: contactFormImage,
    route: '?path=/docs/blocks-dynamic-form--docs',
    imageAlt: 'Dynamic Form',
  },
  {
    id: 'faq',
    title: 'FAQ',
    description:
      'Collapsible list of common questions and answers to help users quickly find information',
    imageSrc: faqImage,
    route: '?path=/docs/blocks-faq--docs',
    imageAlt: 'FAQ',
  },
  {
    id: 'pressrelease',
    title: 'Press Release',
    description:
      'Rotating content slider that showcases press releases with headlines, summaries and dates',
    imageSrc: carosuleImage,
    route: '?path=/docs/blocks-pressrelease--docs',
    imageAlt: 'Press Realease',
  },
  {
    id: 'principlegrid',
    title: 'Principle Grid',
    description:
      'Structured grid that displays key details with an icon, title, and description',
    imageSrc: gridImage,
    route: '?path=/docs/blocks-pressrelease--docs',
    imageAlt: 'Press Realease',
  },
  {
    id: 'eventCarousel',
    title: 'Event Carousel',
    description:
      'Carousel block for a single section of event cards (e.g. Featured Events or Upcoming Events), with navigation and progress indicator',
    imageSrc: cardImage,
    route: '?path=/docs/blocks-event-carousel--docs',
    imageAlt: 'Event Carousel',
  },
];
