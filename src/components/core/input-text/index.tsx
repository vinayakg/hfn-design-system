import * as React from 'react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

// First remove the native onChange & onBlur so we can redefine them:
type NativeInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'onBlur'
>;

export interface InputTextProps extends NativeInputProps {
  name: string;
  required?: boolean;
  error?: string;
  setError?: (msg: string) => void;
  validationPattern?: {
    value: RegExp | boolean;
    message: string;
  };

  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;

  inputType?: 'text' | 'number' | 'tel';
  min?: number;
  max?: number;
  uppercase?: boolean;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}

const InputText = React.forwardRef<HTMLInputElement, InputTextProps>(
  (props, ref) => {
    const {
      name,
      required = false,
      error,
      setError,
      validationPattern,
      onChange,
      onBlur,
      inputType = 'text',
      min,
      max,
      uppercase = false,
      leading,
      trailing,
      className,
      ...rest
    } = props;

    // helper to validate & set error
    const validate = React.useCallback(
      (val: string) => {
        if (!validationPattern?.value || val === '') {
          setError?.('');
          return true;
        }
        const ok =
          validationPattern.value instanceof RegExp
            ? validationPattern.value.test(val)
            : true;
        setError?.(ok ? '' : validationPattern.message);
        return ok;
      },
      [validationPattern, setError]
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = uppercase ? e.target.value.toUpperCase() : e.target.value;
      validate(val);
      onChange?.(val);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      const val = e.target.value.trim();
      validate(val);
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
              error ? 'error-field' : 'border border-[#D1D1D1]',
              rest.disabled && 'cursor-not-allowed opacity-50'
            )}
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
