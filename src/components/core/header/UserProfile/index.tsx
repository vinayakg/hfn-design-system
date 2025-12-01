import React from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { HFNButton } from '../../button';

export interface UserProfileDropdownProps {
  user: {
    name: string;
    email: string;
    photo_url?: string;
    abhyas_stage?: string;
  };
  onSignOut: () => void;
  onMyAccount: () => void;
}

export default function UserProfile({
  user,
  onSignOut,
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
          <HFNButton variant="solid" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8 md:h-10 md:w-10">
              <AvatarImage src={user.photo_url} alt={user.name} />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          </HFNButton>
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
          <DropdownMenu.Item>
            <Button
              variant="outline"
              className="h-9 w-full rounded-lg border-gray-200 bg-white text-sm font-medium text-[#2E4049] hover:bg-gray-50"
              onClick={() => {}}
            >
              My Account
            </Button>
          </DropdownMenu.Item>

          <DropdownMenu.Item>
            <Button
              variant="outline"
              className="h-9 w-full rounded-lg border-gray-200 bg-white text-sm font-medium text-[#2E4049] hover:bg-gray-50"
              onClick={onSignOut}
            >
              Sign Out
            </Button>
          </DropdownMenu.Item>
        </div>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
