import React, { FC, memo, useMemo, ReactNode } from 'react';
import {
  ButtonProps,
  HFNButton,
  HFNCard,
  HFNCardProps,
  HFNIcon,
} from '../../../index';
import clsx from 'clsx';
import { SmartLink } from '@/components/shared/SmartLink';
import { IconName } from '@/components/core/icon';

export interface StatDataProps {
  icon?: {
    name?: IconName;
    url?: string;
    size?: number;
    width?: number;
    height?: number;
    className?: string;
  };
  title: string;
  value: string | number;
}

export interface DonationCardProps
  extends Omit<HFNCardProps, 'actions' | 'description' | 'moreContent'> {
  subtitle?: ReactNode;
  description?: ReactNode;

  // new read-more props
  readMoreUrl?: string;
  readMoreNewTab?: boolean;
  readMoreLabel?: string;

  statData?: StatDataProps;
  buttonProps?: ButtonProps;
}

// -----------------------------------------------------------------------------
// CardDescription
// -----------------------------------------------------------------------------
interface CardDescriptionProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  readMoreUrl?: string;
  readMoreNewTab?: boolean;
  readMoreLabel: string;
}

const CardDescription: FC<CardDescriptionProps> = memo(
  ({
    title,
    subtitle,
    description,
    readMoreUrl,
    readMoreNewTab,
    readMoreLabel,
  }) => {
    if (!(title || subtitle || description || readMoreUrl)) return null;

    return (
      <div className="flex-1 overflow-hidden p-6 flex flex-col min-h-0">
        {title && (
          <div className="mb-2 overflow-hidden flex-shrink-0">{title}</div>
        )}
        {subtitle && (
          <div className="mb-2 overflow-hidden flex-shrink-0">{subtitle}</div>
        )}

        {description && (
          <>
            <hr className="border-gray-200 my-1 flex-shrink-0" />
            <div className="mb-2 overflow-hidden flex-1 min-h-0">
              {description}
            </div>
          </>
        )}

        {readMoreUrl && (
          <SmartLink
            href={readMoreUrl}
            newTab={readMoreNewTab}
            className="text-sm font-bold text-[var(--color-primary-300)] hover:underline flex-shrink-0 mt-auto"
            data-testid="know-more"
          >
            {readMoreLabel}
          </SmartLink>
        )}
      </div>
    );
  }
);
CardDescription.displayName = 'CardDescription';

// -----------------------------------------------------------------------------
// CardMoreContent
// -----------------------------------------------------------------------------
interface CardMoreProps {
  statData?: StatDataProps;
  buttonProps: ButtonProps;
}

const CardMoreContent: FC<CardMoreProps> = memo(({ statData, buttonProps }) => {
  return (
    <div className="flex flex-col flex-shrink-0">
      {statData && (
        <div className="p-6 flex-shrink-0">
          <div className="flex items-center justify-center gap-2.5">
            {statData.icon?.name ? (
              <HFNIcon
                name={statData.icon.name}
                size={statData.icon.size}
                className={statData.icon.className ?? 'p-2'}
              />
            ) : statData.icon?.url ? (
              <img
                src={statData.icon.url}
                alt="sapling"
                width={statData.icon.width ?? 42}
                height={statData.icon.height ?? 43}
                className={statData.icon.className ?? ''}
                loading="lazy"
              />
            ) : null}

            <div className="flex flex-col">
              <span className="font-poppins text-sm font-semibold leading-8 text-black">
                {statData.title}
              </span>
              <span className="font-poppins text-3xl text-[var(--color-primary-300)] font-semibold leading-8 text-primary">
                {statData.value}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-center p-6 flex-shrink-0">
        <HFNButton
          {...buttonProps}
          label={buttonProps.label ?? 'DONATE NOW'}
          color={buttonProps.color ?? 'primary'}
          iconName={buttonProps.iconName ?? 'arrow-right'}
          iconPosition="right"
          className={clsx(
            'h-[44px] w-[259px] rounded-[8px] bg-[#039] font-inter text-sm font-bold uppercase leading-normal tracking-[1.47px] text-white shadow hover:bg-primary/90',
            buttonProps.className
          )}
        />
      </div>
    </div>
  );
});
CardMoreContent.displayName = 'CardMoreContent';

// -----------------------------------------------------------------------------
// DonationCard
// -----------------------------------------------------------------------------
export const DonationCard: FC<DonationCardProps> = memo(
  ({
    title,
    subtitle,
    description,
    readMoreUrl,
    readMoreNewTab = false,
    readMoreLabel = 'Read more',
    statData,
    buttonProps = {},
    ...cardProps
  }) => {
    // memoize description so it only re-renders when these props change
    const descriptionNode = useMemo(
      () => (
        <CardDescription
          title={title}
          subtitle={subtitle}
          description={description}
          readMoreUrl={readMoreUrl}
          readMoreNewTab={readMoreNewTab}
          readMoreLabel={readMoreLabel}
        />
      ),
      [title, subtitle, description, readMoreUrl, readMoreNewTab, readMoreLabel]
    );

    // memoize moreContent so it only re-renders when statData or buttonProps change
    const moreContentNode = useMemo(
      () => <CardMoreContent statData={statData} buttonProps={buttonProps} />,
      [statData, buttonProps]
    );

    return (
      <HFNCard
        {...cardProps}
        imageHeight={cardProps?.imageHeight || ''}
        description={descriptionNode}
        moreContent={moreContentNode}
      />
    );
  }
);

DonationCard.displayName = 'HFNDonationCard';
export default DonationCard;
