import * as React from 'react';
import { Drawer, DrawerContent } from '@/components/ui/drawer';
import { HFNIcon } from '../icon';

export interface DrawerProps {
  content: React.ReactNode | string;
  drawerSides: 'top' | 'bottom' | 'left' | 'right';
  open: boolean;
  onClose: () => void;
  title: React.ReactNode | string;
  closeOnOutsideClick: boolean;
  drawerWidth?: 'sm' | 'md' | 'lg';
}

export function DrawerModule({
  content,
  drawerSides,
  open,
  onClose,
  title,
  closeOnOutsideClick,
  drawerWidth,
}: DrawerProps) {
  return (
    <Drawer
      direction={drawerSides}
      open={open}
      dismissible={closeOnOutsideClick}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
    >
      <DrawerContent
        className="bg-white border-none !rounded-none p-5 overflow-y-auto overflow-x-hidden"
        onInteractOutside={(e) => {
          if (!closeOnOutsideClick) {
            e.preventDefault();
          }
        }}
        drawerWidth={drawerWidth}
      >
        <div className="flex flex-row justify-between items-start gap-2">
          <span className="break-all">{title}</span>
          <span
            onClick={onClose}
            className="p-2 rounded-full flex justigy-center items-center hover:bg-gray-50 cursor-pointer"
          >
            <HFNIcon color="#000000" name="x" size={16} />
          </span>
        </div>

        <div>{content}</div>
      </DrawerContent>
    </Drawer>
  );
}

DrawerModule.displayName = 'HFNDrawer';
