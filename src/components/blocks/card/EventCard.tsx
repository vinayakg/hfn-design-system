import React, { memo, FC } from 'react';
import {
  HFNCard,
  HFNCardProps,
  HFNButton,
  HFNIcon,
  HFNAvatar,
  HFNBadge,
} from '@/index';
import clsx from 'clsx';
import { SmartLink } from '@/components/shared/SmartLink';

export type EventStatus = 'registration-open' | 'coming-soon' | 'closed';

export interface EventCardAttendee {
  src?: string;
  alt?: string;
  fallbackText?: string;
}

export interface EventCardProps
  extends Omit<
    HFNCardProps,
    'title' | 'description' | 'actions' | 'overlays' | 'overlayIcons'
  > {
  /** Event status for the badge. Omit to hide status badge. */
  status?: EventStatus;
  /** Date and time string (e.g., "Jan 22 - Feb 3, 2026 • 6:30 AM - 6:00 PM"). Omit to hide date bar. */
  dateTime?: string;
  /** Price display: "Free" or currency string like "₹ 2250" */
  price: string;
  /** Show "Open for All" badge when event is free */
  isOpenForAll?: boolean;
  /** Event title */
  title: string;
  /** Organizer name */
  organizer: string;
  /** Location with optional distance (e.g., "Kanha Shanti Vanam • 2.5 km away") */
  location: string;
  /** Comma-separated languages (e.g., "English, Hindi, Telugu") */
  languages: string;
  /** Category/tag pills (e.g., ["Spiritual Observance", "In-Person"]) */
  tags?: string[];
  /** Attendees for avatar stack and count */
  attendees?: EventCardAttendee[];
  /** Attendee count when avatars are shown */
  attendeeCount?: number;
  /** Button label: "Register" or "View Details" */
  buttonLabel: string;
  /** Button click handler or URL for SmartLink */
  buttonOnClick?: () => void;
  buttonUrl?: string;
  buttonNewTab?: boolean;
  /** Image source */
  imageSrc?: string;
  imageAlt?: string;
  /** Card image height (e.g. "200px", "12rem"). Default "200px". */
  imageHeight?: string;
  /** Override status badge background class (e.g. custom theme). Falls back to status default when omitted. */
  statusBadgeBgClass?: string;
  /** Override status badge text class. Falls back to status default when omitted. */
  statusBadgeTextClass?: string;
  /** Optional icon to show before the status badge label (e.g. <HFNIcon name="check" size={14} />). */
  statusBadgeIcon?: React.ReactNode;
}

const PLACEHOLDER_IMAGE =
  'https://heartfulness.org/in-en/celebrations/Bhandara2.png';

type BadgeColor = 'green' | 'yellow' | 'gray';

const statusConfig: Record<
  EventStatus,
  { label: string; badgeColor: BadgeColor; bgClass: string; textClass: string }
> = {
  'registration-open': {
    label: 'Registration Open',
    badgeColor: 'green',
    bgClass: 'hfn-bg-success-S300',
    textClass: 'hfn-success-S50',
  },
  'coming-soon': {
    label: 'Coming Soon',
    badgeColor: 'yellow',
    bgClass: 'hfn-bg-warning-W300',
    textClass: 'hfn-warning-W50',
  },
  closed: {
    label: 'Closed',
    badgeColor: 'gray',
    bgClass: 'hfn-bg-grey-300',
    textClass: 'hfn-grey-50',
  },
};

export const EventCard: FC<EventCardProps> = memo(
  ({
    status,
    dateTime,
    price,
    isOpenForAll = false,
    title,
    organizer,
    location,
    languages,
    tags = [],
    attendees = [],
    attendeeCount = 0,
    buttonLabel,
    buttonOnClick,
    buttonUrl,
    buttonNewTab = false,
    imageSrc = '',
    imageAlt = '',
    imageHeight = '200px',
    width = '360px',
    className,
    cardContentClassName,
    statusBadgeBgClass,
    statusBadgeTextClass,
    statusBadgeIcon,
    ...rest
  }) => {
    const config = status ? statusConfig[status] : null;
    const isFree = price.toLowerCase() === 'free';
    const badgeBgClass = statusBadgeBgClass ?? config?.bgClass;
    const badgeTextClass = statusBadgeTextClass ?? config?.textClass;

    const statusBadge =
      config && status ? (
        <HFNBadge
          size="sm"
          color={config.badgeColor}
          variant="solid"
          startDecorator={statusBadgeIcon}
          className={clsx(
            'uppercase tracking-wide',
            badgeBgClass,
            badgeTextClass
          )}
        >
          {config.label}
        </HFNBadge>
      ) : null;

    const dateBar = dateTime ? (
      <HFNBadge
        size="sm"
        color="gray"
        variant="subtle"
        startDecorator={<HFNIcon name="calendar" size={14} color="#fff" />}
        className=""
      >
        {dateTime}
      </HFNBadge>
    ) : null;

    const overlays: NonNullable<HFNCardProps['overlays']> = [];
    if (statusBadge) {
      overlays.push({
        content: statusBadge,
        position: 'top-left',
        bgClassName: '!bg-transparent',
        textClassName: '',
        className: '!hfn-p-0',
      });
    }
    if (dateBar) {
      overlays.push({
        content: dateBar,
        position: 'bottom-full',
        bgClassName: '!bg-transparent',
        textClassName: '',
        className: '!hfn-px-0 !hfn-py-0 w-full rounded-b-lg',
      });
    }

    const content = (
      <div
        className={clsx(
          'flex flex-col flex-1 min-h-0 hfn-p-4',
          cardContentClassName
        )}
      >
        <div className="flex-1 min-h-0">
          <div className="hfn-mb-3">
            <span
              className={clsx(
                'text-lg font-bold',
                isFree ? 'hfn-success-S300' : 'hfn-grey-900'
              )}
            >
              {price}
            </span>
            {isOpenForAll && isFree && (
              <span className="hfn-ml-2 hfn-px-3 hfn-py-1 hfn-bg-blue-P50 hfn-blue-P300 text-xs font-medium rounded-full">
                Open for All
              </span>
            )}
          </div>

          <h5 className="hfn-h5-md hfn-text-dark font-bold hfn-mb-2 line-clamp-2">
            {title}
          </h5>

          <div className="flex items-center hfn-gap-2 hfn-mb-2 hfn-grey-300 text-sm">
            <HFNIcon name="home" size={14} />
            <span>By {organizer}</span>
          </div>

          <div className="flex items-center hfn-gap-2 hfn-mb-2 hfn-grey-300 text-sm">
            <HFNIcon name="map-pin" size={14} />
            <span>{location}</span>
          </div>

          <div className="flex items-center hfn-gap-2 hfn-mb-3 hfn-grey-300 text-sm">
            <HFNIcon name="globe" size={14} />
            <span>{languages}</span>
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap hfn-gap-2 hfn-mb-3">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="hfn-px-3 hfn-py-1 hfn-bg-blue-P50 hfn-blue-P300 text-xs font-medium uppercase rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {attendees.length > 0 && attendeeCount > 0 && (
            <div className="flex items-center hfn-gap-2 hfn-mb-4">
              <HFNAvatar variant="group" max={4} size="sm">
                {attendees.slice(0, 4).map((a, i) => (
                  <HFNAvatar
                    key={i}
                    variant="default"
                    src={a.src}
                    alt={a.alt}
                    fallbackText={a.fallbackText}
                  />
                ))}
              </HFNAvatar>
              <span className="text-sm hfn-grey-300">
                {attendeeCount.toLocaleString()} Attending
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col mt-auto hfn-pt-3 hfn-gap-2 md:hfn-gap-3">
          {buttonUrl ? (
            <SmartLink
              href={buttonUrl}
              newTab={buttonNewTab}
              className="block w-full"
            >
              <HFNButton
                label={buttonLabel}
                variant="solid"
                color="primary"
                size="sm"
                className="w-full rounded-lg"
              />
            </SmartLink>
          ) : (
            <HFNButton
              label={buttonLabel}
              size="sm"
              variant="solid"
              color="primary"
              onClick={buttonOnClick}
              className="w-full rounded-lg"
            />
          )}
        </div>
      </div>
    );

    return (
      <HFNCard
        {...rest}
        width={width}
        imageSrc={imageSrc || PLACEHOLDER_IMAGE}
        imageAlt={imageAlt || title}
        contentPosition="bottom"
        imageHeight={imageHeight}
        className={clsx(
          'overflow-hidden rounded-xl hfn-shadow-z8 min-h-[500px] h-full flex flex-col',
          className
        )}
        cardContentClassName="!hfn-pt-0"
        overlays={overlays}
        title={null}
        moreContent={content}
      />
    );
  }
);

EventCard.displayName = 'HFNEventCard';

export default EventCard;
