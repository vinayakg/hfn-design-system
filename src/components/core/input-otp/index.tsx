import { useState, useEffect } from 'react';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/inputOtp';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
import { HFNButton } from '../button';
import { HFNIcon } from '../icon';
import { ICONS } from '@/icons';

const variants = {
  mail: { icon: 'mail', text: 'Email' },
  phone: { icon: 'phone', text: 'Mobile Number' },
};

export type InputOtpProps = {
  maxOtpLength: number;
  variant: 'mail' | 'phone';
  onVerifyOtp?: (otp: string) => void;
  onCancel?: () => void;
  onResendOtp?: () => void;
  enableResentOtp?: boolean;
  headerBgColor?: string;
  otpExpirySeconds?: number;
};

const colorStyles = {
  auto: 'bg-[var(--theme-color-primary)]',
  gray: 'bg-[var(--color-gray-800)]',
  primary: 'bg-[var(--color-primary-500)]',
  red: 'bg-[var(--color-error-500)]',
  green: 'bg-[var(--color-accent-500)]',
  yellow: 'bg-[var(--color-warning-500)]',
};

export const InputOtp = ({
  maxOtpLength,
  variant,
  onVerifyOtp,
  onCancel,
  onResendOtp,
  enableResentOtp = true,
  headerBgColor = 'auto',
  otpExpirySeconds = 120,
}: InputOtpProps) => {
  const [otp, setOtp] = useState('');
  const maxLength = maxOtpLength <= 0 || maxOtpLength > 6 ? 6 : maxOtpLength;
  const colorBg = colorStyles[headerBgColor] || colorStyles.auto;
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [hasVerified, setHasVerified] = useState(false);

  useEffect(() => {
    if (!isTimerRunning || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0) {
      setIsTimerRunning(false);
    }
  }, [timeLeft]);

  const handleVerifyOtp = () => {
    onVerifyOtp?.(otp);

    setHasVerified(true);

    if (otpExpirySeconds && otpExpirySeconds > 0) {
      setTimeLeft(otpExpirySeconds);
      setIsTimerRunning(true);
    }
  };

  const handleResendOtp = () => {
    onResendOtp?.();

    if (otpExpirySeconds && otpExpirySeconds > 0) {
      setTimeLeft(otpExpirySeconds);
      setIsTimerRunning(true);
    }
  };
  return (
    <div className="w-full shadow-xl overflow-hidden">
      <div
        className={`${colorBg} text-white flex flex-col items-center gap-3 py-8`}
      >
        <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
          <HFNIcon
            color="#ffffff"
            name={variants[variant].icon as keyof typeof ICONS}
            size={22}
          />
        </div>

        <h2 className="text-xl font-semibold">
          Verify Your {variants[variant].text}
        </h2>

        <p className="text-sm text-blue-100 text-center max-w-xs">
          We’ve sent a One-Time Password (OTP) to your {variants[variant].text}
          {variant === 'mail' ? ' address' : ''}. Please enter the {maxLength}
          -digit code below to verify your {variants[variant].text}.
        </p>
      </div>

      <div className="py-8 flex flex-col items-center gap-4">
        <p className="text-sm text-gray-300">
          Enter the verification code below
        </p>

        <InputOTP
          maxLength={maxLength}
          value={otp}
          onChange={setOtp}
          pattern={REGEXP_ONLY_DIGITS}
        >
          <InputOTPGroup className="gap-3">
            {Array.from({ length: maxLength }).map((_, i) => (
              <InputOTPSlot
                key={i}
                index={i}
                className="
                  h-11 w-10
                  rounded-lg
                  text-md
                  border-[1px]
                  border-gray-200
                "
              />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 p-6">
        <HFNButton
          label="Verify OTP"
          iconName="arrow-right"
          iconPosition="right"
          variant="solid"
          size="md"
          onClick={handleVerifyOtp}
          disabled={otp.length !== maxLength}
        />

        <HFNButton
          label="Cancel"
          variant="outline"
          size="md"
          onClick={onCancel}
        />

        {enableResentOtp && (
          <>
            <p className="hfn-display-3 text-center">
              Didn&apos;t receive the code?
            </p>

            <HFNButton
              label="Resend Code"
              iconName="rotate-ccw"
              iconPosition="left"
              variant="text"
              size="sm"
              onClick={handleResendOtp}
              disabled={!hasVerified || timeLeft > 0}
            />
          </>
        )}
        {timeLeft > 0 && (
          <p className="text-sm text-gray-500 text-center">
            {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
          </p>
        )}
      </div>
    </div>
  );
};

InputOtp.displayName = 'HFNInputOtp';
