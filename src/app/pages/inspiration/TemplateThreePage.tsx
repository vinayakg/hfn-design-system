import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { TemplateThree } from '@/components/inspirations/template-three';
import { HFNButton } from '@/components/core/button';
import type {
  SplitHeroSlide,
  PlayerTestimonialSlide,
} from '@/components/core/carousel';

function TemplateThreePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preview = searchParams.get('preview') || null;

  const defaultHeaderMenuItems = [
    {
      id: 1,
      text: 'Home',
      url: '/',
    },
    {
      id: 2,
      text: 'About Us',
      url: '#',
      subItems: [
        {
          id: 21,
          text: 'Founders',
          url: '/about-us/founders',
        },
        {
          id: 22,
          text: 'Our Team',
          url: '/about-us/our-team',
        },
        {
          id: 23,
          text: 'Achievements',
          url: '/about-us/achievements',
        },
        {
          id: 24,
          text: 'Our Champions',
          url: '/about-us/our-champions',
        },
        {
          id: 25,
          text: 'HISA',
          url: '/about-us/hisa-at-kanha',
        },
      ],
    },
    {
      id: 3,
      text: 'Facilities',
      url: '#',
      subItems: [
        {
          id: 31,
          text: 'Badminton',
          url: '/facilities/badminton',
        },
        {
          id: 32,
          text: 'Cricket',
          url: '/facilities/cricket',
        },
        {
          id: 33,
          text: 'Gym',
          url: '/facilities/gym',
        },
        {
          id: 34,
          text: 'Swimming',
          url: '/facilities/swimming',
        },
        {
          id: 35,
          text: 'Squash',
          url: '/facilities/squash',
        },
        {
          id: 36,
          text: 'Athletics',
          url: '/facilities/athletics',
        },
      ],
    },
    {
      id: 4,
      text: 'Collaborations',
      url: '#',
      subItems: [
        {
          id: 41,
          text: 'Partners',
          url: '/collaborations/partners',
        },
        {
          id: 42,
          text: 'Sponsors',
          url: '/collaborations/sponsors',
        },
        {
          id: 43,
          text: 'Scholarship',
          url: '/collaborations/scholarship',
        },
        {
          id: 44,
          text: 'Corporate Social Responsibility',
          url: '/collaborations/corporate-social-responsibility',
        },
      ],
    },
    {
      id: 5,
      text: 'Events',
      url: '/events',
    },
    {
      id: 6,
      text: 'Media',
      url: '#',
      subItems: [
        {
          id: 61,
          text: 'Gallery',
          url: '/media/gallery',
        },
        {
          id: 62,
          text: 'News',
          url: '/media/news',
        },
      ],
    },
    {
      id: 7,
      text: 'Contact Us',
      url: '/contact-us',
    },
  ];

  const defaultHeroSlides: SplitHeroSlide[] = [
    {
      id: 1,
      title: 'From Skill to Glory',
      description: 'Heartfulness International Sports Academy',
      image: {
        src: 'https://cdn-prod.heartfulness.org/ancillary-assets/Website_Banner_927x556_f071dc2fc1.png',
        alt: 'From Skill to Glory',
      },
      primaryAction: {
        label: 'Know More',
        href: '/facilities/badminton',
      },
      secondaryAction: {
        label: 'Join us Now',
        href: '#',
        showIcon: true,
      },
    },
    {
      id: 2,
      title: 'Where Passion Meets Precision',
      description:
        'Crafting Champions Through Discipline, Heartfulness, and World-Class Badminton Training.',
      image: {
        src: 'https://cdn-prod.heartfulness.org/ancillary-assets/banner_6_d744f12316_1b73a40f5a.png',
        alt: 'Where Passion Meets Precision',
      },
      primaryAction: {
        label: 'Know More',
        href: '/facilities/badminton',
      },
      secondaryAction: {
        label: 'Join us Now',
        href: '#',
        showIcon: true,
      },
    },
    {
      id: 3,
      title: 'A Moment of Honor',
      description:
        'visit by the Former President of India. Inspiring Words, lasting impressions, a legacy of Leadership at Heartfulness International Sports Academy',
      image: {
        src: 'https://cdn-prod.heartfulness.org/ancillary-assets/Website_Banner_927x556_1_dfe14069e1.png',
        alt: 'A Moment of Honor',
      },
      primaryAction: {
        label: 'Know More',
        href: '/facilities/badminton',
      },
      secondaryAction: {
        label: 'Join us Now',
        href: '#',
        showIcon: true,
      },
    },
    {
      id: 4,
      title: 'Achievers Who Made Us Proud',
      description: 'HISA celebrates the wins of our achievers proudly.',
      image: {
        src: 'https://cdn-prod.heartfulness.org/ancillary-assets/banner_3_4542524da8_6d0d7dd570.png',
        alt: 'Achievers Who Made Us Proud',
      },
      primaryAction: {
        label: 'Know More',
        href: '/facilities/badminton',
      },
      secondaryAction: {
        label: 'Join us Now',
        href: '#',
        showIcon: true,
      },
    },
    {
      id: 5,
      title: 'State of the Art Sports Facility',
      description: 'Get Trained by Elite Highly Skilled Coaches',
      image: {
        src: 'https://cdn-prod.heartfulness.org/ancillary-assets/4_1_c55f4d3c38.png',
        alt: 'State of the Art Sports Facility',
      },
      primaryAction: {
        label: 'Know More',
        href: '/facilities/badminton',
      },
      secondaryAction: {
        label: 'Join us Now',
        href: '#',
        showIcon: true,
      },
    },
    {
      id: 6,
      title: 'Creating Champions of the Champions',
      description: 'Guiding Athletes and Performers to Win the World',
      image: {
        src: 'https://cdn-prod.heartfulness.org/ancillary-assets/5_1_8b265a5591.png',
        alt: 'Creating Champions of the Champions',
      },
      primaryAction: {
        label: 'Know More',
        href: '/facilities/badminton',
      },
      secondaryAction: {
        label: 'Join us Now',
        href: '#',
        showIcon: true,
      },
    },
    {
      id: 7,
      title: 'Shaping the Future of Cricket',
      description: 'Empowering Young Talent to Rise — One Boundary at a Time.',
      image: {
        src: 'https://cdn-prod.heartfulness.org/ancillary-assets/httpsdocs_google_comformsde1_FA_Ip_QL_Sf1_R_Yg_RCN_YB_9w4_Py_F3_B_T7_Usfia_Cc_D5_Usiu_QAO_569g_MZ_5vgviewform_7a2bb24509.png',
        alt: 'Shaping the Future of Cricket',
      },
      primaryAction: {
        label: 'Know More',
        href: '/facilities/badminton',
      },
      secondaryAction: {
        label: 'Join us Now',
        href: '#',
        showIcon: true,
      },
    },
    {
      id: 8,
      title: 'Make a Splash with Every Stroke',
      description:
        'Discover the joy of swimming with expert coaching, clean pools, and a safe, supportive environment for all ages.',
      image: {
        src: 'https://cdn-prod.heartfulness.org/ancillary-assets/Website_Banner_927x556_2_1070d78687.png',
        alt: 'Make a Splash with Every Stroke',
      },
      primaryAction: {
        label: 'Know More',
        href: '/facilities/badminton',
      },
      secondaryAction: {
        label: 'Join us Now',
        href: '#',
        showIcon: true,
      },
    },
  ];

  const defaultStatistics = [
    {
      id: 1,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/running_78c4a2bacc_58382194e0.png',
      value: '1998',
      label: 'THE INCEPTION YEAR',
      description: 'Training Champions for more than Twenty Years',
    },
    {
      id: 2,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/success_4945a38512_9f3e334ebf.png',
      value: '795',
      label: 'ACCOLADES',
      description: 'Won numerous prestigious National & International Titles',
    },
    {
      id: 3,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/coach_8cea36987e_d0b3548b4a.png',
      value: '25',
      label: 'COACHES & INSTRUCTORS',
      description: 'World-class coaches & instructors to learn from',
    },
    {
      id: 4,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/friendship_3cc70d4137_4572c59c8b.png',
      value: '995',
      label: 'PARTICIPATED',
      description: 'Participated in more than 900 competitions & tournaments',
    },
    {
      id: 5,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/donation_b255d925bb_40ccf29d87.png',
      value: '1195',
      label: 'SCHOLARSHIPS',
      description: 'Nearly 1200 Scholarships were awarded to the trainees',
    },
  ];

  const defaultFacilities = [
    {
      id: 1,
      title: 'BADMINTON (COACH-LED)',
      image:
        'https://cdn-prod.heartfulness.org/ancillary-assets/badminton_ba667154cf_892ab589c5_1c751ffd5b.webp',
      url: '/facilities/badminton',
    },
    {
      id: 2,
      title: 'CRICKET (COACH-LED)',
      image:
        'https://cdn-prod.heartfulness.org/ancillary-assets/cricket_facilities_4f54451d0a_b47e6f7bc8.webp',
      url: '/facilities/cricket',
    },
    {
      id: 3,
      title: 'GYM (COACH-LED)',
      image:
        'https://cdn-prod.heartfulness.org/ancillary-assets/gym_a37feee98b_f108c40d37_274c84847f.webp',
      url: '/facilities/gym',
    },
    {
      id: 4,
      title: 'SWIMMING (COACH-LED)',
      image:
        'https://cdn-prod.heartfulness.org/ancillary-assets/swim_f0856158f5_edd0f878eb_71178cddd8.webp',
      url: '/facilities/swimming',
    },
    {
      id: 5,
      title: 'SQUASH',
      image:
        'https://cdn-prod.heartfulness.org/ancillary-assets/squ_32aa3b6cf4_a194b15f68.png',
      url: '/facilities/squash',
    },
    {
      id: 6,
      title: 'ATHLETICS (COACH-LED)',
      image:
        'https://cdn-prod.heartfulness.org/ancillary-assets/Whats_App_Image_2025_05_30_at_12_34_03_4516a901fe_518eb88171.jpeg',
      url: '/facilities/athletics',
    },
  ];

  const defaultHisaInfo = {
    title:
      'Heartfulness International Sports Academy (HISA) at Kanha Shanti Vanam',
    subtitle: 'Where Sports Meet Inner Well-being',
    image:
      'https://cdn-prod.heartfulness.org/ancillary-assets/hisa_0c650f8a2e_0f0a7d4190.png',
    description: `
      <p>Located within the serene environment of Kanha Shanti Vanam, the world's largest meditation center and the global headquarters of Heartfulness Institute, the Heartfulness International Sports Academy (HISA) is a state-of-the-art facility promoting excellence in sports, fitness, and holistic wellness.</p>
      <p><strong>INAGURATED ON FEBRUARY 26, 2023</strong></p>
      <ul>
        <li>Shri Anurag Thakur – Union Minister for Information & Broadcasting and Youth Affairs & Sports, Govt. of India</li>
        <li>Shri Srinivas Goud – Minister for Sports & Youth Services, Govt. of Telangana</li>
        <li>Shri Pullela Gopichand – Renowned Indian Badminton Coach</li>
        <li>In the divine presence of Shri Kamlesh Patel 'Daaji' – Global Guide of Heartfulness Meditation</li>
      </ul>
    `,
    knowMoreUrl: '/about-us/hisa-at-kanha',
    facilities: [
      {
        icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/badminton_icon_88247b8b77_a6a5775385.png',
        title: '14 Badminton Courts – Among the largest in the world',
      },
      {
        icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/swimming_icon_ea80fee93b_1dc84e3e59.png',
        title: '25-Meter Swimming Pool – Temperature-controlled',
      },
      {
        icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/gym_icon_a9fc8c1a6d_14e14fb64f.png',
        title: 'Gym & Fitness Center – Fully equipped for all training needs',
      },
      {
        icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/squash_icon_43240e7d8f_ad875b57dd.png',
        title: 'Squash Courts',
      },
      {
        icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/table_tennis_icon_02b292dcfc_62a75487a8.png',
        title: 'Table Tennis & More – Additional facilities being added',
      },
    ],
  };

  const defaultEvents = [
    {
      id: 1,
      date: '23',
      day: 'WED',
      title:
        'BAI Circular-Yonex-Sunrise All India Sub Junior (U-13) Ranking Badminton Tournament 2024 at Dibrugarh, Assam',
      location: 'HYD',
      dateFull: '23 April 2025',
    },
    {
      id: 2,
      date: '22',
      day: 'TUE',
      title:
        'Yonex-Sunrise 36th Sub Junior National Badminton Championships 2025 at Chennai, Tamilnadu',
      location: 'HYD',
      dateFull: '22 April 2025',
    },
    {
      id: 3,
      date: '21',
      day: 'FRI',
      title:
        'YONEX-SUNRISE 79 TH SOUTH ZONE INTER STATE BADMINTON CHAMPIONSHIPS 2025 AT HYDERABAD, TELANGANA From 2nd September to 5th September, 2025',
      location: 'HYD',
      dateFull: '21 March 2025',
    },
    {
      id: 4,
      date: '19',
      day: 'WED',
      title:
        'BAI Circular for Yonex-Sunrise All India Sub Junior (U-15 & 17) Ranking Badminton Tournament 2024 at Jaipur from 19th to 21th March 2025',
      location: 'HYD',
      dateFull: '19 March 2025',
    },
  ];

  const defaultInternationalEvents = [
    {
      id: 1,
      date: '15',
      day: 'MON',
      title: 'BWF World Championships 2025 at Copenhagen, Denmark',
      location: 'CPH',
      dateFull: '15 August 2025',
    },
    {
      id: 2,
      date: '10',
      day: 'WED',
      title: 'All England Open Badminton Championships 2025 at Birmingham, UK',
      location: 'BIR',
      dateFull: '10 March 2025',
    },
    {
      id: 3,
      date: '05',
      day: 'FRI',
      title: 'Asian Games Badminton Championships 2025 at Tokyo, Japan',
      location: 'TYO',
      dateFull: '05 July 2025',
    },
  ];

  const defaultAccreditations = [
    {
      id: 1,
      logo: 'https://cdn-prod.heartfulness.org/ancillary-assets/bwf_cf53b38463_d1ee2d624c.png',
      name: 'BWF',
      description: 'Badminton World Federation',
    },
    {
      id: 2,
      logo: 'https://cdn-prod.heartfulness.org/ancillary-assets/BAC_logo_1baad1fe39_05f66ebda6.png',
      name: 'BAC',
      description: 'Badminton Asia Confederation',
    },
    {
      id: 3,
      logo: 'https://cdn-prod.heartfulness.org/ancillary-assets/BAI_logo_e4ac590396_6ae17ce6b1.png',
      name: 'BAI',
      description: 'Badminton Association of India',
    },
    {
      id: 4,
      logo: 'https://cdn-prod.heartfulness.org/ancillary-assets/bat_logo_936867939a_6815463aa2.png',
      name: 'BAT',
      description: 'Badminton Association of Telangana',
    },
    {
      id: 5,
      logo: 'https://cdn-prod.heartfulness.org/ancillary-assets/UNICEF_28179dec6f_991b81a487.png',
      name: 'UNICEF',
      description: '',
    },
    {
      id: 6,
      logo: 'https://cdn-prod.heartfulness.org/ancillary-assets/UN_11217b4fc3_e9bcff3a7f.png',
      name: 'United Nations',
      description: '',
    },
  ];

  const defaultPrinciples = [
    {
      id: 1,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/INCLUSION_66825a81bd_8492e18e87.png',
      title: 'INCLUSION',
      description:
        'Sport should be accessible to all who wish to participate and succeed',
    },
    {
      id: 2,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/OPPORTUNITY_c94385c65d_f8f829a137.png',
      title: 'OPPORTUNITY',
      description:
        'The transformation of the sports and society through accessible programs',
    },
    {
      id: 3,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/EMPOWERMENT_073fc44b07_f30d36eff0.png',
      title: 'EMPOWERMENT',
      description:
        'Build your character on excellence, respect and discipline through sports',
    },
    {
      id: 4,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/DEVELOPMENT_d2a833a7a0_952c4ce463.png',
      title: 'DEVELOPMENT',
      description:
        'Learn essential life transformation and self-discipline through sports',
    },
    {
      id: 5,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/COLLABORATION_a2b0671ffd_dd90619cb5.png',
      title: 'COLLABORATION',
      description:
        'Best results, methods & shared goals are achieved by working together',
    },
    {
      id: 6,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/ACHIEVEMENT_f8a2cf92e4_9dfc234d5e.png',
      title: 'ACHIEVEMENT',
      description:
        'Discover peak performance from the dedication to excellence',
    },
    {
      id: 7,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/RESPONSIBILITY_f57f8d888c_20cfbb4342.png',
      title: 'RESPONSIBILITY',
      description:
        'Be the catalyst, friendly, respectful, dedicated & serve with a difference',
    },
    {
      id: 8,
      icon: 'https://cdn-prod.heartfulness.org/ancillary-assets/COMMITMENT_9cc95d1e8c_1a5fed0cf6.png',
      title: 'COMMITMENT',
      description:
        'Drive a culture of transparency while upholding values of good governance',
    },
  ];

  const defaultTestimonials: PlayerTestimonialSlide[] = [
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
        'The training and guidance here has helped me achieve my goals and push beyond my limits.',
      playerName: 'N. SIKKI REDDY',
      playerRole: 'Badminton Player',
      playerImage:
        'https://cdn-prod.heartfulness.org/ancillary-assets/N_SIKKI_REDDY_0913bd70cc.jpg',
      playerImageAlt: 'N. SIKKI REDDY',
    },
    {
      id: 'manashi-joshi',
      testimonial:
        "Gopi sir always advises to keep pushing and working. When you are out for tournaments, it's the most important support you get from your coach.",
      playerName: 'MANASHI JOSHI',
      playerRole: 'Badminton Player',
      playerImage:
        'https://cdn-prod.heartfulness.org/ancillary-assets/MANASHI_JOSHI_2_fcd59d8f65.jpg',
      playerImageAlt: 'MANASHI JOSHI',
    },
    {
      id: 'n-sikki-reddy',
      testimonial:
        'The training and guidance here has helped me achieve my goals and push beyond my limits.',
      playerName: 'N. SIKKI REDDY',
      playerRole: 'Badminton Player',
      playerImage:
        'https://cdn-prod.heartfulness.org/ancillary-assets/N_SIKKI_REDDY_0913bd70cc.jpg',
      playerImageAlt: 'N. SIKKI REDDY',
    },
    {
      id: 'manashi-joshi',
      testimonial:
        "Gopi sir always advises to keep pushing and working. When you are out for tournaments, it's the most important support you get from your coach.",
      playerName: 'MANASHI JOSHI',
      playerRole: 'Badminton Player',
      playerImage:
        'https://cdn-prod.heartfulness.org/ancillary-assets/MANASHI_JOSHI_2_fcd59d8f65.jpg',
      playerImageAlt: 'MANASHI JOSHI',
    },
    {
      id: 'n-sikki-reddy',
      testimonial:
        'The training and guidance here has helped me achieve my goals and push beyond my limits.',
      playerName: 'N. SIKKI REDDY',
      playerRole: 'Badminton Player',
      playerImage:
        'https://cdn-prod.heartfulness.org/ancillary-assets/N_SIKKI_REDDY_0913bd70cc.jpg',
      playerImageAlt: 'N. SIKKI REDDY',
    },
    {
      id: 'manashi-joshi',
      testimonial:
        "Gopi sir always advises to keep pushing and working. When you are out for tournaments, it's the most important support you get from your coach.",
      playerName: 'MANASHI JOSHI',
      playerRole: 'Badminton Player',
      playerImage:
        'https://cdn-prod.heartfulness.org/ancillary-assets/MANASHI_JOSHI_2_fcd59d8f65.jpg',
      playerImageAlt: 'MANASHI JOSHI',
    },
  ];

  const defaultNews = [
    {
      id: 1,
      title: 'Gym Facilities for practitioners',
      date: '15 JAN',
      description:
        'Kanha Gym is equipped with world-class fitness facilities. Gym offers the options to workout plans, including weight training…',
      image:
        'https://cdn-prod.heartfulness.org/ancillary-assets/new_3_1b5df08b4a.png',
      readMoreUrl: '/media/news',
    },
    {
      id: 2,
      title: 'Kanha Sports Centre inaugurated',
      date: '7 JAN',
      description:
        'An Kanha Sports Centre at Kanha Shanti Vanam, established by the Ministry of Sports, Khelo India, FIT India…',
      image:
        'https://cdn-prod.heartfulness.org/ancillary-assets/news2_c5ff309f98_dd0bc99620.jpg',
      readMoreUrl: '/media/news',
    },
    {
      id: 3,
      title: 'Talent Identification, Physical Literacy key to',
      date: '6 JAN',
      description:
        "India's Chief National Badminton Coach Pullela Gopichand says…",
      image:
        'https://cdn-prod.heartfulness.org/ancillary-assets/Gopichand_2ebd3416fe.jpg',
      readMoreUrl: '/media/news',
    },
  ];

  const defaultFooterData = {
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=org.heartfulness',
    appStoreUrl: 'https://apps.apple.com/app/heartfulness/id123456789',
    copyRightText: `© ${new Date().getFullYear()} Heartfulness - All rights reserved`,
    termsLink: '/terms',
    privacyLink: '/privacy',
    footerLogo: {
      url: 'https://primary-assets.staging.heartfulness.org/donation-assets/hfn_logo_b3f020fef3.svg',
      width: 180,
      height: 50,
      alternativeText: 'Heartfulness Logo',
    },
    playStoreLogo: {
      url: 'https://cdn-prod.heartfulness.org/ancillary-assets/google_play_d9ec1d55bf_079ac7cdb9.png',
      width: 120,
      height: 40,
      alternativeText: 'Get it on Google Play',
    },
    appStoreLogo: {
      url: 'https://cdn-prod.heartfulness.org/ancillary-assets/ios_store_09d3653734_9a599af539.png',
      width: 120,
      height: 40,
      alternativeText: 'Download on the App Store',
    },
    footerMenus: [
      {
        title: 'Quick Links',
        menuItem: [
          {
            text: 'Home',
            url: '/',
          },
          {
            text: 'About us',
            url: '/about-us/founders',
          },
          {
            text: 'Facilities',
            url: '/facilities/badminton',
          },
          {
            text: 'Collaborations',
            url: '/collaborations',
          },
          {
            text: 'Events',
            url: '/events',
          },
          {
            text: 'Media',
            url: '/media/gallery',
          },
          {
            text: 'Contact Us',
            url: '/contact-us',
          },
        ],
      },
      {
        title: 'About us',
        menuItem: [
          {
            text: 'Founders',
            url: '/about-us/founders',
          },
          {
            text: 'Our Team',
            url: '/about-us/our-team',
          },
          {
            text: 'Achievements',
            url: '/about-us/achievements',
          },
          {
            text: 'Our Champions',
            url: '/about-us/our-champions',
          },
          {
            text: 'HISA',
            url: '/about-us/hisa-at-kanha',
          },
        ],
      },
      {
        title: 'Facilities',
        menuItem: [
          {
            text: 'Badminton',
            url: '/facilities/badminton',
          },
          {
            text: 'Cricket',
            url: '/facilities/cricket',
          },
          {
            text: 'Gym',
            url: '/facilities/gym',
          },
          {
            text: 'Swimming',
            url: '/facilities/swimming',
          },
          {
            text: 'Squash',
            url: '/facilities/squash',
          },
          {
            text: 'Athletics',
            url: '/facilities/athletics',
          },
        ],
      },
      {
        title: 'Collaborations',
        menuItem: [
          {
            text: 'Partners',
            url: '/collaborations/partners',
          },
          {
            text: 'Sponsors',
            url: '/collaborations/sponsors',
          },
          {
            text: 'Scholarship',
            url: '/collaborations/scholarship',
          },
          {
            text: 'Corporate Social Responsibility',
            url: '/collaborations/corporate-social-responsibility',
          },
        ],
      },
      {
        title: 'Media',
        menuItem: [
          {
            text: 'Latest News & Updates',
            url: '/media/news',
          },
          {
            text: 'Gallery',
            url: '/media/gallery',
          },
        ],
      },
    ],
    socialMenu: {
      title: 'Social',
      menuItem: [
        {
          icon: {
            url: 'https://cdn-prod.heartfulness.org/ancillary-assets/what_774cf212af_e32840064a.png',
            alternativeText: 'WhatsApp',
          },
          text: 'Whatsapp',
          url: 'https://wa.me/+918519956041',
          newTab: true,
        },
        {
          icon: {
            url: 'https://cdn-prod.heartfulness.org/ancillary-assets/twit_a7a892ec60_213fd878e3.png',
            alternativeText: 'Twitter',
          },
          text: 'Twitter',
          url: 'https://x.com/HGBAcademy?t=8E2Lm1ZPVGE_l8qqi8EEmg&s=09',
          newTab: true,
        },
        {
          icon: {
            url: 'https://cdn-prod.heartfulness.org/ancillary-assets/link_0f7ed19716_eab63a6a49.png',
            alternativeText: 'LinkedIn',
          },
          text: 'LinkedIn',
          url: 'https://www.linkedin.com/in/heartfulness-international-sports-centre',
          newTab: true,
        },
        {
          icon: {
            url: 'https://cdn-prod.heartfulness.org/ancillary-assets/insta_a8d69c0ea8_fb0663d424.png',
            alternativeText: 'Instagram',
          },
          text: 'Instagram',
          url: 'https://www.instagram.com/hgbacademy?igsh=MTNsNDdyb2ZvbTkxdw==',
          newTab: true,
        },
      ],
    },
  };

  const templateThreeProps = {
    headerMenuItems: defaultHeaderMenuItems,
    logo: [
      {
        imageSrc:
          'https://cdn-prod.heartfulness.org/ancillary-assets/HGBA_2_d0ba532909_2_0e877f6428.webp',
        newTab: true,
        alt: 'HGBA HISA Logo',
        width: 60,
        height: 23,
      },
      {
        imageSrc:
          'https://cdn-prod.heartfulness.org/ancillary-assets/HISA_3_84d31a0bd3_275b077b05.webp',
        alt: 'HGBA HISA Logo',
        newTab: true,
        width: 60,
        height: 23,
      },
    ],
    enquireButtonLabel: 'Enquire Now',
    heroSlides: defaultHeroSlides,
    statistics: defaultStatistics,
    facilities: defaultFacilities,
    hisaInfo: defaultHisaInfo,
    events: defaultEvents,
    internationalEvents: defaultInternationalEvents,
    accreditations: defaultAccreditations,
    principles: defaultPrinciples,
    testimonials: defaultTestimonials,
    news: defaultNews,
    footerData: defaultFooterData,
  };

  return (
    <div className="relative">
      {/* Back Button */}
      {!preview && (
        <div className="fixed z-[9999] top-30 right-6">
          <HFNButton
            onClick={() => navigate('/inspiration')}
            variant="solid"
            color="primary"
            size="md"
            iconName="arrow-left"
            iconPosition="left"
            label="Back"
          />
        </div>
      )}
      <TemplateThree {...templateThreeProps} />
    </div>
  );
}

export default TemplateThreePage;
