// src/components/core/confirm-dialog/index.tsx
import React from 'react';
import * as AlertDialog from '@radix-ui/react-alert-dialog';
import { ButtonProps, HFNButton } from '../button';
import { HFNIcon, IconName } from '../icon';
import { MODAL_Z_INDEX, OVERLAY_Z_INDEX } from '@/app/const';

type HorizontalAlign = 'center' | 'right';

export type ConfirmDialogProps = {
  trigger?: React.ReactNode;
  title: React.ReactNode;
  icon?: IconName;
  content?: React.ReactNode;
  buttonsAlign?: HorizontalAlign;

  confirmButtonProps?: Omit<ButtonProps, 'onClick'>;
  cancelButtonProps?: Omit<ButtonProps, 'onClick'>;

  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;

  onConfirm: () => void;
  onCancel?: () => void;
  onClose?: () => void;
};

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  trigger,
  title,
  icon,
  content,
  buttonsAlign = 'right',
  confirmButtonProps = {},
  cancelButtonProps = {},
  open,
  defaultOpen,
  onOpenChange,
  onConfirm,
  onCancel,
  onClose,
}) => {
  const justifyMap: Record<HorizontalAlign, string> = {
    center: 'justify-center',
    right: 'justify-end',
  };

  const handleOpenChange = (isOpen: boolean) => {
    onOpenChange?.(isOpen);
    if (!isOpen) onClose?.();
  };

  const defaultCancel: Omit<ButtonProps, 'onClick'> = {
    label: 'Cancel',
    variant: 'outline',
  };
  const defaultConfirm: Omit<ButtonProps, 'onClick'> = {
    label: 'Confirm',
  };

  return (
    <AlertDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={handleOpenChange}
    >
      {trigger && <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>}

      <AlertDialog.Portal>
        <AlertDialog.Overlay
          className={`fixed inset-0 bg-black/50 z-${OVERLAY_Z_INDEX}`}
        />
        <AlertDialog.Content
          className={`
            fixed top-1/2 left-1/2
            w-[90%] max-w-[450px]
            bg-white rounded
            transform -translate-x-1/2 -translate-y-1/2
            focus:outline-none
            overflow-hidden
            z-${MODAL_Z_INDEX}
          `}
        >
          <AlertDialog.Title className="m-0 text-[16px] p-6 font-medium flex items-center">
            {icon && (
              <span className="hfn-mr-3">
                <HFNIcon name={icon} size={18} color="currentColor" />
              </span>
            )}
            {title}
          </AlertDialog.Title>

          {content && (
            <AlertDialog.Description className="text-[14px] px-6 hfn-text-normal">
              {content}
            </AlertDialog.Description>
          )}

          <div className="p-6">
            <div className={`flex gap-2 ${justifyMap[buttonsAlign]}`}>
              <AlertDialog.Cancel asChild>
                <HFNButton
                  {...defaultCancel}
                  {...cancelButtonProps}
                  onClick={() => {
                    onCancel?.();
                  }}
                />
              </AlertDialog.Cancel>

              <AlertDialog.Action asChild>
                <HFNButton
                  {...defaultConfirm}
                  {...confirmButtonProps}
                  onClick={() => {
                    onConfirm();
                  }}
                />
              </AlertDialog.Action>
            </div>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};

ConfirmDialog.displayName = 'HFNConfirmDialog';
