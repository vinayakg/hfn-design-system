import React, { forwardRef } from 'react';
import clsx from 'clsx';
import { HFNIcon, IconName } from '../icon';

export type CornerPosition =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';
export type OverlayPosition = CornerPosition | 'top-full' | 'bottom-full';

export interface OverlayConfig {
  content: React.ReactNode;
  position?: OverlayPosition;
  bgClassName?: string;
  textClassName?: string;
  className?: string;
}

export interface ActionIcon {
  name: IconName;
  title?: string;
  onClick?: () => void;
  size?: number;
  colorClassName?: string;
}

export interface OverlayIcon {
  name: IconName;
  position?: CornerPosition;
  size?: number;
  colorClassName?: string;
  onClick?: () => void;
  bgClassName?: string;
  shapeClassName?: string;
  className?: string;
}

export interface CardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  imageSrc?: string;
  imageHeight?: string;
  imageAlt?: string;
  imageWrapperClass?: string;
  overlays?: OverlayConfig[];
  overlayIcons?: OverlayIcon[];
  title?: string | React.ReactNode;
  rating?: number;
  actions?: ActionIcon[];
  description?: React.ReactNode;
  moreContent?: React.ReactNode;
  width?: string | number;
  cardContentClassName?: string;
  showProfileIcon?: boolean;
  contentPosition?: 'top' | 'left' | 'right' | 'bottom';
  imagePosition?: 'top' | 'middle' | 'bottom';
  /** When true, applies hfn-shadow-z8. Set to false to remove card shadow. Default true. */
  showShadow?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      width,
      contentPosition = 'bottom',
      className,
      imageSrc = '',
      imageHeight = '',
      imageAlt = '',
      imagePosition = 'top',
      imageWrapperClass = '',
      overlays = [],
      overlayIcons = [],
      title,
      rating,
      actions = [],
      description,
      moreContent,
      cardContentClassName,
      showProfileIcon,
      showShadow = true,
      ...rest
    },
    ref
  ) => {
    const widthClass = imageHeight ? `h-[${imageHeight}]` : 'h-full';
    // map corners to Tailwind absolute positions
    const cornerMap: Record<CornerPosition, string> = {
      'top-left': 'top-4 left-2',
      'top-right': 'top-4 right-2',
      'bottom-left': 'bottom-2 left-2',
      'bottom-right': 'bottom-2 right-2',
    };
    // map full-width positions
    const fullMap: Record<'top-full' | 'bottom-full', string> = {
      'top-full': 'top-0 left-0 w-full',
      'bottom-full': 'bottom-0 left-0 w-full',
    };

    const isHorizontal =
      contentPosition === 'left' || contentPosition === 'right';
    const flexDir = isHorizontal
      ? contentPosition === 'left'
        ? 'flex-row-reverse'
        : 'flex-row'
      : contentPosition === 'top'
        ? 'flex-col-reverse'
        : 'flex-col';

    const renderImageBlock = () => {
      return (
        <div className={`card-image relative flex-shrink-0`}>
          <div className={imageWrapperClass}>
            <img
              src={imageSrc}
              alt={imageAlt}
              className={`rounded-t-[8px] object-cover ${widthClass} w-full`}
              loading="lazy"
            />
          </div>

          {/* dynamic overlays */}
          {overlays.map((ovl, i) => {
            // pick position class
            const pos =
              ovl.position && ovl.position.endsWith('-full')
                ? fullMap[ovl.position as 'top-full' | 'bottom-full']
                : cornerMap[ovl.position as CornerPosition] ||
                  fullMap['bottom-full'];

            return (
              <div
                key={i}
                className={clsx(
                  'absolute px-2 py-2',
                  pos,
                  ovl.bgClassName || 'bg-black/50',
                  ovl.textClassName || 'text-white',
                  ovl.className
                )}
              >
                {ovl.content}
              </div>
            );
          })}

          {/* legacy corner icons (optional) */}
          {overlayIcons.map(
            (
              {
                name,
                position = 'top-left',
                size,
                colorClassName,
                bgClassName,
                shapeClassName,
                onClick,
                className,
              },
              i
            ) => (
              <div
                key={i}
                onClick={onClick}
                className={clsx(
                  'absolute px-2 py-1 cursor-pointer transition hover:brightness-150',
                  cornerMap[position],
                  bgClassName ?? 'bg-white bg-white/90',
                  shapeClassName ?? 'rounded-full',
                  className
                )}
              >
                <HFNIcon name={name} size={size} color={colorClassName} />
              </div>
            )
          )}
          {showProfileIcon && (
            <div
              className={clsx(
                'absolute bg-white hfn-p-2 hfn-shadow-z1',
                'bottom-7 right-10',
                'translate-y-full'
              )}
            >
              <HFNIcon
                name="opening-double-quotes"
                fill="#F79009"
                color="#F79009"
                size={30}
              />
            </div>
          )}
        </div>
      );
    };

    return (
      <div
        className={clsx(
          'card',
          'flex',
          showShadow && 'hfn-shadow-z8',
          flexDir,
          className
        )}
        style={{ width }}
        ref={ref}
        {...rest}
      >
        {/* 1) IMAGE  OVERLAYS */}
        {imageSrc && imagePosition === 'top' && renderImageBlock()}

        <div
          className={clsx(
            'card-content',
            'flex flex-col flex-1 min-h-0',
            cardContentClassName
          )}
        >
          {/* 2) TITLE  RATING */}
          {title && (
            <div className="flex items-center justify-between hfn-pt-4 flex-shrink-0">
              {typeof title === 'string' ? (
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  {title}
                </h3>
              ) : (
                title
              )}
              {rating != null && (
                <div className="flex items-center space-x-1 ml-2">
                  <HFNIcon
                    name="star"
                    size={16}
                    className="inline-block text-yellow-500"
                  />
                  <span className="text-xs">{rating.toFixed(1)}</span>
                </div>
              )}
            </div>
          )}

          {imageSrc && imagePosition === 'middle' && renderImageBlock()}

          {/* 4) DESCRIPTION */}
          {description && (
            <div className="text-gray-600 dark:text-gray-400 text-sm font-normal flex-1 min-h-0">
              {description}
            </div>
          )}

          {/* 3) ACTION ICONS */}
          {actions.length > 0 && (
            <div className="flex items-center justify-center hfn-pt-4 flex-shrink-0">
              {actions.map(
                ({ name, title, onClick, size, colorClassName }, i) => (
                  <div key={i} className="flex flex-col items-center mx-2">
                    <button
                      onClick={onClick}
                      type="button"
                      className="hfn-p-1 cursor-pointer rounded"
                    >
                      <HFNIcon name={name} size={size} color={colorClassName} />
                    </button>
                    {title && <span className="mt-1 text-sm">{title}</span>}
                  </div>
                )
              )}
            </div>
          )}

          {/* 4) More */}
          {moreContent && (
            <div className="flex-1 min-h-0 flex flex-col">{moreContent}</div>
          )}

          {imageSrc && imagePosition === 'bottom' && renderImageBlock()}
        </div>
      </div>
    );
  }
);

Card.displayName = 'Card';
