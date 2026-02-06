import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

type SkeletonType = 'profile' | 'line' | 'box';
type SkeletonSize = 'sm' | 'md' | 'lg' | 'xl';

export type SkeletonItem = {
  type: SkeletonType;
  count?: number;
  size?: SkeletonSize;
  className?: string;
};

export type SkeletonDataProps = {
  skeletonWrapper?: string;
  data: SkeletonItem[];
};

const SIZE_MAP = {
  sm: {
    profile: 'h-10 w-10',
    line: 'h-3 w-full',
    box: 'h-24 w-full',
  },
  md: {
    profile: 'h-12 w-12',
    line: 'h-4 w-full',
    box: 'h-40 w-full',
  },
  lg: {
    profile: 'h-16 w-16',
    line: 'h-4 w-full',
    box: 'h-56 w-full',
  },
  xl: {
    profile: 'h-20 w-20',
    line: 'h-5 w-full',
    box: 'h-72 w-full',
  },
};

const renderSkeleton = (item: SkeletonItem, index: number) => {
  const { type, count, size, className } = item;

  const sizes = SIZE_MAP[size];

  switch (type) {
    case 'profile':
      return Array.from({ length: count }).map((_, i) => (
        <div
          key={`${type}-${index}-${i}`}
          className={cn('space-y-3 flex gap-3 flex-col')}
        >
          <div className="flex items-center gap-3">
            <Skeleton
              className={cn(
                sizes.profile,
                'shrink-0 rounded-full bg-gray-50',
                className
              )}
            />
            <div className="space-y-2 w-full">
              <Skeleton className={cn(sizes.line, 'bg-gray-50', className)} />
              <Skeleton className={cn(sizes.line, 'bg-gray-50', className)} />
            </div>
          </div>
          <Skeleton
            className={cn(sizes.box, 'rounded-md bg-gray-50', className)}
          />
        </div>
      ));

    case 'line':
      return Array.from({ length: count }).map((_, i) => (
        <Skeleton
          key={`${type}-${index}-${i}`}
          className={cn(sizes.line, 'rounded-md bg-gray-50', className)}
        />
      ));

    case 'box':
      return Array.from({ length: count }).map((_, i) => (
        <Skeleton
          key={`${type}-${index}-${i}`}
          className={cn(sizes.box, 'rounded-md bg-gray-50', className)}
        />
      ));

    default:
      return null;
  }
};

export const SkeletonModule: React.FC<{
  skeletonData: SkeletonDataProps;
}> = ({ skeletonData }) => {
  const { skeletonWrapper, data } = skeletonData;

  return (
    <div className={cn('w-full', skeletonWrapper)}>
      {data.map((item, index) => (
        <div key={index} className="space-y-8">
          {renderSkeleton(item, index)}
        </div>
      ))}
    </div>
  );
};

SkeletonModule.displayName = 'HFNSkeleton';
