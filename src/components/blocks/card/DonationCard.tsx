// src/components/blocks/card/variants.tsx
import React, { FC, memo } from 'react';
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

// Extend your card props with read-more link props
export interface DonationCardProps
  extends Omit<HFNCardProps, 'actions' | 'description' | 'moreContent'> {
  subtitle?: React.ReactNode;
  statData?: StatDataProps;
  buttonProps?: ButtonProps;
  description?: React.ReactNode;

  // new read-more props:
  readMoreUrl?: string;
  readMoreNewTab?: boolean;
  readMoreLabel?: string;
}

// CardDescription knows how to render subtitle, description and optional read-more link
const CardDescription: FC<{
  subtitle?: React.ReactNode;
  description?: React.ReactNode;
  readMoreUrl?: string;
  readMoreNewTab?: boolean;
  readMoreLabel?: string;
}> = ({
  subtitle,
  description,
  readMoreUrl,
  readMoreNewTab,
  readMoreLabel,
}) => {
  if (!subtitle && !description && !readMoreUrl) return null;

  return (
    <div>
      <div className="opacity-70">
        {subtitle}
        {description && (
          <>
            <hr className="my-4 border-gray-200" />
            {description}
          </>
        )}
      </div>
      {readMoreUrl && (
        <SmartLink
          href={readMoreUrl}
          newTab={readMoreNewTab || false}
          className="font-bold text-[var(--theme-color-primary)] !opacity-100"
        >
          {readMoreLabel}
        </SmartLink>
      )}
    </div>
  );
};
CardDescription.displayName = 'CardDescription';

// unchanged CardMoreContent...
const CardMoreContent: FC<{
  statData?: StatDataProps;
  buttonProps: ButtonProps;
}> = ({ statData, buttonProps }) => (
  <>
    {statData && (
      <div className="flex w-[300px] items-center justify-center hfn-pt-6">
        {statData.icon?.name && (
          <HFNIcon
            name={statData.icon.name}
            size={statData.icon.size}
            className={statData?.icon?.className || 'hfn-p-2'}
          />
        )}
        {statData.icon?.url && (
          <img
            src={statData.icon.url}
            alt="no-img"
            width={statData.icon.width || 40}
            height={statData.icon.height || 40}
            className={statData.icon.className || 'hfn-p-2'}
          />
        )}
        <div className="flex flex-col hfn-ml-4">
          <span className="font-semibold text-black">{statData.title}</span>
          <span className="text-3xl font-semibold text-primary text-[var(--theme-color-primary)]">
            {statData.value}
          </span>
        </div>
      </div>
    )}
    <div className="flex justify-center">
      <HFNButton
        {...buttonProps}
        label={buttonProps.label ?? 'Donate'}
        color={buttonProps.color ?? 'primary'}
        className={clsx('w-full mt-6 uppercase', buttonProps.className)}
      />
    </div>
  </>
);
CardMoreContent.displayName = 'CardMoreContent';

const DonationCard: FC<DonationCardProps> = memo(
  ({
    title,
    subtitle,
    description,
    readMoreUrl,
    readMoreNewTab = false,
    readMoreLabel,
    statData,
    buttonProps = {},
    ...cardProps
  }) => {
    return (
      <HFNCard
        {...cardProps}
        title={title}
        description={
          <CardDescription
            subtitle={subtitle}
            description={description}
            readMoreUrl={readMoreUrl}
            readMoreNewTab={readMoreNewTab}
            readMoreLabel={readMoreLabel}
          />
        }
        moreContent={
          <CardMoreContent statData={statData} buttonProps={buttonProps} />
        }
      />
    );
  }
);
DonationCard.displayName = 'DonationCard';

export default DonationCard;
