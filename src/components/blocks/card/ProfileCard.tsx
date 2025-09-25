import React, { FC, memo } from 'react';
import { HFNCard, HFNCardProps } from '../../../index';
import { SmartLink } from '@/components/shared/SmartLink';

export interface ProfileCardProps
  extends Omit<HFNCardProps, 'title' | 'description' | 'actions'> {
  title: string | React.ReactNode;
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
    <div className="opacity-70">
      {subtitle}
      {(description || readMoreUrl) && (
        <div>
          {description}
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
      )}
    </div>
  );
};
CardDescription.displayName = 'CardDescription';

const ProfileCard: FC<ProfileCardProps> = memo(
  ({ title, subtitle, description, ...cardProps }) => (
    <HFNCard
      {...cardProps}
      title={title}
      showProfileIcon
      description={
        <CardDescription subtitle={subtitle} description={description} />
      }
    />
  )
);

ProfileCard.displayName = 'ProfileCard';
export default ProfileCard;
