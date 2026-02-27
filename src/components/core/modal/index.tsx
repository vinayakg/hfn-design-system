import React from 'react';
import * as RadixDialog from '@radix-ui/react-dialog';
import { HFNIcon, IconName } from '../icon';
import { MODAL_Z_INDEX, OVERLAY_Z_INDEX } from '@/app/const';

export type ModalProps = {
  trigger?: React.ReactNode;
  title?: React.ReactNode;
  /** Icon name (string) or custom React node */
  icon?: IconName | React.ReactNode;
  children?: React.ReactNode;
  defaultHeader?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onClose?: () => void;
  closeOnInteractOutside?: boolean;
  closeOnEscapeKeyDown?: boolean;
  showCloseButton?: boolean;
  /** Modal width (e.g. '400px', '90%', '32rem'). Default: 90% with max-w-md */
  width?: string;
  /** Modal height (e.g. '400px', '80vh', 'auto'). Default: auto */
  height?: string;
};

export const Modal: React.FC<ModalProps> = ({
  trigger,
  title,
  icon,
  children,
  defaultHeader = true,
  open,
  defaultOpen,
  onOpenChange,
  onClose,
  showCloseButton = true,
  closeOnInteractOutside = true,
  closeOnEscapeKeyDown = true,
  width,
  height,
}) => {
  // Handle controlled/uncontrolled open  fire onClose when it actually closes.
  const handleOpenChange = (isOpen: boolean) => {
    onOpenChange?.(isOpen);
    if (!isOpen) onClose?.();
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
            if (!closeOnInteractOutside) e.preventDefault();
          }}
          onEscapeKeyDown={(e) => {
            if (!closeOnEscapeKeyDown) e.preventDefault();
          }}
          className={`
            fixed top-1/2 left-1/2
            bg-white rounded-lg
            shadow-lg
            transform -translate-x-1/2 -translate-y-1/2
            focus:outline-none
            overflow-hidden
            z-${MODAL_Z_INDEX}
          `}
          style={{
            width: width ?? '90%',
            maxWidth: width ? undefined : '28rem',
            ...(height && { height }),
          }}
        >
          {/* HEADER */}
          {defaultHeader && (title || icon) && (
            <RadixDialog.Title asChild>
              <div className="flex items-center justify-between p-6 w-full font-medium text-[16px]">
                {/* the title  icon flex is now purely centered if align==='center' */}
                <div className={'flex items-center gap-2'}>
                  {icon &&
                    (typeof icon === 'string' ? (
                      <HFNIcon
                        name={icon as IconName}
                        size={18}
                        color="currentColor"
                      />
                    ) : (
                      icon
                    ))}
                  {title}
                </div>
                {/* absolute close button no longer disturbs the centering */}
                {showCloseButton && (
                  <RadixDialog.Close asChild>
                    <button
                      aria-label="Close"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-200 focus:outline-none cursor-pointer"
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
            <div className="text-sm hfn-text-normal">{children}</div>
          </RadixDialog.Description>
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
};

Modal.displayName = 'HFNModal';
