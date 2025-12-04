import React, { memo, FC } from 'react';
import { HFNCard, HFNButton, HFNIcon, IconProps } from '@/index';
import { SmartLink } from '@/components/shared/SmartLink';

export interface ProductRating {
  platform: string;
  rating: number;
  count: number;
}

export interface ProductBadge {
  text: string;
  bgColor?: string;
  textColor?: string;
  border?: string;
  borderColor?: string;
  borderWidth?: string;
  borderRadius?: string;
  padding?: string;
  fontWeight?: string | number;
  letterSpacing?: string;
  className?: string;
  style?: React.CSSProperties;
}

export interface ProductAction {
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

export interface AudioLink {
  url: string;
  label?: string;
  iconName?: IconProps['name'];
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

export interface ProductCardProps {
  // Core product information
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  imageAlt?: string;

  // Badge
  badge?: ProductBadge;

  // Ratings
  ratings?: ProductRating[];
  ratingStarSize?: number;

  // Actions
  actions?: ProductAction[];
  actionsGridCols?: 1 | 2;

  // Audio link
  audioLink?: AudioLink;

  // Know more link
  knowMoreUrl?: string;
  knowMoreLabel?: string;

  // Styling
  className?: string;
  cardClassName?: string;
  cardContentClassName?: string;
  imageClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  descriptionClassName?: string;

  // Badge positioning
  badgePosition?: {
    top?: string;
    left?: string;
    rotation?: string;
  };
}

export const ProductCard: FC<ProductCardProps> = memo(
  ({
    title,
    subtitle,
    description,
    image,
    imageAlt,
    badge,
    ratings = [],
    ratingStarSize = 12,
    actions = [],
    actionsGridCols = actions.length || 0,
    audioLink,
    knowMoreUrl,
    knowMoreLabel = 'Know More',
    className = '',
    cardClassName = '',
    cardContentClassName = '',
    imageClassName = '',
    titleClassName = '',
    subtitleClassName = '',
    descriptionClassName = '',
    badgePosition = {
      top: '27px',
      left: 'calc(38% - 90px - 4px)',
      rotation: '-40deg',
    },
  }) => {
    const defaultCardStyles =
      'bg-white text-card-foreground rounded-xl border border-[#EAEAEA] font-publicSans shadow-md transition-transform ease-in-out hover:scale-[1.02] overflow-visible product-card-wrapper';

    const defaultImageStyles =
      '[&_.card-image]:relative [&_.card-image]:flex [&_.card-image]:justify-center [&_.card-image]:items-center [&_.card-image]:bg-[#F9F9F9] [&_.card-image]:!border-0 [&_.card-image]:!border-none [&_.card-image]:!px-12 [&_.card-image]:!pt-10 [&_.card-image]:!pb-6 [&_.card-image]:overflow-visible [&_.card-image_img]:!h-[270px] [&_.card-image_img]:!w-[180px] [&_.card-image_img]:!rounded-lg [&_.card-image_img]:!object-contain [&_.card-image_img]:shadow-lg [&_.card-image_img]:relative [&_.card-content]:!border-0 [&_.card-content]:!border-none [&_.card-content]:!border-t-0 [&_.card-content]:!border-b-0 [&_.card-content]:!border-l-0 [&_.card-content]:!border-r-0';

    return (
      <div className={`${defaultCardStyles} ${className}`}>
        <HFNCard
          width="100%"
          contentPosition="bottom"
          imageSrc={image}
          imageAlt={imageAlt || title}
          style={{ border: 'none', boxShadow: 'none' }}
          className={`!border-0 !border-none !shadow-none [&]:!border-0 [&]:!border-none [&]:!shadow-none ${defaultImageStyles} ${cardClassName} ${imageClassName}`}
          cardContentClassName={`flex h-full flex-col justify-between hfn-p-5 sm:hfn-p-4 md:hfn-p-5 overflow-hidden !border-0 !border-none !border-t-0 !border-b-0 ${cardContentClassName}`}
          overlays={
            badge
              ? [
                  {
                    content: (
                      <span
                        className={`whitespace-nowrap z-10 ${badge.className || ''}`}
                        style={{
                          backgroundColor: badge.bgColor || undefined,
                          color: badge.textColor || '#8A001E',
                          margin: '12px',
                          fontSize: '14px',
                          fontWeight: badge.fontWeight || 500,
                          letterSpacing: badge.letterSpacing || '0.5px',
                          border:
                            badge.border ||
                            (badge.borderColor
                              ? `${badge.borderWidth || '2px'} solid ${badge.borderColor}`
                              : 'none'),
                          borderRadius: badge.borderRadius || '12px',
                          padding:
                            badge.padding ||
                            (badge.bgColor ? '4px 12px' : undefined),
                          outline: 'none',
                          boxShadow: 'none',
                          ...badge.style,
                        }}
                      >
                        {badge.text}
                      </span>
                    ),
                    position: 'top-left',
                    className: `!left-[${badgePosition.left}] !top-[${badgePosition.top}] !rotate-[${badgePosition.rotation}] !z-20 !px-0 !py-0 [&]:!outline-none [&]:!shadow-none`,
                    bgClassName: '!bg-transparent',
                  },
                ]
              : []
          }
          title={
            <div className="hfn-mb-4 flex items-start justify-between w-full gap-2">
              <div className="flex-1 min-w-0">
                <h3
                  className={`hfn-mb-1.5 text-[14px] md:text-[16px] lg:text-[18px] font-[700] leading-[22px] md:leading-[26px] text-[#090C0F] line-clamp-2 overflow-hidden ${titleClassName}`}
                >
                  {title}
                </h3>
                {subtitle && (
                  <p
                    className={`text-[13px] md:text-[15px] lg:text-[16px] font-[400] text-[#63676C] line-clamp-1 overflow-hidden ${subtitleClassName}`}
                  >
                    {subtitle}
                  </p>
                )}
              </div>
              {audioLink && (
                <SmartLink
                  href={audioLink.url}
                  className="flex-shrink-0 whitespace-nowrap text-xs md:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-8 md:h-9 flex items-center justify-center hfn-gap-1 md:hfn-gap-2 rounded-[8px] border border-[#EAEAEA] hfn-p-2 md:hfn-p-3 hover:scale-105 hover:shadow-lg"
                >
                  <HFNIcon
                    name={audioLink.iconName || 'headphones'}
                    size={14}
                    className="md:w-4 md:h-4 w-3.5 h-3.5 flex-shrink-0"
                  />
                  <span className="hidden sm:inline text-xs md:text-sm">
                    {audioLink.label || 'Listen Now'}
                  </span>
                </SmartLink>
              )}
            </div>
          }
          description={
            <div className="flex h-full flex-col">
              {description && (
                <div
                  className={`hfn-mb-6 text-[12px] md:text-[14px] font-[400] leading-5 text-[#63676C] line-clamp-3 overflow-hidden ${descriptionClassName}`}
                >
                  {description}
                </div>
              )}

              {ratings.length > 0 && (
                <div className="hfn-mt-2 hfn-mb-6">
                  <div className="flex flex-col hfn-gap-2 rounded-[8px] border border-[#EAEAEA] hfn-p-2 md:hfn-p-3 text-[12px] md:text-[14px]">
                    {ratings.map((rating, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="font-[700] capitalize text-[#090C0F] text-xs md:text-sm truncate">
                          {rating.platform}
                        </span>
                        <div className="flex items-center hfn-gap-1 md:hfn-gap-2 flex-shrink-0">
                          <StarRating
                            rating={rating.rating}
                            size={ratingStarSize}
                          />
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

              {actions.length > 0 && (
                <div className="flex flex-col hfn-my-3 hfn-gap-2 md:hfn-gap-3">
                  <div
                    className={`grid grid-cols-1 ${
                      actionsGridCols === 2 ? 'sm:grid-cols-2' : ''
                    } hfn-gap-2 md:hfn-gap-3`}
                  >
                    {actions.map((action, idx) => {
                      if (action.url) {
                        return (
                          <SmartLink
                            key={idx}
                            href={action.url}
                            className={`
                              flex w-full items-center justify-center
                              h-8 md:h-9
                              rounded-[8px]
                              font-bold text-white text-xs md:text-sm text-center
                              transition-colors overflow-hidden shadow
                              hfn-gap-1 md:hfn-gap-2 hfn-px-2 md:hfn-px-3 hfn-py-2

                              focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring
                              disabled:pointer-events-none disabled:opacity-50
                              hover:scale-105 hover:shadow-lg
                              
                              ${
                                action.variant === 'outline'
                                  ? 'bg-white text-[#212B36] border border-[#919EAB52] hover:bg-white'
                                  : 'bg-[#003399] hover:bg-primary/90'
                              }
                            `}
                          >
                            <span className="truncate flex-1 min-w-0">
                              {action.label}
                            </span>

                            {action.iconName && (
                              <HFNIcon
                                name={action.iconName}
                                size={10}
                                className="w-2.5 h-2.5 md:w-3 md:h-3 flex-shrink-0"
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
                  {knowMoreUrl && (
                    <SmartLink
                      href={knowMoreUrl}
                      className="inline-flex items-center justify-center hfn-gap-2 whitespace-nowrap text-xs md:text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent h-8 md:h-9 hfn-mt-2 md:hfn-mt-3 w-full rounded-xl border border-[#919EAB52] hfn-px-2 md:hfn-px-3 hfn-py- md:hfn-py-3 text-gray-600 transition-colors hover:text-gray-900 hover:scale-105 hover:shadow-lg capitalize overflow-hidden"
                    >
                      <span className="truncate flex-1 text-center">
                        {knowMoreLabel}
                      </span>
                      {knowMoreUrl.startsWith('http') && (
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
              {!actions.length && knowMoreUrl && (
                <SmartLink
                  href={knowMoreUrl}
                  className="inline-flex items-center justify-center hfn-gap-2 whitespace-nowrap text-xs md:text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent h-8 md:h-9 hfn-mt-2 md:hfn-mt-3 w-full rounded-xl border border-[#919EAB52] hfn-px-2 md:hfn-px-3 hfn-py-2 md:hfn-py-3 text-gray-600 transition-colors hover:text-gray-900 hover:scale-105 hover:shadow-lg capitalize overflow-hidden"
                >
                  <span className="truncate flex-1 text-center">
                    {knowMoreLabel}
                  </span>
                  {knowMoreUrl.startsWith('http') && (
                    <HFNIcon
                      name="external-link"
                      size={10}
                      className="md:w-3 md:h-3 w-2.5 h-2.5 flex-shrink-0"
                    />
                  )}
                </SmartLink>
              )}
            </div>
          }
        />
      </div>
    );
  }
);

ProductCard.displayName = 'HFNProductCard';

export default ProductCard;
