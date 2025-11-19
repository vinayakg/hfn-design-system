import * as React from 'react';
import { Textarea as ShadcnTextarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

// grab props directly off the Shadcn component
type ShadcnTextareaProps = React.ComponentPropsWithoutRef<
  typeof ShadcnTextarea
>;

export interface TextareaProps extends ShadcnTextareaProps {
  /**
   * an optional wrapper classname if you want to position
   * labels/errors/etc around the textarea
   */
  wrapperClassName?: string;
  error?: boolean;
  readonly?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ wrapperClassName, className, error, readonly, ...props }, ref) => (
    <div className={wrapperClassName}>
      <ShadcnTextarea
        readOnly={readonly}
        ref={ref}
        className={cn(
          // base styles
          'min-h-[120px] w-full rounded-md px-3 py-2 font-sans text-base leading-relaxed',
          error
            ? 'border border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
            : 'border border-gray-300 focus:border-gray-400 focus:ring-1 focus:ring-indigo-200',
          className
        )}
        {...props}
      />
    </div>
  )
);

Textarea.displayName = 'HFNTextarea';
