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
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ wrapperClassName, className, ...props }, ref) => (
    <div className={wrapperClassName}>
      <ShadcnTextarea
        ref={ref}
        className={cn(
          // your default styles
          'min-h-[120px] w-full rounded-md border px-3 py-2 font-sans text-base leading-relaxed',
          className
        )}
        {...props}
      />
    </div>
  )
);

Textarea.displayName = 'HFNTextarea';
