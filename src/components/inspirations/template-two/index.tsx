import React from 'react';
import { Header } from '@/components/core/header';
import { Footer } from '@/components/core/footer';
import { HFNButton } from '@/components/core/button';
import { HFNIcon, IconProps } from '@/components/core/icon';
import { SmartLink } from '@/components/shared/SmartLink';
import ProductCard from '@/components/blocks/card/ProductCard';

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
                <ProductCard
                  key={book.id}
                  title={book.title}
                  subtitle={book.author}
                  description={book.description}
                  image={book.image}
                  imageAlt={book.imageAlt}
                  badge={book.badge}
                  ratings={book.ratings}
                  actions={book.actions}
                  audioLink={
                    book.hasAudio && book.audioUrl
                      ? {
                          url: book.audioUrl,
                          label: 'Listen Now',
                          iconName: 'headphones',
                        }
                      : undefined
                  }
                  knowMoreUrl={book.knowMoreUrl}
                  knowMoreLabel={book.knowMoreLabel}
                />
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
