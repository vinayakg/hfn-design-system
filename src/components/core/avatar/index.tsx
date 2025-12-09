import React from 'react';
import * as RadixAvatar from '@radix-ui/react-avatar';
import './style.scss';
import { HFNIcon } from '../icon';

// available sizes
export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
// status types
export type AvatarStatus = 'online' | 'offline' | 'away';

const sizeMap: Record<AvatarSize, string> = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
  xl: 'w-14 h-14',
};
const statusMap: Record<AvatarStatus, string> = {
  online: 'hfn-bg-semantic-success border-white',
  offline: 'bg-gray-400 border-white',
  away: 'bg-yellow-400 border-white',
};

/** 1) Base avatar (default) */
type DefaultProps = Omit<
  React.ComponentPropsWithoutRef<typeof RadixAvatar.Root>,
  'children'
> & {
  variant?: 'default';
  src?: string;
  alt?: string;
  fallbackText?: string;
  size?: AvatarSize;
  status?: AvatarStatus;
  className?: string;
  placeholder?: boolean; // ← new prop
  // forbid group & withLabel keys
  children?: never;
  max?: number;
  onAdd?: never;
  name?: string;
  email?: string;
};

/** 2) AvatarGroup */
type GroupProps = {
  variant: 'group';
  children: React.ReactElement<DefaultProps>[];
  max?: number;
  count?: number;
  size?: AvatarSize;
  onAdd?: () => void;
  // forbid default & withLabel keys
  src?: never;
  alt?: never;
  fallbackText?: never;
  status?: never;
  name?: never;
  email?: never;
  className?: never;
};

/** 3) AvatarWithLabel */
type WithLabelProps = {
  variant: 'withLabel';
  name: string;
  email?: string;
  src?: string;
  alt?: string;
  fallbackText?: string;
  size?: AvatarSize;
  count?: number;
  status?: AvatarStatus;
  placeholder?: boolean;
  // forbid default & group keys
  children?: never;
  max?: never;
  onAdd?: never;
  className?: never;
};

export type AvatarProps = DefaultProps | GroupProps | WithLabelProps;

export const Avatar: React.FC<AvatarProps> = (props) => {
  // 1) group variant
  if (props.variant === 'group') {
    const { children, max = 3, size = 'md', onAdd } = props;
    const total = children.length;
    const visible = children.slice(0, max);
    const overflow = total - max;

    return (
      <div className="flex -space-x-2">
        {visible.map((child, i) =>
          React.cloneElement(child, {
            key: `av-${i}`,
            size,
            className: 'ring-2 ring-white',
          })
        )}
        {overflow > 0 && (
          <Avatar
            variant="default"
            size={size}
            fallbackText={`+${overflow}`}
            className="ring-2 ring-white bg-gray-500"
          />
        )}
        {onAdd && (
          <Avatar
            variant="default"
            size={size}
            src=".../../src/assets/images/avatar-add.svg"
            className="ring-2 ring-white cursor-pointer"
            onClick={onAdd}
          />
        )}
      </div>
    );
  }

  // 2) withLabel variant
  if (props.variant === 'withLabel') {
    const {
      name,
      email,
      src,
      alt,
      fallbackText,
      size,
      status,
      placeholder = false,
    } = props;
    return (
      <div className="flex items-center space-x-3">
        <Avatar
          variant="default"
          src={src}
          alt={alt || name}
          fallbackText={fallbackText}
          size={size}
          status={status}
          placeholder={placeholder}
        />
        <div className="flex flex-col leading-tight">
          <span className="text-base font-medium">{name}</span>
          {email && <span className="text-sm text-gray-500">{email}</span>}
        </div>
      </div>
    );
  }

  // 3) default avatar
  const {
    src,
    alt = '',
    fallbackText,
    size = 'md',
    status,
    className = '',
    placeholder = false,
    ...rest
  } = props as DefaultProps;
  // build initials if needed
  const initials =
    fallbackText ||
    alt
      .split(' ')
      .map((w) => w[0]?.toUpperCase() || '')
      .join('')
      .slice(0, 2);

  return (
    <div className="relative inline-block">
      <RadixAvatar.Root
        className={`relative inline-block overflow-hidden rounded-full ${sizeMap[size]} ${className}`}
        {...rest}
      >
        {/* if placeholder=true we never render an <img> */}
        {!placeholder && src && (
          <RadixAvatar.Image
            src={src}
            alt={alt}
            className="object-cover w-full h-full"
          />
        )}

        <RadixAvatar.Fallback
          delayMs={placeholder ? 0 : 600}
          className="
            flex items-center justify-center
            bg-[var(--theme-notification-bg,#E5E7EB)]
            text-[var(--theme-color-primary,#1F2937)]
            w-full h-full
          "
        >
          {placeholder ? (
            <HFNIcon
              name="user"
              className="w-2/3 h-2/3 text-gray-400"
              size={20}
            />
          ) : (
            initials
          )}
        </RadixAvatar.Fallback>
      </RadixAvatar.Root>

      {status && (
        <span
          className={`
            w-3 h-3
            absolute
            bottom-0 right-1
            -translate-y-1/2
            translate-x-1/2
            rounded-full
            ${statusMap[status]}
          `}
        />
      )}
    </div>
  );
};

Avatar.displayName = 'HFNAvatar';
