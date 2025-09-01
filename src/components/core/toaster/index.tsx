// src/components/core/toaster/index.tsx
import * as React from 'react';
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast';
import closeIcon from '../../../assets/close.svg';

export type ToastPosition = 'top' | 'bottom';

// map each position to the appropriate Tailwind classes
const POSITION_CLASSES: Record<ToastPosition, string> = {
  top: '!top-0 right-0',
  bottom: '!bottom-0 right-0',
};

export type ToastVariant = 'default' | 'success' | 'error' | 'warning' | 'info';

export type ToastOptions = {
  title?: string;
  description?: string;
  variant?: ToastVariant;
  border?: boolean;
};

let _toast: ((opts: ToastOptions) => void) | null = null;
export function setToastFn(fn: (opts: ToastOptions) => void) {
  _toast = fn;
}

function show(opts: ToastOptions) {
  if (_toast) {
    _toast(opts);
  } else {
    console.warn('Toaster not mounted. Wrap your app in <ToasterProvider />');
  }
}

export const toaster = {
  show,
  success: (title: string, description?: string, border?: boolean) =>
    show({ variant: 'success', title, description, border }),
  error: (title: string, description?: string, border?: boolean) =>
    show({ variant: 'error', title, description, border }),
  warning: (title: string, description?: string, border?: boolean) =>
    show({ variant: 'warning', title, description, border }),
  info: (title: string, description?: string, border?: boolean) =>
    show({ variant: 'info', title, description, border }),
  default: (title: string, description?: string, border?: boolean) =>
    show({ variant: 'default', title, description, border }),
};

const VARIANT_ICON: Record<ToastVariant, string> = {
  default: '#19212C',
  success: '#008A00',
  error: '#F04438',
  warning: '#DB6C30',
  info: '#003399',
};

// This is your existing provider
export function ToasterProvider({
  children,
  position = 'top',
}: {
  children: React.ReactNode;
  /**
   * position of the toasts on screen
   * @default "top-right"
   */
  position?: ToastPosition;
}) {
  const [toasts, setToasts] = React.useState<
    Array<{ id: number } & ToastOptions>
  >([]);
  const toastCount = React.useRef(0);

  const toast = React.useCallback((opts: ToastOptions) => {
    const id = ++toastCount.current;
    setToasts((prev) => [...prev, { id, ...opts }]);
    // auto-dismiss
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 50000);
  }, []);

  React.useEffect(() => {
    setToastFn(toast);
  }, [toast]);

  const handleClose = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastProvider>
      {children}

      {toasts.map((t) => {
        const iconColor = VARIANT_ICON[t.variant ?? 'default'];
        let customClass =
          t.variant === 'success'
            ? 'border-[#008A00] bg-[#E6F3E6]'
            : t.variant === 'error'
              ? 'border-[#F04438] bg-[#FEECEB]'
              : t.variant === 'warning'
                ? 'border-[#DB6C30] bg-[#FBF0EA]'
                : t.variant === 'info'
                  ? 'border-[#039] bg-[#E6EBF5]'
                  : 'border-[#E8E8E9] bg-white';
        customClass = `${customClass} ${t.border ? ` border` : ` border-none`} `;
        return (
          <Toast key={t.id} duration={50000} className={customClass}>
            <div className="flex items-start space-x-3">
              {/* <HFNIcon name="compass" color={iconColor} size={18} className="mt-1" />  */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M9 9.9C8.745 9.9 8.53125 9.81375 8.35875 9.64125C8.18625 9.46875 8.1 9.255 8.1 9C8.1 8.745 8.18625 8.53125 8.35875 8.35875C8.53125 8.18625 8.745 8.1 9 8.1C9.255 8.1 9.46875 8.18625 9.64125 8.35875C9.81375 8.53125 9.9 8.745 9.9 9C9.9 9.255 9.81375 9.46875 9.64125 9.64125C9.46875 9.81375 9.255 9.9 9 9.9ZM9 18C7.755 18 6.585 17.7638 5.49 17.2912C4.395 16.8187 3.4425 16.1775 2.6325 15.3675C1.8225 14.5575 1.18125 13.605 0.70875 12.51C0.23625 11.415 0 10.245 0 9C0 7.755 0.23625 6.585 0.70875 5.49C1.18125 4.395 1.8225 3.4425 2.6325 2.6325C3.4425 1.8225 4.395 1.18125 5.49 0.70875C6.585 0.23625 7.755 0 9 0C10.245 0 11.415 0.23625 12.51 0.70875C13.605 1.18125 14.5575 1.8225 15.3675 2.6325C16.1775 3.4425 16.8187 4.395 17.2912 5.49C17.7638 6.585 18 7.755 18 9C18 10.245 17.7638 11.415 17.2912 12.51C16.8187 13.605 16.1775 14.5575 15.3675 15.3675C14.5575 16.1775 13.605 16.8187 12.51 17.2912C11.415 17.7638 10.245 18 9 18ZM9 16.2C11.01 16.2 12.7125 15.5025 14.1075 14.1075C15.5025 12.7125 16.2 11.01 16.2 9C16.2 6.99 15.5025 5.2875 14.1075 3.8925C12.7125 2.4975 11.01 1.8 9 1.8C6.99 1.8 5.2875 2.4975 3.8925 3.8925C2.4975 5.2875 1.8 6.99 1.8 9C1.8 11.01 2.4975 12.7125 3.8925 14.1075C5.2875 15.5025 6.99 16.2 9 16.2ZM9 16.2C6.99 16.2 5.2875 15.5025 3.8925 14.1075C2.4975 12.7125 1.8 11.01 1.8 9C1.8 6.99 2.4975 5.2875 3.8925 3.8925C5.2875 2.4975 6.99 1.8 9 1.8C11.01 1.8 12.7125 2.4975 14.1075 3.8925C15.5025 5.2875 16.2 6.99 16.2 9C16.2 11.01 15.5025 12.7125 14.1075 14.1075C12.7125 15.5025 11.01 16.2 9 16.2ZM10.5075 10.935C10.5975 10.89 10.68 10.83 10.755 10.755C10.83 10.68 10.89 10.5975 10.935 10.5075L13.5675 4.8825C13.6425 4.7325 13.6237 4.60125 13.5112 4.48875C13.3987 4.37625 13.2675 4.3575 13.1175 4.4325L7.4925 7.065C7.4025 7.11 7.32 7.17 7.245 7.245C7.17 7.32 7.11 7.4025 7.065 7.4925L4.4325 13.1175C4.3575 13.2675 4.37625 13.3987 4.48875 13.5112C4.60125 13.6237 4.7325 13.6425 4.8825 13.5675L10.5075 10.935Z"
                  fill={iconColor}
                />
              </svg>
              <div className="flex flex-col flex-1">
                {t.title && (
                  <ToastTitle className="text-[16px] font-normal hfn-pb-2 leading-tight">
                    {t.title}
                  </ToastTitle>
                )}
                {t.description && (
                  <ToastDescription className="text-[14px] font-normal hfn-pb-2 leading-tight">
                    {t.description}
                  </ToastDescription>
                )}
              </div>
              <ToastClose
                onClick={() => handleClose(t.id)}
                className="ml-3 cursor-pointer self-center"
              >
                <img
                  src={closeIcon}
                  width="18"
                  alt={`${t.variant ?? 'default'} icon`}
                  className="w-5 h-5 flex-shrink-0"
                />
              </ToastClose>
            </div>
          </Toast>
        );
      })}

      <ToastViewport className={`${POSITION_CLASSES[position]} z-[100]`} />
    </ToastProvider>
  );
}

// Here’s your new declarative component:
export type ToasterProps = {
  severity: ToastVariant;
  summary: string;
  detail?: string;
  display: boolean;
  bordered?: boolean;
};

export function Toaster({
  severity,
  summary,
  detail,
  display,
  bordered = true,
}: ToasterProps) {
  // keep track so we only fire once per display = true
  const didShow = React.useRef(false);

  React.useEffect(() => {
    if (display && !didShow.current) {
      didShow.current = true;
      // pick the right method on toaster
      toaster[severity](summary, detail, bordered);
    }
    // reset when display goes back to false
    if (!display) {
      didShow.current = false;
    }
  }, [display, severity, summary, detail, bordered]);

  return null;
}

Toaster.displayName = 'HFNToaster';
