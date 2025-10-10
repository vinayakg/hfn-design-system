import React, { memo, useMemo, FC } from 'react';
import { HFNCard, HFNCardProps, HFNIcon } from '../../../index';
import { SmartLink } from '@/components/shared/SmartLink';

export interface NewsCardProps
  extends Omit<HFNCardProps, 'title' | 'description' | 'actions'> {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  description?: React.ReactNode;
  readMoreUrl?: string;
  readMoreNewTab?: boolean;
  readMoreLabel?: string;
  date: string | Date;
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

export const NewsCard: FC<NewsCardProps> = memo(
  ({
    title,
    subtitle,
    description,
    date,
    readMoreUrl,
    readMoreNewTab = false,
    readMoreLabel = 'Read More',
    ...rest
  }) => {
    // only recalc when date changes
    const formattedDate = useMemo(
      () => (typeof date === 'string' ? date : date.toLocaleDateString()),
      [date]
    );

    // only rebuild this JSX if either date or title changes
    const cardTitle = useMemo(
      () => (
        <div>
          <div className="flex items-center hfn-py-2">
            <HFNIcon name="calendar" size={20} />
            <p className="hfn-pl-2">{formattedDate}</p>
          </div>
          {title}
        </div>
      ),
      [formattedDate, title]
    );

    return (
      <HFNCard
        {...rest}
        title={cardTitle}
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
NewsCard.displayName = 'HFNNewsCard';

export default NewsCard;
