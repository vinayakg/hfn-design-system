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

const StarRating: React.FC<{ rating: number; size?: number }> = ({
  rating,
  size = 16,
}) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center justify-center">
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
    <div className="bg-card text-card-foreground rounded-[8px] border border-[#EAEAEA] font-publicSans shadow-xl transition-transform ease-in-out hover:scale-[1.02] overflow-hidden book-card-wrapper">
      <Card
        width="100%"
        contentPosition="bottom"
        imageSrc={book.image}
        imageAlt={book.imageAlt || book.title}
        className="border-0 shadow-none [&_.card-image]:bg-[#F9F9F9] [&_.card-image]:hfn-px-8 [&_.card-image]:hfn-pt-8 [&_.card-image]:hfn-pb-5 [&_.card-image]:flex [&_.card-image]:justify-center [&_.card-image_img]:!h-[270px] [&_.card-image_img]:!w-[180px] [&_.card-image_img]:!rounded-md [&_.card-image_img]:shadow-lg"
        cardContentClassName="flex h-full flex-col justify-between hfn-p-6"
        overlays={
          book.badge
            ? [
                {
                  content: (
                    <span
                      className="hfn-px-3 hfn-py-1 rounded-xl"
                      style={{
                        backgroundColor: book.badge.bgColor || '#F3E7EA',
                        color: book.badge.textColor || '#8A001E',
                      }}
                    >
                      {book.badge.text}
                    </span>
                  ),
                  position: 'top-left',
                  className: 'left-[-30%] top-[-1vh] rotate-[-0.8rad]',
                },
              ]
            : []
        }
        title={
          <div className="hfn-mb-2 flex min-h-[80px] items-start justify-between w-full">
            <div>
              <h3 className="hfn-mb-1 text-[16px] font-[700] leading-[26px] text-[#090C0F] md:text-[18px]">
                {book.title}
              </h3>
              <p className="text-[15px] font-[400] text-[#63676C] md:text-[16px]">
                {book.author}
              </p>
            </div>
            {book.hasAudio && book.audioUrl && (
              <SmartLink
                href={book.audioUrl}
                className="whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 flex items-center justify-center hfn-gap-2 rounded-[8px] border border-[#EAEAEA] hfn-p-3 hover:scale-105 hover:shadow-lg"
              >
                <HFNIcon name="headphones" size={16} />
                <span className="text-sm">Listen Now</span>
              </SmartLink>
            )}
          </div>
        }
        description={
          <div className="flex h-full flex-col">
            <div className="hfn-mb-4 h-[60px] text-[14px] font-[400] leading-5 text-[#63676C]">
              {book.description}
            </div>

            {book.ratings && book.ratings.length > 0 && (
              <div className="hfn-mb-2 h-[100px]">
                <div className="flex flex-col hfn-gap-2 rounded-[8px] border border-[#EAEAEA] hfn-p-3 text-[14px]">
                  {book.ratings.map((rating, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between"
                    >
                      <span className="font-[700] capitalize text-[#090C0F]">
                        {rating.platform}
                      </span>
                      <div className="flex items-center hfn-gap-2">
                        <StarRating rating={rating.rating} size={16} />
                        <span className="w-[25vw] text-sm text-[#63676C] md:w-[8vw]">
                          {rating.count.toLocaleString()} Ratings
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {book.actions && book.actions.length > 0 && (
              <div className="flex h-[110px] flex-col hfn-gap-3">
                <div className="grid grid-cols-2 hfn-gap-3">
                  {book.actions.map((action, idx) => {
                    if (action.url) {
                      return (
                        <SmartLink
                          key={idx}
                          href={action.url}
                          className={`justify-center hfn-gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 shadow hover:bg-primary/90 h-9 flex w-full items-center rounded-[8px] hfn-px-4 hfn-py-2 text-center text-sm font-bold text-white transition-colors hover:scale-105 hover:shadow-lg ${
                            action.variant === 'outline'
                              ? 'bg-white text-[#212B36] border border-[#919EAB52] hover:bg-white'
                              : 'bg-[#003399]'
                          }`}
                        >
                          {action.label}
                          {action.iconName && (
                            <HFNIcon
                              name={action.iconName}
                              size={12}
                              className="hfn-ml-1"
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
                        className="h-10 w-full rounded-[8px] border border-[#919EAB52] shadow"
                      >
                        {action.label}
                      </HFNButton>
                    );
                  })}
                </div>
                {book.knowMoreUrl && (
                  <SmartLink
                    href={book.knowMoreUrl}
                    className="inline-flex items-center justify-center hfn-gap-2 whitespace-nowrap text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent h-9 hfn-mt-3 w-full rounded-xl border border-[#919EAB52] hfn-p-3 text-gray-600 transition-colors hover:text-gray-900 hover:scale-105 hover:shadow-lg capitalize"
                  >
                    {book.knowMoreLabel || 'Know More'}
                    {book.knowMoreUrl.startsWith('http') && (
                      <HFNIcon
                        name="external-link"
                        size={12}
                        className="hfn-ml-1"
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
        <div className="relative h-[400px] md:h-[500px]">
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
            <div className="hfn-container-xl relative z-10 mx-auto flex flex-col justify-center hfn-py-8">
              <div className="w-full max-w-md rounded bg-black/10 hfn-p-6 text-white md:hfn-ml-8">
                {heroSection.title && (
                  <h1 className="hfn-mb-4 font-pfDisplay text-3xl font-bold text-white md:text-4xl md:text-[50px] md:leading-[64px]">
                    {heroSection.title}
                  </h1>
                )}
                {heroSection.description && (
                  <div className="hfn-mb-8 font-publicSans text-lg font-semibold leading-7 text-white md:text-xl">
                    <p>{heroSection.description}</p>
                  </div>
                )}
                {(heroSection.buttonLabel || heroSection.buttonUrl) &&
                  (heroSection.buttonUrl ? (
                    <SmartLink
                      href={heroSection.buttonUrl}
                      className="inline-flex cursor-pointer items-center rounded-xl bg-[#003399] hfn-px-6 hfn-py-3 text-sm font-medium text-white transition-colors hover:scale-105 hover:bg-[#002277] hover:shadow-lg active:bg-[#001155]"
                    >
                      {heroSection.buttonLabel || 'Know More'}
                      <HFNIcon
                        name="arrow-right-circle"
                        size={20}
                        className="hfn-ml-2"
                      />
                    </SmartLink>
                  ) : (
                    <HFNButton
                      variant="solid"
                      color="primary"
                      onClick={heroSection.buttonOnClick}
                      iconName="arrow-right-circle"
                      iconPosition="right"
                      className="rounded-xl bg-[#003399] hfn-px-6 hfn-py-3 text-sm font-medium text-white hover:bg-[#002277] hover:shadow-lg active:bg-[#001155]"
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
        <section className="hfn-px-2 hfn-pt-10 md:hfn-px-10">
          {aboutAuthor.title && (
            <div className="hfn-mb-10 flex justify-center">
              <h2 className="font-pfDisplay text-2xl font-[400] leading-[100%] tracking-tight text-gray-900 md:text-4xl md:text-[28px]">
                {aboutAuthor.title}
              </h2>
            </div>
          )}
          <div className="hfn-container-xl hfn-px-0 md:hfn-px-10 lg:hfn-px-4">
            <div className="grid hfn-gap-1 rounded-xl border font-publicSans lg:grid-cols-[280px_1fr]">
              <div className="group overflow-hidden hfn-p-4">
                <div className="relative">
                  <img
                    alt={aboutAuthor.author.imageAlt || aboutAuthor.author.name}
                    src={aboutAuthor.author.image}
                    width={300}
                    height={400}
                    className="duration-[900] w-full rounded-lg shadow-lg transition-transform ease-in-out hover:scale-[1.02]"
                  />
                </div>
              </div>
              <div className="relative flex flex-col hfn-gap-4">
                <div className="no-flex items-start justify-between hfn-px-4 hfn-pt-4 lg:flex">
                  <div>
                    <h2 className="hfn-mt-2 font-pfDisplay text-2xl font-bold text-[#333333]">
                      {aboutAuthor.author.name}
                    </h2>
                    {aboutAuthor.author.title && (
                      <p className="text-muted-foreground text-[14px] text-[#595959]">
                        {aboutAuthor.author.title}
                      </p>
                    )}
                  </div>
                </div>
                <div className="prose about-us max-w-none hfn-px-4 hfn-pt-4">
                  <div className="hfn-pb-4 text-[13.5px] text-[#595959]">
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
          className="hfn-px-4 hfn-py-10 md:hfn-px-8 lg:hfn-px-16"
          style={{ backgroundColor: 'transparent' }}
          id="BookGrid"
        >
          <div className="hfn-container-xl mx-auto">
            {booksSection.title && (
              <div className="hfn-mb-10 flex justify-center">
                <h2 className="font-pfDisplay text-2xl font-[400] leading-[100%] tracking-tight text-gray-900 md:text-4xl md:text-[28px]">
                  {booksSection.title}
                </h2>
              </div>
            )}
            <div className="grid grid-cols-1 hfn-gap-8 md:grid-cols-2 lg:grid-cols-3">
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
