import React, { memo, FC } from 'react';
import { HFNCard, HFNCardProps } from '../../../index';
import { SmartLink } from '@/components/shared/SmartLink';

export interface ProfileCardProps
  extends Omit<HFNCardProps, 'title' | 'description' | 'actions'> {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  description?: React.ReactNode;
  readMoreUrl?: string;
  readMoreNewTab?: boolean;
  readMoreLabel?: string;
}

const CardDescription: FC<{
  subtitle?: React.ReactNode;
  description?: React.ReactNode;
  readMoreUrl?: string;
  readMoreNewTab: boolean;
  readMoreLabel: string;
}> = memo(
  ({ subtitle, description, readMoreUrl, readMoreNewTab, readMoreLabel }) => (
    <div>
      {(subtitle || description) && (
        <div className="opacity-70">
          {subtitle}
          {description && <div>{description}</div>}
        </div>
      )}

      {readMoreUrl && (
        <SmartLink
          href={readMoreUrl}
          newTab={readMoreNewTab}
          className="font-bold text-[var(--theme-color-primary)] flex justify-end hfn-pt-2"
        >
          {readMoreLabel}
        </SmartLink>
      )}
    </div>
  )
);
CardDescription.displayName = 'CardDescription';

export const ProfileCard: FC<ProfileCardProps> = memo(
  ({
    title,
    subtitle,
    description,
    readMoreUrl,
    readMoreNewTab = false,
    readMoreLabel = 'Read More',
    ...rest
  }) => {
    return (
      <HFNCard
        {...rest}
        title={title}
        showProfileIcon
        description={
          <CardDescription
            subtitle={subtitle}
            description={description}
            readMoreUrl={readMoreUrl}
            readMoreNewTab={readMoreNewTab}
            readMoreLabel={readMoreLabel}
          />
        }
      />
    );
  }
);
ProfileCard.displayName = 'HFNProfileCard';

export default ProfileCard;
