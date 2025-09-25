import React, { FC, memo } from 'react';
import { HFNCard, HFNCardProps, HFNIcon } from '../../../index';
import { SmartLink } from '@/components/shared/SmartLink';

export interface NewsCardProps
  extends Omit<HFNCardProps, 'title' | 'description' | 'actions'> {
  title: string | React.ReactNode;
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
  readMoreNewTab?: boolean;
  readMoreLabel?: string;
}> = ({
  subtitle,
  description,
  readMoreUrl,
  readMoreNewTab,
  readMoreLabel,
}) => {
  return (
    <div>
      <div className="opacity-70">
        {subtitle}
        {description && <div>{description}</div>}
      </div>
      {readMoreUrl && (
        <SmartLink
          href={readMoreUrl}
          newTab={readMoreNewTab || false}
          className="font-bold text-[var(--theme-color-primary)] flex justify-end hfn-pt-2"
        >
          {readMoreLabel}
        </SmartLink>
      )}
    </div>
  );
};
CardDescription.displayName = 'CardDescription';

const NewsCard: FC<NewsCardProps> = memo(
  ({ title, description, date, ...cardProps }) => {
    const formattedDate =
      typeof date === 'string' ? date : date.toLocaleDateString();
    const newTitle = (
      <div>
        <div className="flex items-center hfn-py-2">
          <HFNIcon name="calendar" size={20} />
          <div>
            <p className="hfn-pl-2">{formattedDate}</p>
          </div>
        </div>
        {title}
      </div>
    );

    return (
      <HFNCard
        {...cardProps}
        title={newTitle}
        description={
          <CardDescription
            description={description}
            readMoreUrl={cardProps.readMoreUrl}
            readMoreNewTab={cardProps.readMoreNewTab}
            readMoreLabel={cardProps.readMoreLabel}
          />
        }
      />
    );
  }
);

NewsCard.displayName = 'NewsCard';
export default NewsCard;
