/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Meta, StoryObj } from '@storybook/react';
import { HFNCarousel } from './index';
import type {
  HeroSlide,
  CardSlide,
  EventSlide,
  ContentSlide,
  TestimonialSlide,
  ImageGallerySlide,
  BookSlide,
  EventSplitHeroSlide,
  ResearchHeroSlide,
  CaptionedCardSlide,
} from './index';

const meta: Meta<typeof HFNCarousel> = {
  title: 'Components/Carousel',
  component: HFNCarousel,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullwidth',
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: [
        'hero',
        'card',
        'event',
        'content',
        'testimonial',
        'imageGallery',
        'books',
        'eventSplitHero',
        'researchHero',
        'captionedCards',
      ],
      description: 'The visual variant of the carousel',
    },
    autoPlay: {
      control: 'boolean',
      description: 'Enable automatic slide transitions',
    },
    autoPlayInterval: {
      control: { type: 'number', min: 1000, max: 10000, step: 1000 },
      description: 'Interval between auto-play transitions (in milliseconds)',
    },
    showDots: {
      control: 'boolean',
      description: 'Show pagination dots',
    },
    showArrows: {
      control: 'boolean',
      description: 'Show navigation arrows',
    },
    arrowsPosition: {
      control: { type: 'radio' },
      options: ['inside', 'outside'],
      description: 'Position of navigation arrows',
    },
    slidesPerView: {
      control: { type: 'number', min: 1, max: 4, step: 1 },
      description:
        'Number of slides to show at once (works best with card variant)',
    },
    spaceBetween: {
      control: { type: 'number', min: 0, max: 50, step: 4 },
      description: 'Space between slides in pixels',
    },
    loop: {
      control: 'boolean',
      description: 'Enable continuous loop mode',
    },
    onSlideChange: {
      action: 'slide-changed',
      description: 'Callback when slide changes',
    },
  },
};

export default meta;
type Story = StoryObj<typeof HFNCarousel>;

// ============= Hero Carousel =============

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: 'Tiny Drops Make a Mighty Ocean',
    subtitle: '',
    description:
      'Like drops in an ocean, your daily kindness builds a sea of hope and change with Heartfulness.',
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&h=600&fit=crop',
    // backgroundColor is dynamically extracted from the image
    buttons: [
      {
        label: 'Know More',
        variant: 'outline',
        color: 'default',
      },
      {
        label: 'Donate Now',
        variant: 'solid',
        color: 'primary',
        iconName: 'arrow-right',
      },
    ],
    statistics: [
      { label: 'Meditation Places', value: '6K+' },
      { label: 'Retreat Centers', value: '280+' },
      { label: 'Trees restored', value: '10K+' },
    ],
  },
  {
    id: 2,
    title: 'Tiny Drops Make a Mighty Ocean',
    subtitle: 'Your Contribution Matters',
    description:
      'Like drops in an ocean, your daily kindness builds a sea of hope and change with Heartfulness.',
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop',
    // backgroundColor is dynamically extracted from the image
    buttons: [
      {
        label: 'Learn More',
        variant: 'outline',
        color: 'default',
      },
      {
        label: 'Get Started',
        variant: 'solid',
        color: 'primary',
      },
    ],
  },
  {
    id: 3,
    title: 'Transform Lives Through Meditation',
    subtitle: 'Join the Global Movement',
    description:
      'Experience the power of meditation and mindfulness in creating positive change in the world.',
    image:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop',
    // backgroundColor is dynamically extracted from the image
    buttons: [
      {
        label: 'Explore',
        variant: 'solid',
        color: 'primary',
      },
    ],
    statistics: [
      { label: 'Active Practitioners', value: '2M+' },
      { label: 'Countries', value: '160+' },
      { label: 'Meditation Sessions', value: '50M+' },
    ],
  },
];

export const Hero: Story = {
  args: {
    variant: 'hero',
    slides: heroSlides,
    autoPlay: true,
    autoPlayInterval: 5000,
    showDots: true,
    showArrows: true,
    arrowsPosition: 'inside',
    loop: true,
  },
};

// ============= Card Carousel =============

const cardSlides: CardSlide[] = [
  {
    id: 1,
    title: 'Holy Tirthankar',
    subtitle: 'By Daaji',
    description:
      'A beautifully illustrated coffee table book by Daaji that blends ancient Jain teachings with heartfulness meditation.',
    image:
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    rating: 4.5,
    buttonLabel: 'Learn More',
  },
  {
    id: 2,
    title: 'The Power of Paradox',
    subtitle: 'By Daaji',
    description:
      'Embracing Contradictions for spiritual growth and personal development.',
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
    rating: 5,
    buttonLabel: 'Learn More',
  },
  {
    id: 3,
    title: 'Spiritual Anatomy',
    subtitle: 'By Daaji',
    description:
      "The book explores our embodied existence, in both its physical and spiritual dimensions, to life's boundless potential.",
    image:
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
    rating: 4,
    buttonLabel: 'Learn More',
  },
  {
    id: 4,
    title: 'Wisdom Bridge',
    subtitle: 'By Daaji',
    description:
      'In this book, you will find a life that inspires your children, grandchildren and loved ones.',
    image:
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop',
    rating: 4.5,
    buttonLabel: 'Learn More',
  },
  {
    id: 5,
    title: 'Designing Destiny',
    subtitle: 'By Daaji',
    description:
      'Learn how to design your own destiny through the practice of heartfulness meditation.',
    image:
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop',
    rating: 5,
    buttonLabel: 'Learn More',
  },
  {
    id: 6,
    title: 'The Authentic Yoga',
    subtitle: 'By Daaji',
    description:
      'Discover the authentic practice of yoga and meditation for modern times.',
    image:
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop',
    rating: 4,
    buttonLabel: 'Learn More',
  },
];

export const Card: Story = {
  args: {
    variant: 'card',
    slides: cardSlides,
    autoPlay: false,
    showDots: true,
    showArrows: true,
    arrowsPosition: 'outside',
    slidesPerView: 4,
    spaceBetween: 16,
    loop: true,
  },
};

export const CardSingle: Story = {
  args: {
    variant: 'card',
    slides: cardSlides,
    autoPlay: true,
    autoPlayInterval: 3000,
    showDots: true,
    showArrows: true,
    arrowsPosition: 'inside',
    slidesPerView: 1,
    loop: true,
  },
};

// ============= Event Carousel =============

const eventSlides: EventSlide[] = [
  {
    id: 1,
    title: 'Basant Bhandara Celebration 2026',
    eventDates: [
      { label: 'Batch 1:', date: '22 January 2026 (Thursday)' },
      { label: '', date: '23 January 2026 (Friday)' },
      { label: '', date: '24 January 2026 (Saturday)' },
      { label: 'Batch 2:', date: '01 February 2026 (Sunday)' },
      { label: '', date: '02 February 2026 (Monday)' },
      { label: '', date: '03 February 2026 (Tuesday)' },
    ],
    location: {
      name: 'Kanha Shanti Vanam, Telangana',
    },
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop',
    buttons: [
      {
        label: 'Know More',
        variant: 'outline',
        color: 'primary',
      },
      {
        label: 'Register Now',
        variant: 'solid',
        color: 'primary',
        iconName: 'arrow-right',
      },
    ],
  },
  {
    id: 2,
    title: 'Global Meditation Day 2026',
    eventDates: [
      { label: 'Date:', date: '21 March 2026 (Saturday)' },
      { label: 'Time:', date: '9:00 AM - 6:00 PM' },
    ],
    location: {
      name: 'Virtual & Physical Venues Worldwide',
    },
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
    buttons: [
      {
        label: 'Learn More',
        variant: 'outline',
        color: 'primary',
      },
      {
        label: 'Join Event',
        variant: 'solid',
        color: 'primary',
      },
    ],
  },
];

export const Event: Story = {
  args: {
    variant: 'event',
    slides: eventSlides,
    autoPlay: false,
    showDots: true,
    showArrows: true,
    arrowsPosition: 'inside',
    loop: true,
  },
};

// ============= Content Carousel =============

const contentSlides: ContentSlide[] = [
  {
    id: 1,
    category: 'Healthcare',
    title:
      'Impact of the heartfulness program on stress and sleep among Healthcar...',
    description:
      'These findings suggest that Heartfulness meditation may serve as an effective, non-invasive tool for promoting mental well-being in high-stress health...',
    date: 'May 2024',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=600&fit=crop',
    buttonLabel: 'Read More',
  },
  {
    id: 2,
    category: 'Mental Health',
    title: 'Meditation and cognitive enhancement in corporate professionals',
    description:
      'A comprehensive study on the impact of regular meditation practices on cognitive function, stress levels, and overall well-being among corporate professionals.',
    date: 'April 2024',
    image:
      'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200&h=600&fit=crop',
    buttonLabel: 'Read More',
  },
  {
    id: 3,
    category: 'Education',
    title:
      'Mindfulness in schools: Improving student focus and emotional resilience',
    description:
      'Research findings on implementing meditation programs in educational institutions and their positive effects on student performance and mental health.',
    date: 'March 2024',
    image:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop',
    buttonLabel: 'Read More',
  },
];

export const Content: Story = {
  args: {
    variant: 'content',
    slides: contentSlides,
    autoPlay: true,
    autoPlayInterval: 6000,
    showDots: true,
    showArrows: true,
    arrowsPosition: 'inside',
    loop: true,
  },
};

// ============= Research Hero Carousel =============

const researchHeroBackground =
  'https://primary-assets.heartfulness.org/strapi-assets/banner_4b3668ba24_6f039c1877.png';

const researchHeroSlides: ResearchHeroSlide[] = [
  {
    id: 'pre-experimental-study',
    hero: {
      backgroundImage: researchHeroBackground,
      title: 'Insights from Heartfulness Research Centre PhD program',
      description:
        'Discover research on meditation’s impact on mental health, cognitive function, and overall well-being across the globe.',
      stats: [
        { value: '18', label: 'Registered scholars' },
        { value: '9', label: 'PhD scholars' },
        { value: '50+', label: 'Published studies' },
      ],
    },
    card: {
      category: 'Healthcare',
      title:
        'Impact of the Heartfulness program on stress and sleep among Healthcare Professionals',
      description:
        'Findings suggest that Heartfulness meditation may serve as an effective, non-invasive tool for promoting mental well-being in high-stress healthcare environments.',
      date: 'May 2024',
      ctaLabel: 'Read More',
      ctaUrl: 'https://pubmed.ncbi.nlm.nih.gov/38948578/',
    },
  },
  {
    id: 'sleep-in-chronic-insomnia',
    hero: {
      backgroundImage: researchHeroBackground,
      title: 'Insights from Heartfulness Research Centre PhD program',
      description:
        'Discover research on meditation’s impact on mental health, cognitive function, and overall well-being across the globe.',
      stats: [
        { value: '18', label: 'Registered scholars' },
        { value: '9', label: 'PhD scholars' },
        { value: '50+', label: 'Published studies' },
      ],
    },
    card: {
      category: 'Healthcare',
      title: 'Heartfulness Meditation Improves Sleep in Chronic Insomnia',
      description:
        'Participants with chronic insomnia who practiced Heartfulness meditation experienced significant improvements in overall sleep quality.',
      date: 'August 2019',
      ctaLabel: 'Read More',
      ctaUrl: 'https://pubmed.ncbi.nlm.nih.gov/32128052/',
    },
  },
  {
    id: 'quality-of-life-outcomes',
    hero: {
      backgroundImage: researchHeroBackground,
      title: 'Insights from Heartfulness Research Centre PhD program',
      description:
        'Discover research on meditation’s impact on mental health, cognitive function, and overall well-being across the globe.',
      stats: [
        { value: '18', label: 'Registered scholars' },
        { value: '9', label: 'PhD scholars' },
        { value: '50+', label: 'Published studies' },
      ],
    },
    card: {
      category: 'Healthcare',
      title:
        'Health-Related Quality of Life Outcomes With Regular Yoga and Heartfulness Meditation',
      description:
        'Individuals with over two years of Heartfulness meditation experience reported the most substantial benefits across multiple quality of life measures.',
      date: 'May 2022',
      ctaLabel: 'Read More',
      ctaUrl: 'https://pubmed.ncbi.nlm.nih.gov/35470800/',
    },
  },
  {
    id: 'loneliness-in-high-schoolers',
    hero: {
      backgroundImage: researchHeroBackground,
      title: 'Insights from Heartfulness Research Centre PhD program',
      description:
        'Discover research on meditation’s impact on mental health, cognitive function, and overall well-being across the globe.',
      stats: [
        { value: '18', label: 'Registered scholars' },
        { value: '9', label: 'PhD scholars' },
        { value: '50+', label: 'Published studies' },
      ],
    },
    card: {
      category: 'Education',
      title:
        'Impact of the Heartfulness Program on Loneliness in High Schoolers',
      description:
        'A randomized survey study showed that students practicing Heartfulness reported a significant decrease in loneliness and better emotional wellbeing.',
      date: 'April 2022',
      ctaLabel: 'Read More',
      ctaUrl: 'https://pubmed.ncbi.nlm.nih.gov/35384302/',
    },
  },
];

export const ResearchHero: Story = {
  args: {
    variant: 'researchHero',
    slides: researchHeroSlides,
    autoPlay: true,
    showDots: true,
    showArrows: true,
    loop: true,
  },
};

// ============= Testimonial Carousel =============

const testimonialSlides: TestimonialSlide[] = [
  {
    id: 1,
    title: 'The Heartfulness Way Book 2',
    author: 'Philip Goldberg, Author of American Veda and Roaming Free',
    description:
      'Kamlesh Patel, known as Daaji, has a unique way of illuminating the transforming insights in ways that both novices and experienced meditators will find valuable. This book offers knowledge transmitted in a friendly, easy-going manner that does not compromise its profundity.',
    image:
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'Designing Destiny',
    author: 'Dr. Jane Smith, Meditation Practitioner',
    description:
      'This transformative book has changed my perspective on meditation and personal growth. The practical wisdom shared by Daaji is invaluable for anyone on a spiritual journey.',
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Spiritual Anatomy',
    author: 'Prof. Michael Chen, Yoga Instructor',
    description:
      'A profound exploration of the human spiritual experience. This book bridges ancient wisdom with modern understanding in a way that is both accessible and deeply meaningful.',
    image:
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
  },
];

export const Testimonial: Story = {
  args: {
    variant: 'testimonial',
    slides: testimonialSlides,
    autoPlay: true,
    autoPlayInterval: 7000,
    showDots: true,
    showArrows: true,
    arrowsPosition: 'inside',
    loop: true,
  },
};

// ============= Image Gallery Carousel =============

const imageGallerySlides: ImageGallerySlide[] = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?w=1200&h=800&fit=crop',
    caption: 'Creating Champions of the Champions - Badminton Training',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=800&fit=crop',
    caption: 'Guiding Athletes and Performers to Win the World',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1519311965067-36d3e5f33d39?w=1200&h=800&fit=crop',
    caption: 'Professional Sports Training Facilities',
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=1200&h=800&fit=crop',
    caption: 'Team Building and Collaboration',
  },
];

export const ImageGallery: Story = {
  args: {
    variant: 'imageGallery',
    slides: imageGallerySlides,
    autoPlay: true,
    autoPlayInterval: 4000,
    showDots: true,
    showArrows: true,
    arrowsPosition: 'inside',
    loop: true,
  },
};

// ============= Captioned Cards Carousel =============

const captionedCardSlides: CaptionedCardSlide[] = [
  {
    id: 'diwali-awakening',
    title: "The Light of Consciousness: Diwali's Spiritual Awakening",
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&h=600&fit=crop',
    href: '',
  },
  {
    id: 'purpose-of-existence',
    title: 'Exploring the Purpose of Our Existence',
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&h=600&fit=crop',
    href: '',
  },
  {
    id: 'inner-journey',
    title: 'Journey Within: Navigating the Inner Universe',
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900&h=600&fit=crop',
    href: '',
  },
  {
    id: 'purpose-of-existence',
    title: 'Exploring the Purpose of Our Existence',
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&h=600&fit=crop',
    href: '',
  },
  {
    id: 'inner-journey',
    title: 'Journey Within: Navigating the Inner Universe',
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900&h=600&fit=crop',
    href: '',
  },
];

export const CaptionedCards: Story = {
  args: {
    variant: 'captionedCards',
    slides: captionedCardSlides,
    autoPlay: true,
    autoPlayInterval: 5000,
    showDots: true,
    showArrows: false,
    loop: true,
    cardsPerView: {
      desktop: 3,
      tablet: 2,
      mobile: 1,
    },
  },
};

// ============= Books Carousel =============

const bookSlides: BookSlide[] = [
  {
    id: 'holy-tirthankar',
    title: 'Holy Tirthankar',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
      alt: 'Holy Tirthankar book cover',
    },
    rating: {
      score: 5,
      count: 120,
    },
    description:
      'A beautifully illustrated coffee-table book by Daaji that blends ancient Jain teachings with Heartfulness meditation.',
    learnMoreUrl: '/books/holy-tirthankar',
    metadata: { author: 'Daaji' },
  },
  {
    id: 'power-of-paradox',
    title: 'The Power of Paradox',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
      alt: 'The Power of Paradox book cover',
    },
    rating: {
      score: 5,
      count: 95,
    },
    description:
      'Embracing Contradictions for spiritual growth and personal development.',
    learnMoreUrl: '/books/power-of-paradox',
    metadata: { author: 'Daaji' },
  },
  {
    id: 'spiritual-anatomy',
    title: 'Spiritual Anatomy',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
      alt: 'Spiritual Anatomy book cover',
    },
    rating: {
      score: 4,
      count: 87,
    },
    description:
      "The book explores our embodied existence, in both its physical and spiritual dimensions, to life's boundless potential.",
    learnMoreUrl: '/books/spiritual-anatomy',
    metadata: { author: 'Daaji' },
  },
  {
    id: 'wisdom-bridge',
    title: 'Wisdom Bridge',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop',
      alt: 'Wisdom Bridge book cover',
    },
    rating: {
      score: 3,
      count: 65,
    },
    description:
      'In this book, you will find a life that inspires your children, grandchildren and loved ones.',
    learnMoreUrl: '/books/wisdom-bridge',
    metadata: { author: 'Daaji' },
  },
  {
    id: 'designing-destiny',
    title: 'Designing Destiny',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop',
      alt: 'Designing Destiny book cover',
    },
    rating: {
      score: 4.5,
      count: 150,
    },
    description:
      'Learn how to design your own destiny through the practice of heartfulness meditation.',
    learnMoreUrl: '/books/designing-destiny',
    metadata: { author: 'Daaji' },
  },
  {
    id: 'authentic-yoga',
    title: 'The Authentic Yoga',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop',
      alt: 'The Authentic Yoga book cover',
    },
    rating: {
      score: 4,
      count: 78,
    },
    description:
      'Discover the authentic practice of yoga and meditation for modern times.',
    learnMoreUrl: '/books/authentic-yoga',
    metadata: { author: 'Daaji' },
  },
  {
    id: 'heartfulness-way',
    title: 'The Heartfulness Way',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
      alt: 'The Heartfulness Way book cover',
    },
    rating: {
      score: 5,
      count: 200,
    },
    description:
      'A comprehensive guide to Heartfulness meditation practices and principles.',
    learnMoreUrl: '/books/heartfulness-way',
    metadata: { author: 'Daaji' },
  },
  {
    id: 'meditation-for-life',
    title: 'Meditation for Life',
    coverImage: {
      src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
      alt: 'Meditation for Life book cover',
    },
    rating: {
      score: 4.5,
      count: 110,
    },
    description:
      'Transform your daily life through the practice of meditation and mindfulness.',
    learnMoreUrl: '/books/meditation-for-life',
    metadata: { author: 'Daaji' },
  },
];

export const Books: Story = {
  args: {
    variant: 'books',
    slides: bookSlides,
    autoPlay: false,
    showDots: false,
    showArrows: true,
    spaceBetween: 20,
    loop: false,
    cardsPerView: {
      desktop: 4,
      tablet: 2,
      mobile: 1,
    },
  },
};

// ============= Event Split Hero Carousel =============

const eventSplitHeroSlides: EventSplitHeroSlide[] = [
  {
    id: 'basant-2026',
    title: 'Basant Bhandara Celebration 2026',
    batches: [
      {
        id: 'batch1',
        label: 'Batch 1',
        dateRange: '22-24 January 2026',
      },
      {
        id: 'batch2',
        label: 'Batch 2',
        dateRange: '01-03 February 2026',
      },
    ],
    venue: {
      name: 'Kanha Shanti Vanam',
      region: 'Telangana',
      mapUrl: 'https://maps.google.com',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
        alt: 'Crowd gathering at Basant Bhandara celebration',
        priority: true,
      },
      {
        src: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&h=600&fit=crop',
        alt: 'Stage setup at the event venue',
        priority: false,
      },
    ],
    cta: {
      primary: {
        label: 'Register Now',
        url: '/register?event=basant-2026',
      },
      secondary: {
        label: 'Know More',
        url: '/events/basant-2026',
      },
    },
  },
  {
    id: 'shahjahanpur-2026',
    title: 'Extended Basant celebrations at Shahjahanpur Ashram',
    batches: [
      {
        id: 'batch1',
        label: 'Batch 1',
        dateRange: '12-14 February 2026',
      },
      {
        id: 'batch2',
        label: 'Batch 2',
        dateRange: '16-18 February 2026',
      },
      {
        id: 'batch3',
        label: 'Batch 3',
        dateRange: '20-22 February 2026',
      },
      {
        id: 'batch4',
        label: 'Batch 4',
        dateRange: '24-26 February 2026',
      },
      {
        id: 'batch5',
        label: 'Batch 5',
        dateRange: '28 February - 02 March 2026',
      },
    ],
    venue: {
      name: 'Shahjahanpur',
      region: 'Uttar Pradesh',
      mapUrl: 'https://maps.google.com',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1544306094-e2dcf9479da3?w=800&h=600&fit=crop',
        alt: 'Beautiful ashram architecture with dome',
        priority: true,
      },
    ],
    cta: {
      primary: {
        label: 'Register Now',
        url: '/register?event=shahjahanpur-2026',
      },
      secondary: {
        label: 'Know More',
        url: '/events/shahjahanpur-2026',
      },
    },
  },
  {
    id: 'global-wellness-2026',
    title: 'Global Wellness Retreat 2026',
    batches: [
      {
        id: 'batch1',
        label: 'Batch 1',
        dateRange: '05-08 March 2026',
      },
      {
        id: 'batch2',
        label: 'Batch 2',
        dateRange: '12-15 March 2026',
      },
    ],
    venue: {
      name: 'Kanha Shanti Vanam',
      region: 'Hyderabad',
      mapUrl: 'https://maps.google.com',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=800&h=600&fit=crop',
        alt: 'Retreat participants practicing meditation outdoors',
        priority: true,
      },
      {
        src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&h=600&fit=crop',
        alt: 'Lavish wellness retreat facilities',
      },
    ],
    cta: {
      primary: {
        label: 'Reserve Your Spot',
        url: '/register?event=global-wellness-2026',
      },
      secondary: {
        label: 'View Itinerary',
        url: '/events/global-wellness-2026',
      },
    },
  },
  {
    id: 'youth-summit-2026',
    title: 'Heartfulness Youth Leadership Summit',
    batches: [
      {
        id: 'batch1',
        label: 'Leadership Cohort',
        dateRange: '18-20 April 2026',
      },
      {
        id: 'batch2',
        label: 'Innovation Cohort',
        dateRange: '25-27 April 2026',
      },
      {
        id: 'batch3',
        label: 'Impact Cohort',
        dateRange: '02-04 May 2026',
      },
    ],
    venue: {
      name: 'Heartfulness Headquarters',
      region: 'Hyderabad',
      mapUrl: 'https://maps.google.com',
    },
    images: [
      {
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&h=600&fit=crop',
        alt: 'Youth leaders celebrating at a summit',
        priority: true,
      },
    ],
    cta: {
      primary: {
        label: 'Apply Now',
        url: '/register?event=youth-summit-2026',
      },
      secondary: {
        label: 'Program Details',
        url: '/events/youth-summit-2026',
      },
    },
  },
];

export const EventSplitHero: Story = {
  args: {
    variant: 'eventSplitHero',
    slides: eventSplitHeroSlides,
    autoPlay: false,
    showDots: true,
    showArrows: true,
    loop: true,
  },
};

// ============= Demo with All Features =============

export const Demo: Story = {
  args: {
    variant: 'hero',
    slides: heroSlides,
    autoPlay: false,
    autoPlayInterval: 5000,
    showDots: true,
    showArrows: true,
    arrowsPosition: 'inside',
    slidesPerView: 1,
    spaceBetween: 0,
    loop: true,
  },
};
