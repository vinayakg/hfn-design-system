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

export interface StatDataProps {
  icon?: {
    name?: string;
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
  subtitle?: ReactNode;
  description?: ReactNode;
  readMoreUrl?: string;
  readMoreNewTab?: boolean;
  readMoreLabel: string;
}

const CardDescription: FC<CardDescriptionProps> = memo(
  ({ subtitle, description, readMoreUrl, readMoreNewTab, readMoreLabel }) => {
    if (!(subtitle || description || readMoreUrl)) return null;

    return (
      <div className="text-gray-700 space-y-2">
        {subtitle && <div>{subtitle}</div>}

        {description && (
          <>
            <hr className="border-gray-200 my-2" />
            <div>{description}</div>
          </>
        )}

        {readMoreUrl && (
          <SmartLink
            href={readMoreUrl}
            newTab={readMoreNewTab}
            className="font-bold text-[var(--theme-color-primary)] justify-start"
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
    <div className="px-6 pb-6 space-y-4">
      {statData && (
        <div className="flex items-center justify-center space-x-4 pt-4">
          {statData.icon?.name ? (
            <HFNIcon
              name={statData.icon.name}
              size={statData.icon.size}
              className={statData.icon.className ?? 'p-2'}
            />
          ) : statData.icon?.url ? (
            <img
              src={statData.icon.url}
              alt=""
              width={statData.icon.width ?? 40}
              height={statData.icon.height ?? 40}
              className={statData.icon.className ?? 'p-2'}
            />
          ) : null}

          <div className="flex flex-col">
            <span className="font-semibold text-black">{statData.title}</span>
            <span className="text-3xl font-semibold text-primary">
              {statData.value}
            </span>
          </div>
        </div>
      )}

      <HFNButton
        {...buttonProps}
        label={buttonProps.label ?? 'Donate'}
        color={buttonProps.color ?? 'primary'}
        className={clsx('w-full uppercase', buttonProps.className)}
      />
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
          subtitle={subtitle}
          description={description}
          readMoreUrl={readMoreUrl}
          readMoreNewTab={readMoreNewTab}
          readMoreLabel={readMoreLabel}
        />
      ),
      [subtitle, description, readMoreUrl, readMoreNewTab, readMoreLabel]
    );

    // memoize moreContent so it only re-renders when statData or buttonProps change
    const moreContentNode = useMemo(
      () => <CardMoreContent statData={statData} buttonProps={buttonProps} />,
      [statData, buttonProps.label, buttonProps.color, buttonProps.className]
    );

    return (
      <HFNCard
        {...cardProps}
        title={title}
        description={descriptionNode}
        moreContent={moreContentNode}
      />
    );
  }
);

DonationCard.displayName = 'HFNDonationCard';
export default DonationCard;
