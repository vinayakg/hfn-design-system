import * as React from 'react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

// First remove the native onChange & onBlur so we can redefine them:
type NativeInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'onBlur'
>;

export interface InputTextProps extends NativeInputProps {
  name?: string;
  required?: boolean;
  error?: boolean;

  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;

  inputType?: 'text' | 'number' | 'tel';
  min?: number;
  max?: number;
  uppercase?: boolean;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  readonly?: boolean;
}

const InputText = React.forwardRef<HTMLInputElement, InputTextProps>(
  (props, ref) => {
    const {
      name,
      required = false,
      error,
      onChange,
      onBlur,
      inputType = 'text',
      min,
      max,
      uppercase = false,
      leading,
      trailing,
      className,
      readonly = false,
      ...rest
    } = props;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = uppercase ? e.target.value.toUpperCase() : e.target.value;
      onChange?.(val);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      const val = e.target.value.trim();
      onBlur?.(val);
    };

    const showHelpAtTrailing = true;

    return (
      <div className={className}>
        <div className="relative flex items-center">
          {leading && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
              {leading}
            </div>
          )}

          <Input
            id={name}
            name={name}
            type={inputType}
            ref={ref}
            required={required}
            onChange={handleChange}
            onBlur={handleBlur}
            min={inputType === 'number' ? min : undefined}
            max={inputType === 'number' ? max : undefined}
            className={cn(
              'h-[40px] w-full rounded-[8px] bg-white text-[#333] placeholder:text-gray-400',
              leading && 'pl-10',
              (trailing || showHelpAtTrailing) && 'pr-10',
              error && 'border border-red-500',
              rest.disabled && 'cursor-not-allowed opacity-50'
            )}
            readOnly={readonly}
            {...rest}
          />

          {trailing && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2 pointer-events-auto">
              {trailing}
            </div>
          )}
        </div>

        {error && <p className="required mt-1 text-sm font-normal">{error}</p>}
      </div>
    );
  }
);

InputText.displayName = 'HFNInputText';

export { InputText };
