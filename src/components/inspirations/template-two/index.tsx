import React from 'react';
import { Header } from '@/components/core/header';
import { Footer } from '@/components/core/footer';
import { HFNButton } from '@/components/core/button';
import { HFNIcon, IconProps } from '@/components/core/icon';
import { SmartLink } from '@/components/shared/SmartLink';
import { Card } from '@/components/core/card';

export interface BookRating {
  platform: 'amazon' | 'goodreads';
  rating: number;
  count: number;
}

export interface BookBadge {
  text: string;
  bgColor?: string;
  textColor?: string;
}

export interface BookAction {
  label: string;
  url?: string;
  variant?: 'solid' | 'outline' | 'text';
  color?:
    | 'primary'
    | 'secondary'
    | 'default'
    | 'warning'
    | 'success'
    | 'error'
    | 'auto';
  iconName?: IconProps['name'];
  iconPosition?: 'left' | 'right';
  onClick?: () => void;
}

export interface Book {
  id: string | number;
  title: string;
  author: string;
  description: string;
  image: string;
  imageAlt?: string;
  badge?: BookBadge;
  ratings?: BookRating[];
  actions?: BookAction[];
  knowMoreUrl?: string;
  knowMoreLabel?: string;
  hasAudio?: boolean;
  audioUrl?: string;
}

export interface AuthorInfo {
  name: string;
  title?: string;
  image: string;
  imageAlt?: string;
  bio: string | React.ReactNode;
}

export interface TemplateTwoProps {
  headerMenuItems?: Array<{
    id: number;
    text: string;
    url: string;
    newTab?: boolean;
    subItems?: Array<{
      id: number;
      text: string;
      url: string;
      newTab?: boolean;
    }>;
  }>;
  logo?: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  locales?: Array<{
    code: string;
    label: string;
    icon?: string;
    link?: string;
  }>;
  selectedLocale?: string;
  heroSection?: {
    mobileImage?: string;
    desktopImage?: string;
    title?: string;
    description?: string;
    buttonLabel?: string;
    buttonUrl?: string;
    buttonOnClick?: () => void;
  };
  aboutAuthor?: {
    title?: string;
    author: AuthorInfo;
  };
  booksSection?: {
    title?: string;
    books: Book[];
  };
  footerData?: {
    playStoreUrl: string;
    appStoreUrl: string;
    copyRightText: string;
    termsLink: string | null;
    privacyLink: string | null;
    footerLogo?: {
      url: string;
      width: number;
      height: number;
      alternativeText?: string;
    };
    playStoreLogo?: {
      url: string;
      width: number;
      height: number;
      alternativeText?: string;
    };
    appStoreLogo?: {
      url: string;
      width: number;
      height: number;
      alternativeText?: string;
    };
    footerMenus: Array<{
      title: string;
      menuItem: Array<{
        icon?: {
          url: string;
          alternativeText?: string;
        };
        text: string;
        url: string;
        newTab: boolean | null;
      }>;
    }>;
    socialMenu?: {
      title: string;
      menuItem: Array<{
        icon?: {
          url: string;
          alternativeText?: string;
        };
        text: string;
        url: string;
        newTab: boolean | null;
      }>;
    };
  };
  onSignIn?: () => void;
  className?: string;
}

const StarRating: React.FC<{
  rating: number;
  size?: number;
  className?: string;
}> = ({ rating, size = 16, className = '' }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className={`flex items-center justify-center ${className}`}>
      {Array.from({ length: fullStars }).map((_, i) => (
        <svg
          key={`full-${i}`}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-yellow-400 text-yellow-400"
        >
          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
        </svg>
      ))}
      {hasHalfStar && (
        <div className="relative" style={{ width: size, height: size }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute text-gray-300"
          >
            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
          </svg>
          <div
            className="absolute overflow-hidden"
            style={{ width: size / 2, height: size }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="fill-yellow-400 text-yellow-400"
            >
              <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
            </svg>
          </div>
        </div>
      )}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <svg
          key={`empty-${i}`}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-gray-300"
        >
          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
        </svg>
      ))}
    </div>
  );
};

const BookCard: React.FC<{ book: Book }> = ({ book }) => {
  return (
    <div className="bg-white text-card-foreground rounded-xl border border-[#EAEAEA] font-publicSans shadow-md transition-transform ease-in-out hover:scale-[1.02] overflow-visible book-card-wrapper">
      <Card
        width="100%"
        contentPosition="bottom"
        imageSrc={book.image}
        imageAlt={book.imageAlt || book.title}
        style={{ border: 'none', boxShadow: 'none' }}
        className="!border-0 !border-none !shadow-none [&]:!border-0 [&]:!border-none [&]:!shadow-none [&_.card-image]:relative [&_.card-image]:flex [&_.card-image]:justify-center [&_.card-image]:items-center [&_.card-image]:bg-[#F9F9F9] [&_.card-image]:!border-0 [&_.card-image]:!border-none [&_.card-image]:!px-12 [&_.card-image]:!pt-10 [&_.card-image]:!pb-6 [&_.card-image]:overflow-visible [&_.card-image_img]:!h-[270px] [&_.card-image_img]:!w-[180px] [&_.card-image_img]:!rounded-lg [&_.card-image_img]:!object-contain [&_.card-image_img]:shadow-lg [&_.card-image_img]:relative [&_.card-content]:!border-0 [&_.card-content]:!border-none [&_.card-content]:!border-t-0 [&_.card-content]:!border-b-0 [&_.card-content]:!border-l-0 [&_.card-content]:!border-r-0"
        cardContentClassName="flex h-full flex-col justify-between hfn-p-3 sm:hfn-p-4 md:hfn-p-5 overflow-hidden !border-0 !border-none !border-t-0 !border-b-0"
        overlays={
          book.badge
            ? [
                {
                  content: (
                    <span
                      className="rounded-xl whitespace-nowrap z-10 font-medium tracking-wide"
                      style={{
                        backgroundColor: book.badge.bgColor || undefined,
                        color: book.badge.textColor || '#8A001E',
                        fontWeight: 500,
                        letterSpacing: '0.5px',
                        border: 'none !important',
                        outline: 'none !important',
                        boxShadow: 'none !important',
                        padding: book.badge.bgColor ? '4px 12px' : undefined,
                      }}
                    >
                      {book.badge.text}
                    </span>
                  ),
                  position: 'top-left',
                  className:
                    '!left-[calc(38%-90px-4px)] !top-[27px] !rotate-[-40deg] !z-20 !px-0 !py-0 [&]:!border-0 [&]:!border-none [&]:!outline-none [&]:!shadow-none',
                  bgClassName: '!bg-transparent',
                },
              ]
            : []
        }
        title={
          <div className="hfn-mb-3 flex items-start justify-between w-full gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="hfn-mb-1.5 text-[14px] md:text-[16px] lg:text-[18px] font-[700] leading-[22px] md:leading-[26px] text-[#090C0F] line-clamp-2 overflow-hidden">
                {book.title}
              </h3>
              <p className="text-[13px] md:text-[15px] lg:text-[16px] font-[400] text-[#63676C] line-clamp-1 overflow-hidden">
                {book.author}
              </p>
            </div>
            {book.hasAudio && book.audioUrl && (
              <SmartLink
                href={book.audioUrl}
                className="flex-shrink-0 whitespace-nowrap text-xs md:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-8 md:h-9 flex items-center justify-center hfn-gap-1 md:hfn-gap-2 rounded-[8px] border border-[#EAEAEA] hfn-p-2 md:hfn-p-3 hover:scale-105 hover:shadow-lg"
              >
                <HFNIcon
                  name="headphones"
                  size={14}
                  className="md:w-4 md:h-4 w-3.5 h-3.5 flex-shrink-0"
                />
                <span className="hidden sm:inline text-xs md:text-sm">
                  Listen Now
                </span>
              </SmartLink>
            )}
          </div>
        }
        description={
          <div className="flex h-full flex-col">
            <div className="hfn-mb-4 text-[12px] md:text-[14px] font-[400] leading-5 text-[#63676C] line-clamp-3 overflow-hidden">
              {book.description}
            </div>

            {book.ratings && book.ratings.length > 0 && (
              <div className="hfn-mb-3">
                <div className="flex flex-col hfn-gap-2 rounded-[8px] border border-[#EAEAEA] hfn-p-2 md:hfn-p-3 text-[12px] md:text-[14px]">
                  {book.ratings.map((rating, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="font-[700] capitalize text-[#090C0F] text-xs md:text-sm truncate">
                        {rating.platform}
                      </span>
                      <div className="flex items-center hfn-gap-1 md:hfn-gap-2 flex-shrink-0">
                        <StarRating rating={rating.rating} size={12} />
                        <span className="text-xs md:text-sm text-[#63676C] whitespace-nowrap">
                          <span className="hidden sm:inline">
                            {rating.count.toLocaleString()} Ratings
                          </span>
                          <span className="sm:hidden">
                            {rating.count >= 1000
                              ? `${(rating.count / 1000).toFixed(1)}k`
                              : rating.count}
                          </span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {book.actions && book.actions.length > 0 && (
              <div className="flex flex-col hfn-gap-2 md:hfn-gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 hfn-gap-2 md:hfn-gap-3">
                  {book.actions.map((action, idx) => {
                    if (action.url) {
                      return (
                        <SmartLink
                          key={idx}
                          href={action.url}
                          className={`justify-center hfn-gap-1 md:hfn-gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 shadow hover:bg-primary/90 h-8 md:h-9 flex w-full items-center rounded-[8px] hfn-px-2 md:hfn-px-3 hfn-py-2 text-center text-xs md:text-sm font-bold text-white transition-colors hover:scale-105 hover:shadow-lg overflow-hidden ${
                            action.variant === 'outline'
                              ? 'bg-white text-[#212B36] border border-[#919EAB52] hover:bg-white'
                              : 'bg-[#003399]'
                          }`}
                        >
                          <span className="truncate flex-1 min-w-0">
                            {action.label}
                          </span>
                          {action.iconName && (
                            <HFNIcon
                              name={action.iconName}
                              size={10}
                              className="md:w-3 md:h-3 w-2.5 h-2.5 flex-shrink-0"
                            />
                          )}
                        </SmartLink>
                      );
                    }
                    return (
                      <HFNButton
                        key={idx}
                        variant={action.variant || 'outline'}
                        color={action.color || 'auto'}
                        size="sm"
                        iconName={action.iconName}
                        iconPosition={action.iconPosition}
                        onClick={action.onClick}
                        className="h-8 md:h-10 w-full rounded-[8px] border border-[#919EAB52] shadow text-xs md:text-sm whitespace-nowrap overflow-hidden"
                      >
                        <span className="truncate">{action.label}</span>
                      </HFNButton>
                    );
                  })}
                </div>
                {book.knowMoreUrl && (
                  <SmartLink
                    href={book.knowMoreUrl}
                    className="inline-flex items-center justify-center hfn-gap-2 whitespace-nowrap text-xs md:text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent h-8 md:h-9 hfn-mt-2 md:hfn-mt-3 w-full rounded-xl border border-[#919EAB52] hfn-px-2 md:hfn-px-3 hfn-py-2 md:hfn-py-3 text-gray-600 transition-colors hover:text-gray-900 hover:scale-105 hover:shadow-lg capitalize overflow-hidden"
                  >
                    <span className="truncate flex-1 text-center">
                      {book.knowMoreLabel || 'Know More'}
                    </span>
                    {book.knowMoreUrl.startsWith('http') && (
                      <HFNIcon
                        name="external-link"
                        size={10}
                        className="md:w-3 md:h-3 w-2.5 h-2.5 flex-shrink-0"
                      />
                    )}
                  </SmartLink>
                )}
              </div>
            )}
          </div>
        }
      />
    </div>
  );
};

export const TemplateTwo: React.FC<TemplateTwoProps> = ({
  headerMenuItems = [],
  logo,
  locales = [],
  selectedLocale,
  heroSection,
  aboutAuthor,
  booksSection,
  footerData,
  onSignIn,
  className,
}) => {
  return (
    <div className={`min-h-screen bg-white ${className || ''}`}>
      {/* Header */}
      {logo &&
        headerMenuItems &&
        Array.isArray(headerMenuItems) &&
        headerMenuItems.length > 0 && (
          <Header
            logo={logo}
            menuItems={headerMenuItems}
            locales={locales}
            selectedLocale={selectedLocale}
            onSignIn={onSignIn}
          />
        )}

      {/* Hero Section */}
      {heroSection && (
        <div className="relative h-[350px] sm:h-[400px] md:h-[500px] lg:h-[600px]">
          {/* Mobile Banner */}
          {heroSection.mobileImage && (
            <div className="absolute inset-0 md:hidden">
              <img
                alt="Mobile Banner"
                src={heroSection.mobileImage}
                className="object-cover brightness-75 w-full h-full"
                style={{ position: 'absolute', height: '100%', width: '100%' }}
              />
            </div>
          )}

          {/* Desktop Banner */}
          {heroSection.desktopImage && (
            <div className="absolute inset-0 hidden md:block">
              <img
                alt="Desktop Banner"
                src={heroSection.desktopImage}
                className="object-cover brightness-75 w-full h-full"
                style={{ position: 'absolute', height: '100%', width: '100%' }}
              />
            </div>
          )}

          {/* Hero Content */}
          <div className="absolute inset-0">
            <div className="hfn-container-xl relative z-10 mx-auto flex flex-col justify-center hfn-px-4 sm:hfn-px-6 md:hfn-px-8 hfn-py-6 md:hfn-py-8">
              <div className="w-full max-w-full sm:max-w-lg md:max-w-md rounded bg-black/10 md:bg-black/20 hfn-p-4 sm:hfn-p-5 md:hfn-p-6 lg:hfn-p-8 text-white md:hfn-ml-0 lg:hfn-ml-8">
                {heroSection.title && (
                  <h1 className="hfn-mb-3 md:hfn-mb-4 font-pfDisplay text-2xl sm:text-3xl md:text-4xl lg:text-[50px] font-bold text-white leading-tight md:leading-[64px]">
                    {heroSection.title}
                  </h1>
                )}
                {heroSection.description && (
                  <div className="hfn-mb-6 md:hfn-mb-8 font-publicSans text-sm sm:text-base md:text-lg lg:text-xl font-semibold leading-6 md:leading-7 text-white">
                    <p>{heroSection.description}</p>
                  </div>
                )}
                {(heroSection.buttonLabel || heroSection.buttonUrl) &&
                  (heroSection.buttonUrl ? (
                    <SmartLink
                      href={heroSection.buttonUrl}
                      className="inline-flex cursor-pointer items-center rounded-xl bg-[#003399] hfn-px-4 sm:hfn-px-5 md:hfn-px-6 hfn-py-2 sm:hfn-py-2.5 md:hfn-py-3 text-xs sm:text-sm font-medium text-white transition-colors hover:scale-105 hover:bg-[#002277] hover:shadow-lg active:bg-[#001155]"
                    >
                      {heroSection.buttonLabel || 'Know More'}
                      <HFNIcon
                        name="arrow-right-circle"
                        size={18}
                        className="md:w-5 md:h-5 w-4 h-4 hfn-ml-2"
                      />
                    </SmartLink>
                  ) : (
                    <HFNButton
                      variant="solid"
                      color="primary"
                      onClick={heroSection.buttonOnClick}
                      iconName="arrow-right-circle"
                      iconPosition="right"
                      className="rounded-xl bg-[#003399] hfn-px-4 sm:hfn-px-5 md:hfn-px-6 hfn-py-2 sm:hfn-py-2.5 md:hfn-py-3 text-xs sm:text-sm font-medium text-white hover:bg-[#002277] hover:shadow-lg active:bg-[#001155]"
                    >
                      {heroSection.buttonLabel || 'Know More'}
                    </HFNButton>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* About the Author Section */}
      {aboutAuthor && (
        <section className="hfn-px-4 sm:hfn-px-6 md:hfn-px-8 lg:hfn-px-10 hfn-pt-8 md:hfn-pt-10 hfn-pb-8 md:hfn-pb-10">
          {aboutAuthor.title && (
            <div className="hfn-mb-6 md:hfn-mb-8 lg:hfn-mb-10 flex justify-center">
              <h2 className="font-pfDisplay text-xl sm:text-2xl md:text-3xl lg:text-4xl font-[400] leading-[100%] tracking-tight text-gray-900 text-center px-4">
                {aboutAuthor.title}
              </h2>
            </div>
          )}
          <div className="hfn-container-xl hfn-px-0 md:hfn-px-4 lg:hfn-px-8 xl:hfn-px-4">
            <div
              className="grid hfn-gap-4 md:hfn-gap-6 lg:hfn-gap-1 rounded-xl font-publicSans lg:grid-cols-[280px_1fr] lg:items-start"
              style={{ border: '1px solid #e5e7eb' }}
            >
              <div className="group overflow-hidden hfn-p-4 md:hfn-p-6 lg:hfn-p-4 flex justify-center lg:justify-start h-full">
                <div className="relative w-full max-w-[250px] sm:max-w-[300px] lg:max-w-none h-full">
                  <img
                    alt={aboutAuthor.author.imageAlt || aboutAuthor.author.name}
                    src={aboutAuthor.author.image}
                    width={300}
                    height={400}
                    className="duration-[900] w-full h-full object-cover rounded-lg shadow-lg transition-transform ease-in-out hover:scale-[1.02]"
                  />
                </div>
              </div>
              <div className="relative flex flex-col hfn-p-4 md:hfn-p-6 lg:hfn-p-4 hfn-gap-3 md:hfn-gap-4 hfn-px-4 md:hfn-px-6 lg:hfn-px-4 lg:hfn-pt-4 lg:hfn-pb-4 justify-start h-full">
                <div className="flex flex-col items-start justify-start w-full">
                  <h2 className="hfn-mt-0 font-pfDisplay text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-[#333333] mb-2">
                    {aboutAuthor.author.name}
                  </h2>
                  {aboutAuthor.author.title && (
                    <p className="text-muted-foreground text-sm sm:text-[14px] md:text-base text-[#595959] mb-3">
                      {aboutAuthor.author.title}
                    </p>
                  )}
                </div>
                <div className="prose about-us max-w-none flex-1 overflow-hidden">
                  <div className="text-xs sm:text-[13px] md:text-[13.5px] lg:text-sm text-[#595959] leading-relaxed">
                    {typeof aboutAuthor.author.bio === 'string' ? (
                      <p>{aboutAuthor.author.bio}</p>
                    ) : (
                      aboutAuthor.author.bio
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Popular Books Section */}
      {booksSection && booksSection.books && booksSection.books.length > 0 && (
        <section
          className="hfn-px-4 sm:hfn-px-6 md:hfn-px-8 lg:hfn-px-12 xl:hfn-px-16 hfn-py-8 md:hfn-py-10 lg:hfn-py-12"
          style={{ backgroundColor: 'transparent' }}
          id="BookGrid"
        >
          <div className="hfn-container-xl mx-auto">
            {booksSection.title && (
              <div className="hfn-mb-6 md:hfn-mb-8 lg:hfn-mb-10 flex justify-center px-4">
                <h2 className="font-pfDisplay text-xl sm:text-2xl md:text-3xl lg:text-4xl font-[400] leading-[100%] tracking-tight text-gray-900 text-center">
                  {booksSection.title}
                </h2>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 hfn-gap-6 sm:hfn-gap-8 md:hfn-gap-10 lg:hfn-gap-12">
              {booksSection.books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      {footerData && <Footer data={footerData} />}
    </div>
  );
};

TemplateTwo.displayName = 'TemplateTwo';

export default TemplateTwo;
