import type { Meta, StoryObj } from '@storybook/react';
import { PrinciplesGrid, type PrinciplesGridProps } from './index';
import DocsPage from './PrinciplesGrid.docs.mdx';

const meta: Meta<typeof PrinciplesGrid> = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocsPage,
    },
  },
  title: 'Blocks/PrinciplesGrid',
  component: PrinciplesGrid,
};

export default meta;

type Story = StoryObj<PrinciplesGridProps>;

const samplePrinciples: PrinciplesGridProps['items'] = [
  {
    id: 1,
    icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/OPPORTUNITY_c94385c65d_f8f829a137.png',
    title: 'Compassion',
    description:
      'We nurture a culture of empathy, kindness, and understanding in all that we do.',
  },
  {
    id: 2,
    icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/OPPORTUNITY_c94385c65d_f8f829a137.png',
    title: 'Discipline',
    description:
      'We believe disciplined effort is the foundation for consistent excellence.',
  },
  {
    id: 3,
    icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/OPPORTUNITY_c94385c65d_f8f829a137.png',
    title: 'Integrity',
    description:
      'We act with honesty, transparency, and fairness in every interaction.',
  },
  {
    id: 4,
    icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/OPPORTUNITY_c94385c65d_f8f829a137.png',
    title: 'Growth Mindset',
    description:
      'We inspire continuous learning and improvement for players and mentors alike.',
  },
  {
    id: 5,
    icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/OPPORTUNITY_c94385c65d_f8f829a137.png',
    title: 'Team Spirit',
    description:
      'We thrive on collaboration, mutual support, and collective success.',
  },
  {
    id: 6,
    icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/OPPORTUNITY_c94385c65d_f8f829a137.png',
    title: 'Resilience',
    description:
      'We help aspiring champions turn challenges into opportunities.',
  },
  {
    id: 7,
    icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/OPPORTUNITY_c94385c65d_f8f829a137.png',
    title: 'Mindfulness',
    description:
      'We encourage balance, awareness, and inner stability on and off the field.',
  },
  {
    id: 8,
    icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/OPPORTUNITY_c94385c65d_f8f829a137.png',
    title: 'Service',
    description:
      'We are dedicated to serving communities with humility and dedication.',
  },
];

const sampleStatistics: PrinciplesGridProps['items'] = [
  {
    id: 1,
    icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/running_78c4a2bacc_58382194e0.png',
    value: '160+',
    label: 'Countries',
    description: 'Presence around the globe with Heartfulness practitioners.',
  },
  {
    id: 2,
    icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/running_78c4a2bacc_58382194e0.png',
    value: '10K+',
    label: 'Athletes',
    description: 'Aspiring champions nurtured with holistic training.',
  },
  {
    id: 3,
    icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/running_78c4a2bacc_58382194e0.png',
    value: '500+',
    label: 'Events',
    description: 'Workshops, tournaments and training programs conducted.',
  },
];

export const PrinciplesLayout: Story = {
  args: {
    items: samplePrinciples,
    variant: 'principles',
    sectionTitle: 'Our Principles',
    sectionDescription:
      'Guided by the values of Heartfulness, We Help Aspiring Champions to Achieve Their Dreams',
    contentPosition: 'center',
  },
};

export const StatisticsLayout: Story = {
  args: {
    items: sampleStatistics,
    variant: 'statistics',
    bottomNote: 'Note: The stats are taken from the PGBA website.',
  },
};
