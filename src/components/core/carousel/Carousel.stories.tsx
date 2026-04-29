/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Meta, StoryObj } from '@storybook/react';
import { HFNCarousel } from './index';
import type {
  BannerHeroSlide,
  CaptionedCardSlide,
  CommunityTestimonialSlide,
  EventHeroSlide,
  GenericCardSlide,
  ImpactCardSlide,
  ImageGallerySlide,
  OverlayInfoSlide,
  PlayerTestimonialSlide,
  ProductGridSlide,
  SplitHeroSlide,
  SplitShowcaseSlide,
  TestimonialSlide,
} from './index';
import { EventCard } from '@/components/blocks/card/EventCard';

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
        'bannerHero',
        'eventHero',
        'generic',
        'testimonial',
        'imageGallery',
        'productGrid',
        'split',
        'overlayInfo',
        'splitHero',
        'captionedCard',
        'impactCard',
        'communityTestimonial',
        'playerTestimonial',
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
    sectionTitle: {
      control: 'text',
      description: 'Section title for impactCard variant',
    },
    backgroundImage: {
      control: 'text',
      description: 'Background image URL for playerTestimonial variant',
    },
    sectionTitleText: {
      control: 'text',
      description: 'Section title text for playerTestimonial variant',
    },
    backgroundColorClassName: {
      control: 'text',
      description:
        'Background color class for generic variant (e.g. hfn-bg-blue-P50, hfn-bg-background-light)',
    },
    cardsToShow: {
      control: { type: 'select' },
      options: [4, 3, 2],
      description:
        'Generic variant only: number of cards to show (4, 3, or 2). Default 4.',
    },
    displayAvatar: {
      control: 'boolean',
      description:
        'Displays the avatar in the community testimonial carousel, based on the boolean.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof HFNCarousel>;

// ============= Hero Carousel =============

const bannerHeroSlides: BannerHeroSlide[] = [
  {
    id: 1,
    title: 'Tiny Drops Make a Mighty Ocean',
    subtitle: '',
    description:
      'Like drops in an ocean, your daily kindness builds a sea of hope and change with Heartfulness.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/tiny_drop_might_ocean_feaatured_banner_948a853e3a.png',
    // backgroundColor is dynamically extracted from the image
    buttons: [
      {
        label: 'Know More',
        variant: 'solid',
        color: 'primary',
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
      'https://primary-assets.staging.heartfulness.org/donation-assets/20240213_ADV_7276_4_994ec1cbc4.png',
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
      'https://primary-assets.staging.heartfulness.org/donation-assets/Donate_1500_a_Month_e216691bcf.png',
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

const bannerHeroPreset: Story['args'] = {
  variant: 'bannerHero',
  slides: bannerHeroSlides,
  autoPlay: true,
  autoPlayInterval: 5000,
  showDots: true,
  showArrows: true,
  arrowsPosition: 'inside',
  loop: true,
};

const splitHeroSlides: SplitHeroSlide[] = [
  {
    id: 1,
    title: 'Where Passion Meets Precision',
    description:
      'Crafting Champions Through Discipline, Heartfulness, and World-Class Badminton Training.',
    primaryAction: {
      label: 'Know More',
      href: '/about-us/hisa-at-kanha',
    },
    secondaryAction: {
      label: 'Join us Now',
      href: '/join-us',
      showIcon: true,
    },
    image: {
      src: 'https://cdn-prod.heartfulness.org/ancillary-assets/banner_6_d744f12316_1b73a40f5a.png',
      alt: 'Athletes training at the Heartfulness International Sports Academy badminton courts',
      position: 'center top',
    },
  },
  {
    id: 2,
    title: 'Creating Champions of the Champions',
    description: 'Guiding Athletes and Performers to Win the World.',
    primaryAction: {
      label: 'Know More',
      href: '/about-us/hisa-at-kanha',
    },
    secondaryAction: {
      label: 'Join us Now',
      href: '/join-us',
      showIcon: true,
    },
    image: {
      src: 'https://cdn-prod.heartfulness.org/ancillary-assets/Website_Banner_927x556_f071dc2fc1.png',
      alt: 'Panoramic view of the HISA badminton training facility',
      position: 'center top',
    },
  },
  {
    id: 3,
    title: 'Shaping the Future of Cricket',
    description: 'Empowering Young Talent to Rise — One Boundary at a Time.',
    primaryAction: {
      label: 'Know More',
      href: '/about-us/hisa-at-kanha',
    },
    secondaryAction: {
      label: 'Join us Now',
      href: '/join-us',
      showIcon: true,
    },
    image: {
      src: 'https://cdn-prod.heartfulness.org/ancillary-assets/httpsdocs_google_comformsde1_FA_Ip_QL_Sf1_R_Yg_RCN_YB_9w4_Py_F3_B_T7_Usfia_Cc_D5_Usiu_QAO_569g_MZ_5vgviewform_7a2bb24509.png',
      alt: 'Young cricketers practising in the nets at HISA',
      position: 'center top',
    },
  },
];

const splitHeroPreset: Story['args'] = {
  variant: 'splitHero',
  slides: splitHeroSlides,
  autoPlay: true,
  autoPlayInterval: 6000,
  showDots: true,
  showArrows: true,
  loop: true,
};

// ============= Event Hero Carousel =============

const eventHeroSlides: EventHeroSlide[] = [
  {
    id: 1,
    title: 'The 3rd International Conference on Health and Wellbeing – 2025',
    date: 'October 10-12, 2025',
    location: 'Kanha Shanti Vanam, Hyderabad, India',
    image: 'https://heartfulness.org/in-en/celebrations/Bhandara2.png',

    buttonProps: {
      buttonLabel: 'Register Now',
      onButtonClick: () => {},
      variant: 'solid',
      color: 'primary',
      disabled: false,
    },
  },
  {
    id: 2,
    title: 'Heartfulness Meditation Retreat 2025',
    date: 'November 15-17, 2025',
    location: 'Kanha Shanti Vanam, Hyderabad, India',
    image: 'https://heartfulness.org/in-en/celebrations/Bhandara2.png',
    buttonProps: {
      buttonLabel: 'Register Now',
      onButtonClick: () => {},
      variant: 'solid',
      color: 'primary',
      disabled: false,
    },
  },
  {
    id: 3,
    title: 'Youth Leadership Summit 2025',
    date: 'December 5-7, 2025',
    location: 'Kanha Shanti Vanam, Hyderabad, India',
    image: 'https://heartfulness.org/in-en/celebrations/Bhandara2.png',
    buttonProps: {
      buttonLabel: 'Register Now',
      onButtonClick: () => {},
      variant: 'solid',
      color: 'primary',
      disabled: true,
    },
  },
];

const eventHeroPreset: Story['args'] = {
  variant: 'eventHero',
  slides: eventHeroSlides,
  autoPlay: true,
  autoPlayInterval: 6000,
  showDots: true,
  showArrows: true,
  loop: true,
};

// ============= Generic Cards Carousel =============

const genericSlides: GenericCardSlide[] = [
  {
    id: 1,
    content: (
      <EventCard
        status="registration-open"
        dateTime="Jan 22 - Feb 3, 2026 - 6:30 AM - 6:00 PM"
        price="Free"
        isOpenForAll
        title="153rd Birth Anniversary of Pujya Shri Lalaji Maharaj - 2026"
        organizer="Heartfulness"
        location="Kanha Shanti Vanam - 2.5 km away"
        languages="English, Hindi, Telugu"
        tags={['Spiritual Observance', 'In-Person']}
        attendees={[
          { fallbackText: 'A' },
          { fallbackText: 'B' },
          { fallbackText: 'C' },
          { fallbackText: 'D' },
        ]}
        attendeeCount={12540}
        buttonLabel="Register"
        buttonOnClick={() => {}}
        imageSrc="https://heartfulness.org/in-en/celebrations/Bhandara2.png"
        width="100%"
      />
    ),
  },
  {
    id: 2,
    content: (
      <EventCard
        status="registration-open"
        dateTime="Feb 10 - Feb 12, 2026 - 9:00 AM - 5:00 PM"
        price="₹ 2250"
        title="Neuro Rhythms 2026"
        organizer="Tranquil Waters Retreat"
        location="Heartfulness Meditation Center, Tiruvallur - 2.5 km away"
        languages="English"
        tags={['Youth', 'In-Person']}
        attendees={[
          { fallbackText: 'A' },
          { fallbackText: 'B' },
          { fallbackText: 'C' },
          { fallbackText: 'D' },
        ]}
        attendeeCount={1254}
        buttonLabel="Register"
        buttonOnClick={() => {}}
        imageSrc="https://heartfulness.org/in-en/celebrations/Bhandara2.png"
        width="100%"
      />
    ),
  },
  {
    id: 3,
    content: (
      <EventCard
        status="coming-soon"
        dateTime="Mar 1 - Mar 5, 2026 - 10:00 AM - 4:00 PM"
        price="₹ 400"
        title="Heartful Adizes Leadership Foundations"
        organizer="Tranquil Waters Retreat"
        location="Kanha Shanti Vanam - 2.5 km away"
        languages="English"
        tags={['Trainings', 'In-Person']}
        buttonLabel="View Details"
        buttonOnClick={() => {}}
        imageSrc="https://heartfulness.org/in-en/celebrations/Bhandara2.png"
        width="100%"
      />
    ),
  },
  {
    id: 4,
    content: (
      <EventCard
        status="coming-soon"
        dateTime="Jan 16 - Jan 18, 2026 - 9:00 AM - 6:00 PM"
        price="₹ 600"
        title="Heartfulness Retreat 16th January - 18th January 2026"
        organizer="Tranquil Waters Retreat"
        location="Kanha Shanti Vanam - 2.5 km away"
        languages="English"
        tags={['Workshops & Retreats', 'In-Person']}
        buttonLabel="View Details"
        buttonOnClick={() => {}}
        imageSrc="https://heartfulness.org/in-en/celebrations/Bhandara2.png"
        width="100%"
      />
    ),
  },
  {
    id: 5,
    content: (
      <EventCard
        status="registration-open"
        dateTime="Jan 22 - Feb 3, 2026 - 6:30 AM - 6:00 PM"
        price="Free"
        isOpenForAll
        title="153rd Birth Anniversary of Pujya Shri Lalaji Maharaj - 2026"
        organizer="Heartfulness"
        location="Kanha Shanti Vanam - 2.5 km away"
        languages="English, Hindi, Telugu"
        tags={['Spiritual Observance', 'In-Person']}
        attendees={[
          { fallbackText: 'A' },
          { fallbackText: 'B' },
          { fallbackText: 'C' },
          { fallbackText: 'D' },
        ]}
        attendeeCount={12540}
        buttonLabel="Register"
        buttonOnClick={() => {}}
        imageSrc="https://heartfulness.org/in-en/celebrations/Bhandara2.png"
        width="100%"
      />
    ),
  },
  {
    id: 6,
    content: (
      <EventCard
        status="registration-open"
        dateTime="Feb 10 - Feb 12, 2026 - 9:00 AM - 5:00 PM"
        price="₹ 2250"
        title="Neuro Rhythms 2026"
        organizer="Tranquil Waters Retreat"
        location="Heartfulness Meditation Center, Tiruvallur - 2.5 km away"
        languages="English"
        tags={['Youth', 'In-Person']}
        attendees={[
          { fallbackText: 'A' },
          { fallbackText: 'B' },
          { fallbackText: 'C' },
          { fallbackText: 'D' },
        ]}
        attendeeCount={1254}
        buttonLabel="Register"
        buttonOnClick={() => {}}
        imageSrc="https://heartfulness.org/in-en/celebrations/Bhandara2.png"
        width="100%"
      />
    ),
  },
  {
    id: 7,
    content: (
      <EventCard
        status="coming-soon"
        dateTime="Mar 1 - Mar 5, 2026 - 10:00 AM - 4:00 PM"
        price="₹ 400"
        title="Heartful Adizes Leadership Foundations"
        organizer="Tranquil Waters Retreat"
        location="Kanha Shanti Vanam - 2.5 km away"
        languages="English"
        tags={['Trainings', 'In-Person']}
        buttonLabel="View Details"
        buttonOnClick={() => {}}
        imageSrc="https://heartfulness.org/in-en/celebrations/Bhandara2.png"
        width="100%"
      />
    ),
  },
  {
    id: 8,
    content: (
      <EventCard
        status="coming-soon"
        dateTime="Jan 16 - Jan 18, 2026 - 9:00 AM - 6:00 PM"
        price="₹ 600"
        title="Heartfulness Retreat 16th January - 18th January 2026"
        organizer="Tranquil Waters Retreat"
        location="Kanha Shanti Vanam - 2.5 km away"
        languages="English"
        tags={['Workshops & Retreats', 'In-Person']}
        buttonLabel="View Details"
        buttonOnClick={() => {}}
        imageSrc="https://heartfulness.org/in-en/celebrations/Bhandara2.png"
        width="100%"
      />
    ),
  },
];

const genericPreset: Story['args'] = {
  variant: 'generic',
  slides: genericSlides,
  showDots: true,
  showArrows: true,
  loop: true,
  cardsToShow: 3,
  backgroundColorClassName: 'hfn-bg-background-light',
};

// ============= Research Hero Carousel =============

const researchHeroBackground =
  'https://primary-assets.staging.heartfulness.org/donation-assets/1214_X_619_Featured_Banner_75ddc17d4d.png';

const overlayInfoSlides: OverlayInfoSlide[] = [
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

const overlayInfoPreset: Story['args'] = {
  variant: 'overlayInfo',
  slides: overlayInfoSlides,
  autoPlay: true,
  showDots: true,
  showArrows: false,
  loop: true,
};

// ============= Testimonial Carousel =============

const testimonialSlides: TestimonialSlide[] = [
  {
    id: 1,
    title: 'The Heartfulness Way Book 2',
    author: 'Philip Goldberg, Author of American Veda and Roaming Free',
    description:
      'Kamlesh Patel, known as Daaji, has a unique way of illuminating the transforming insights in ways that both novices and experienced meditators will find valuable. ',
    image:
      'https://primary-assets.heartfulness.org/strapi-assets/The_Heartfulness_Way_2_cover_front_4_d3f4fda213_55138ad1b1.png',
  },
  {
    id: 2,
    title: 'Designing Destiny',
    author: 'Dr. Jane Smith, Meditation Practitioner',
    description:
      'This transformative book has changed my perspective on meditation and personal growth. The practical wisdom shared by Daaji is invaluable for anyone on a spiritual journey.',
    image:
      'https://primary-assets.heartfulness.org/strapi-assets/Tirthankars_64069f4518_c7cf17cd52.png',
  },
  {
    id: 3,
    title: 'Spiritual Anatomy',
    author: 'Prof. Michael Chen, Yoga Instructor',
    description:
      'A profound exploration of the human spiritual experience. This book bridges ancient wisdom with modern understanding in a way that is both accessible and deeply meaningful.',
    image:
      'https://primary-assets.heartfulness.org/strapi-assets/POP_Wrapper_0bedbc1bf3.png',
  },
];

const testimonialPreset: Story['args'] = {
  variant: 'testimonial',
  slides: testimonialSlides,
  autoPlay: true,
  autoPlayInterval: 7000,
  showDots: true,
  showArrows: false,
  arrowsPosition: 'inside',
  loop: true,
};

// ============= Image Gallery Carousel =============

const imageGallerySlides: ImageGallerySlide[] = [
  {
    id: 1,
    image:
      'https://cdn-prod.heartfulness.org/ancillary-assets/4_1_c55f4d3c38.png',
    caption: 'Creating Champions of the Champions - Badminton Training',
  },
  {
    id: 2,
    image:
      'https://cdn-prod.heartfulness.org/ancillary-assets/with_med_hall_highlighted_2_44ce35a2c6.jpg',
    caption: 'Guiding Athletes and Performers to Win the World',
  },
  {
    id: 3,
    image:
      'https://cdn-prod.heartfulness.org/ancillary-assets/4_1_c55f4d3c38.png',
    caption: 'Professional Sports Training Facilities',
  },
  {
    id: 4,
    image:
      'https://cdn-prod.heartfulness.org/ancillary-assets/with_med_hall_highlighted_2_44ce35a2c6.jpg',
    caption: 'Team Building and Collaboration',
  },
];

const imageGalleryPreset: Story['args'] = {
  variant: 'imageGallery',
  slides: imageGallerySlides,
  autoPlay: true,
  autoPlayInterval: 4000,
  showDots: true,
  showArrows: true,
  arrowsPosition: 'inside',
  loop: true,
};

// ============= Captioned Cards Carousel =============

const captionedCardSlides: CaptionedCardSlide[] = [
  {
    id: 'diwali-awakening',
    title: "The Light of Consciousness: Diwali's Spiritual Awakening",
    image:
      'https://cdn-prod-static.heartfulness.org/daaji_gallery_11_0688d19e95.jpg',
    href: '',
  },
  {
    id: 'purpose-of-existence',
    title: 'Exploring the Purpose of Our Existence',
    image:
      'https://cdn-prod-static.heartfulness.org/daaji_gallery_10_5ce9bac594.jpg',
    href: '',
  },
  {
    id: 'inner-journey',
    title: 'Journey Within: Navigating the Inner Universe',
    image:
      'https://cdn-prod-static.heartfulness.org/daaji_gallery_14_c70e21d20d.jpg',
    href: '',
  },
  {
    id: 'purpose-of-existence',
    title: 'Exploring the Purpose of Our Existence',
    image:
      'https://cdn-prod-static.heartfulness.org/daaji_gallery_10_5ce9bac594.jpg',
    href: '',
  },
  {
    id: 'inner-journey',
    title: 'Journey Within: Navigating the Inner Universe',
    image:
      'https://cdn-prod-static.heartfulness.org/daaji_gallery_10_5ce9bac594.jpg',
    href: '',
  },
];

const captionedCardPreset: Story['args'] = {
  variant: 'captionedCard',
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
};

// ============= Books Carousel =============

const productGridSlides: ProductGridSlide[] = [
  {
    id: 'holy-tirthankar',
    title: 'Holy Tirthankar',
    coverImage: {
      src: 'https://primary-assets.heartfulness.org/strapi-assets/Tirthankars_64069f4518_c7cf17cd52.png',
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
      src: 'https://primary-assets.heartfulness.org/strapi-assets/POP_Wrapper_0bedbc1bf3.png',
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
      src: 'https://primary-assets.heartfulness.org/strapi-assets/Spiritual_Anatomy_Revised_1_56860668a1_6bf90e496d.png',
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
      src: 'https://primary-assets.heartfulness.org/strapi-assets/TWB_HB_Cover_Spread_b4d8219f61.png',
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
      src: 'https://primary-assets.heartfulness.org/strapi-assets/DD_US_version_ddf05b199e.jpg',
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
      src: 'https://primary-assets.heartfulness.org/strapi-assets/Daaji_JP_THW_080218_lowres_7029ee058d_ceb3bc8537.png',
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
      src: 'https://primary-assets.heartfulness.org/strapi-assets/Daaji_JP_THW_080218_lowres_7029ee058d_ceb3bc8537.png',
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
      src: 'https://primary-assets.heartfulness.org/strapi-assets/Daaji_JP_THW_080218_lowres_7029ee058d_ceb3bc8537.png',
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

const productGridPreset: Story['args'] = {
  variant: 'productGrid',
  slides: productGridSlides,
  autoPlay: false,
  showDots: false,
  showArrows: true,
  spaceBetween: 20,
  loop: false,
  cardsPerView: {
    desktop: 3,
    tablet: 2,
    mobile: 1,
  },
};

// ============= Event Split Hero Carousel =============

const splitShowcaseSlides: SplitShowcaseSlide[] = [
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
        src: 'https://primary-assets.staging.heartfulness.org/donation-assets/tiny_drop_might_ocean_feaatured_banner_948a853e3a.png',
        alt: 'Crowd gathering at Basant Bhandara celebration',
        priority: true,
      },
      {
        src: 'https://primary-assets.staging.heartfulness.org/donation-assets/Donate_1500_a_Month_e216691bcf.png',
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
        src: 'https://primary-assets.staging.heartfulness.org/donation-assets/Donate_1500_a_Month_e216691bcf.png',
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
        src: 'https://primary-assets.staging.heartfulness.org/donation-assets/Donate_1500_a_Month_e216691bcf.png',
        alt: 'Retreat participants practicing meditation outdoors',
        priority: true,
      },
      {
        src: 'https://primary-assets.staging.heartfulness.org/donation-assets/Donate_1500_a_Month_e216691bcf.png',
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
        src: 'https://primary-assets.staging.heartfulness.org/donation-assets/Donate_1500_a_Month_e216691bcf.png',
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

const splitPreset: Story['args'] = {
  variant: 'split',
  slides: splitShowcaseSlides,
  autoPlay: false,
  showDots: true,
  showArrows: true,
  loop: true,
};

// ============= Impact Cards Carousel =============

const impactCardSlides: ImpactCardSlide[] = [
  {
    id: 'education',
    title: 'Bring Education to All',
    description:
      'Heartfulness is dedicated to making education accessible to everyone, regardless of background or privilege. Even the smallest daily contribution can help expand these initiatives and change lives.',
    image:
      'https://cdn-prod-static.heartfulness.org/daaji_gallery_6_1a9bf9d300.jpg',
    imageAlt: 'Bring Education to All',
  },
  {
    id: 'greener-planet',
    title: 'Create a Greener Planet',
    description:
      'Kanha Shanti Vanam, once barren land, now thrives with over 80,000 trees, forming a vibrant ecosystem. Imagine the impact of your contribution—turning more dry lands into lush green forests.',
    image:
      'https://cdn-prod-static.heartfulness.org/daaji_gallery_11_0688d19e95.jpg',
    imageAlt: 'Create a Greener Planet',
  },
  {
    id: 'meditation-centers',
    title: 'Expand Meditation Centers',
    description:
      'More meditation centers worldwide mean more people gaining access to Heartfulness meditation with certified trainers. Your small contribution can help make this vision a reality, bringing peace and calmness to more people.',
    image:
      'https://cdn-prod-static.heartfulness.org/daaji_gallery_6_1a9bf9d300.jpg',
    imageAlt: 'Expand Meditation Centers',
  },
  {
    id: 'healthcare',
    title: 'Support Healthcare Initiatives',
    description:
      'Heartfulness healthcare programs provide medical support to underserved communities. Your contribution helps bring quality healthcare to those who need it most.',
    image:
      'https://cdn-prod-static.heartfulness.org/daaji_gallery_11_0688d19e95.jpg',
    imageAlt: 'Support Healthcare Initiatives',
  },
  {
    id: 'youth-programs',
    title: 'Empower Youth Programs',
    description:
      'Youth development programs create opportunities for young people to grow, learn, and contribute to society. Help us expand these transformative programs.',
    image:
      'https://cdn-prod-static.heartfulness.org/daaji_gallery_6_1a9bf9d300.jpg',
    imageAlt: 'Empower Youth Programs',
  },
  {
    id: 'community-support',
    title: 'Strengthen Community Support',
    description:
      'Community support initiatives bring people together and create lasting positive change. Your contribution helps build stronger, more connected communities.',
    image:
      'https://cdn-prod-static.heartfulness.org/daaji_gallery_11_0688d19e95.jpg',
    imageAlt: 'Strengthen Community Support',
  },
];

const impactCardPreset: Story['args'] = {
  variant: 'impactCard',
  slides: impactCardSlides,
  sectionTitle: 'The Changes You Can Make Every Day',
  autoPlay: false,
  showDots: false,
  showArrows: true,
  loop: true,
  cardsPerView: {
    desktop: 3,
    tablet: 2,
    mobile: 1,
  },
};

// ============= Community Testimonials Carousel =============

const communityTestimonialSlides: CommunityTestimonialSlide[] = [
  {
    id: 'dhilipan',
    quote:
      "I've seen the positive effects of meditation on my students and my own family. This campaign is a fantastic opportunity to extend these benefits to more people. Your donation will help provide access to meditation resources and workshops, making a real difference in many lives.",
    authorName: 'Dhilipan Gruz',
    authorImage:
      'https://primary-assets.staging.heartfulness.org/donation-assets/user1_5fb21020de.png',
    authorImageAlt: 'Dhilipan Gruz',
  },
  {
    id: 'manikandan',
    quote:
      "Meditation has been a source of creativity and inspiration in my life. By donating to this campaign, you're helping others discover this powerful tool for unlocking their own potential. It's a beautiful way to support the growth and expression of individuals everywhere",
    authorName: 'Manikandan',
    authorImage:
      'https://primary-assets.staging.heartfulness.org/donation-assets/user1_5fb21020de.png',
    authorImageAlt: 'Manikandan',
  },
  {
    id: 'jayabalan',
    quote:
      "Donating to this campaign was one of the best decisions I've made. This helps individuals find inner peace but also fosters a sense of community. I've seen firsthand how meditation can transform lives, and it's incredible to support a cause that makes such a positive impact.",
    authorName: 'Jayabalan',
    authorImage:
      'https://primary-assets.staging.heartfulness.org/donation-assets/user1_5fb21020de.png',
    authorImageAlt: 'Jayabalan',
  },
  {
    id: 'priyanka',
    quote:
      'As a student juggling multiple responsibilities, meditation has been a lifesaver. It helps me stay centered and manage my anxiety. Contributing to this campaign means more students can discover these benefits and thrive both academically and personally.',
    authorName: 'Priyanka',
    authorImage:
      'https://primary-assets.staging.heartfulness.org/donation-assets/user1_5fb21020de.png',
    authorImageAlt: 'Priyanka',
  },
];

const communityTestimonialPreset: Story['args'] = {
  variant: 'communityTestimonial',
  slides: communityTestimonialSlides,
  sectionTitle: 'Join a Community of Changemakers',
  autoPlay: false,
  showDots: true,
  showArrows: false,
  loop: true,
  displayAvatar: true,
};

// ============= Player Testimonials Carousel =============

const playerTestimonialSlides: PlayerTestimonialSlide[] = [
  {
    id: 'saina-nehwal',
    testimonial:
      "Gopi sir always advises to keep pushing and keep on working. And when you are out for matches or tournaments, it's the most important advice you get from your coach. Gopi sir pays attention to even minor things and I'm learning technical tricks from the best.",
    playerName: 'SAINA NEHWAL',
    playerRole: 'Badminton Player',
    playerImage:
      'https://cdn-prod.heartfulness.org/ancillary-assets/SAINA_NEHWAL_0f47356f91.png',
    playerImageAlt: 'SAINA NEHWAL',
  },
  {
    id: 'n-sikki-reddy',
    testimonial:
      'Training under Gopi sir has been a transformative experience. His attention to detail and relentless pursuit of excellence pushes me to be better every single day. The technical insights he provides are invaluable.',
    playerName: 'N. SIKKI REDDY',
    playerRole: 'Badminton Player',
    playerImage:
      'https://cdn-prod.heartfulness.org/ancillary-assets/N_SIKKI_REDDY_0913bd70cc.jpg',
    playerImageAlt: 'N. SIKKI REDDY',
  },
  {
    id: 'manashi-joshi',
    testimonial:
      'The guidance and support from Gopi sir has been instrumental in my growth as an athlete. His coaching methodology and focus on mental strength alongside physical training makes all the difference.',
    playerName: 'MANASHI JOSHI',
    playerRole: 'Badminton Player',
    playerImage:
      'https://cdn-prod.heartfulness.org/ancillary-assets/MANASHI_JOSHI_2_fcd59d8f65.jpg',
    playerImageAlt: 'MANASHI JOSHI',
  },
  {
    id: 'parupalli-kashyap',
    testimonial:
      "Working with Gopi sir has taught me the importance of discipline and dedication. His approach to training goes beyond just technique - it's about building character and resilience.",
    playerName: 'PARUPALLI KASHYAP',
    playerRole: 'Badminton Player',
    playerImage:
      'https://cdn-prod.heartfulness.org/ancillary-assets/manashi_joshi_b75ef087f0_2ee56c75d7.png',
    playerImageAlt: 'PARUPALLI KASHYAP',
  },
  {
    id: 'pranav-chopra',
    testimonial:
      "Gopi sir's coaching has been a game-changer for me. His ability to identify weaknesses and work on them systematically has improved my game tremendously. The focus on fundamentals is what sets great coaches apart.",
    playerName: 'PRANAV CHOPRA',
    playerRole: 'Badminton Player',
    playerImage:
      'https://cdn-prod.heartfulness.org/ancillary-assets/SAINA_NEHWAL_0f47356f91.png',
    playerImageAlt: 'PRANAV CHOPRA',
  },
];

const playerTestimonialPreset: Story['args'] = {
  variant: 'playerTestimonial',
  slides: playerTestimonialSlides,
  backgroundImage: 'https://sports.heartfulness.org/gopichand1.png',
  sectionTitleText: 'Player Testimonials',
  autoPlay: true,
  autoPlayInterval: 5000,
  showDots: true,
  showArrows: false,
  loop: true,
};

// ============= Demo with All Features =============

const variantPresets: Record<string, Story['args']> = {
  bannerHero: bannerHeroPreset,
  eventHero: eventHeroPreset,
  generic: genericPreset,
  splitHero: splitHeroPreset,
  overlayInfo: overlayInfoPreset,
  testimonial: testimonialPreset,
  imageGallery: imageGalleryPreset,
  captionedCard: captionedCardPreset,
  productGrid: productGridPreset,
  split: splitPreset,
  impactCard: impactCardPreset,
  communityTestimonial: communityTestimonialPreset,
  playerTestimonial: playerTestimonialPreset,
};

export const Demo: Story = {
  args: {
    variant: bannerHeroPreset.variant,
    slides: bannerHeroPreset.slides,
    autoPlay: bannerHeroPreset.autoPlay,
    autoPlayInterval: bannerHeroPreset.autoPlayInterval,
    showDots: bannerHeroPreset.showDots,
    showArrows: bannerHeroPreset.showArrows,
    arrowsPosition: bannerHeroPreset.arrowsPosition,
    slidesPerView: bannerHeroPreset.slidesPerView ?? 1,
    spaceBetween: bannerHeroPreset.spaceBetween ?? 0,
    loop: bannerHeroPreset.loop,
  },
  render: (args) => {
    const variant = (args.variant as string) ?? 'bannerHero';
    const preset = variantPresets[variant] ?? variantPresets.bannerHero ?? {};
    const merged = {
      ...preset,
      ...args,
      slides: preset?.slides ?? args.slides ?? bannerHeroSlides,
    };
    return <HFNCarousel {...merged} />;
  },
};
