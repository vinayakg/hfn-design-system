import { StoryObj, Meta } from '@storybook/react';
import { PressRelease } from './index';
import PressReleaseTemplate from './PressRelease.docs.mdx';

// Sample data for press releases
const sampleItems = [
  {
    id: '1',
    logo: {
      src: 'https://primary-assets.staging.heartfulness.org/donation-assets/TOI_22cf9f7cdd.png',
      alt: 'The Times of India',
    },
    headline:
      'Judges get lessons on mediation to resolve all disputes amicably',
    readMoreUrl:
      'https://timesofindia.indiatimes.com/city/hyderabad/judges-get-lessons-on-mediation-to-resolve-all-disputes-amicably/articleshow/99947785.cms',
    readMoreNewTab: true,
  },
  {
    id: '2',
    logo: {
      src: 'https://primary-assets.staging.heartfulness.org/donation-assets/TT_6dcbeaff86.png',
      alt: 'Telangana Today',
    },
    headline:
      'Hyderabad: International Sports Centre inaugurated at Kanha Shanti Vanam',
    readMoreUrl:
      'https://telanganatoday.com/hyderabad-international-sports-centre-inaugurated-at-kanha-shanti-vanam',
    readMoreNewTab: true,
  },
  {
    id: '3',
    logo: {
      src: 'https://primary-assets.staging.heartfulness.org/donation-assets/ANI_3e9b5672ee.png',
      alt: 'ANI',
    },
    headline:
      "Govt's vision is to become world's most respected, recognised drugs regulator\": Union Health Minister",
    readMoreUrl:
      'https://www.aninews.in/news/national/general-news/govts-vision-is-to-become-worlds-most-respected-recognised-drugs-regulator-union-health-minister20230227203505/',
    readMoreNewTab: true,
  },
  {
    id: '4',
    logo: {
      src: 'https://primary-assets.staging.heartfulness.org/donation-assets/ANI_3e9b5672ee.png',
      alt: 'ANI',
    },
    headline:
      "2-day Chintan Shivir on drugs' quality regulation, enforcement to begin in Hyderabad tomorrow",
    readMoreUrl:
      'https://www.aninews.in/news/national/general-news/2-day-chintan-shivir-on-drugs-quality-regulation-enforcement-to-begin-in-hyderabad-tomorrow20230225232137/',
    readMoreNewTab: true,
  },
];

export default {
  title: 'Blocks/PressRelease',
  component: PressRelease,
  argTypes: {
    title: {
      control: 'text',
      description: 'The title displayed at the top of the section',
    },
    items: {
      control: 'object',
      description: 'Array of press release items to display',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes to apply to the root element',
    },
    backgroundColor: {
      control: 'text',
      description: 'Background color class for the section',
    },
  },
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: PressReleaseTemplate,
    },
  },
} as Meta<typeof PressRelease>;

type Story = StoryObj<typeof PressRelease>;

export const Demo: Story = {
  args: {
    title: 'Press Release',
    items: sampleItems,
    backgroundColor: 'bg-[#E6EBF5]',
  },
};
