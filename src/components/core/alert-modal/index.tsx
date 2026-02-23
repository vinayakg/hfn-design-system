import React from 'react';
import * as RadixDialog from '@radix-ui/react-dialog';
import { HFNIcon, IconName } from '../icon';
import { ButtonProps, HFNButton } from '../button';
import clsx from 'clsx';
import { MODAL_Z_INDEX, OVERLAY_Z_INDEX } from '@/app/const';

export type Align = 'left' | 'center';

export type AlertModalProps = {
  trigger?: React.ReactNode;
  title?: React.ReactNode;
  icon?: IconName;
  children?: React.ReactNode;
  defaultHeader?: boolean;
  defaultFooter?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onCancel?: () => void;
  onClose?: () => void;
  cancelButtonProps?: Omit<ButtonProps, 'onClick'>;
  showCloseButton?: boolean;
  footerVariant?: 'default' | 'full-w';
  align?: Align;
};

export const AlertModal: React.FC<AlertModalProps> = ({
  trigger,
  title,
  icon,
  children,
  defaultHeader = true,
  defaultFooter = true,
  open,
  defaultOpen,
  onCancel,
  onOpenChange,
  onClose,
  cancelButtonProps = {},
  showCloseButton = true,
  footerVariant = 'default',
  align = 'left',
}) => {
  // Handle controlled/uncontrolled open  fire onClose when it actually closes.
  const handleOpenChange = (isOpen: boolean) => {
    onOpenChange?.(isOpen);
    if (!isOpen) onClose?.();
  };

  // root container for default footer buttons
  const rootClass = clsx('flex gap-2 p-6', {
    'flex-col': footerVariant === 'full-w',
    'justify-end': footerVariant === 'default' && align === 'left',
    'justify-center': footerVariant === 'default' && align === 'center',
  });

  const btnWidthClass = {
    default: '',
    'full-w': 'w-full',
    'half-w': 'w-1/2',
  }[footerVariant];

  // default button props (we Omit<'onClick'> above)
  const defaultCancel: Omit<ButtonProps, 'onClick'> = {
    label: 'Cancel',
    variant: 'outline',
  };

  return (
    <RadixDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={handleOpenChange}
    >
      {trigger && <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger>}

      <RadixDialog.Portal>
        <RadixDialog.Overlay
          className={`fixed inset-0 bg-black/50 z-${OVERLAY_Z_INDEX}`}
        />

        <RadixDialog.Content
          onInteractOutside={(e) => {
            e.preventDefault();
          }}
          onEscapeKeyDown={(e) => {
            e.preventDefault();
          }}
          className={`
            fixed top-1/2 left-1/2
            w-[90%] max-w-md
            bg-white rounded-lg
            shadow-lg
            transform -translate-x-1/2 -translate-y-1/2
            focus:outline-none
            overflow-hidden
             z-${MODAL_Z_INDEX}
          `}
        >
          {/* HEADER */}
          {defaultHeader && (title || icon) && (
            <RadixDialog.Title asChild>
              <div
                // Make this the centering container
                className={clsx(
                  'relative flex items-center w-full p-6 font-medium text-[16px]',
                  {
                    'justify-start': align === 'left',
                    'justify-center': align === 'center',
                  }
                )}
              >
                {/* Icon + Title will now truly sit in the center (or left if you asked) */}
                <div className="flex items-center gap-2">
                  {icon && (
                    <HFNIcon name={icon} size={18} color="currentColor" />
                  )}
                  {title}
                </div>

                {showCloseButton && (
                  <RadixDialog.Close asChild>
                    <button
                      aria-label="Close"
                      // absolutely position the X so it never disturbs your centering
                      className="absolute top-1/2 right-6 -translate-y-1/2 inline-flex items-center justify-center 
                                w-8 h-8 rounded-full hover:bg-gray-200 focus:outline-none cursor-pointer"
                    >
                      <HFNIcon name="x" size={16} color="currentColor" />
                    </button>
                  </RadixDialog.Close>
                )}
              </div>
            </RadixDialog.Title>
          )}

          {/* CONTENT */}
          <RadixDialog.Description asChild>
            <div
              className={clsx('text-sm hfn-text-normal', {
                'text-left': align === 'left',
                'text-center': align === 'center',
              })}
            >
              {children}
            </div>
          </RadixDialog.Description>

          {/* DEFAULT FOOTER (only when no custom footer) */}
          {defaultFooter && (
            <div className={rootClass}>
              <HFNButton
                {...defaultCancel}
                {...cancelButtonProps}
                className={clsx(btnWidthClass, cancelButtonProps.className)}
                onClick={() => onCancel?.()}
              >
                {cancelButtonProps.children ?? 'Cancel'}
              </HFNButton>
            </div>
          )}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
};

AlertModal.displayName = 'HFNAlertModal';
