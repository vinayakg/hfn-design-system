import React from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ButtonProps, HFNButton } from '../../button';

export interface UserProfileDropdownProps {
  user: {
    name: string;
    email: string;
    photo_url?: string;
    abhyas_stage?: string;
    display_avatar?: boolean;
  };
  onSignOut: () => void;
  myAccountButton?: ButtonProps | null;
}

export default function UserProfile({
  user,
  onSignOut,
  myAccountButton,
}: UserProfileDropdownProps) {
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <HFNButton variant="solid" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8 md:h-10 md:w-10">
            <AvatarImage src={user.photo_url} alt={user.name} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </HFNButton>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content
        className="mt-[4px] w-[280px] rounded-lg bg-white p-4 shadow-md"
        align="end"
        sideOffset={4}
      >
        {/* User info */}
        <div className="flex items-center gap-3 pb-3">
          {user?.display_avatar && (
            <HFNButton
              variant="solid"
              className="relative h-8 w-8 rounded-full"
            >
              <Avatar className="h-8 w-8 md:h-10 md:w-10">
                <AvatarImage src={user.photo_url} alt={user.name} />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            </HFNButton>
          )}
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-[#2E4049]">
              {user.name}
            </span>
            {user?.email && (
              <span
                className="w-[190px] truncate text-sm text-[#475569]"
                title={user.email}
              >
                {user.email}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 pt-3">
          {myAccountButton && (
            <DropdownMenu.Item>
              <HFNButton
                label="My Account"
                variant="solid"
                className="w-full"
                {...myAccountButton}
              />
            </DropdownMenu.Item>
          )}

          <DropdownMenu.Item>
            <HFNButton
              label="Sign Out"
              variant="outline"
              className="w-full hfn-mt-2"
              onClick={onSignOut}
            />
          </DropdownMenu.Item>
        </div>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
