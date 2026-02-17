import type { Meta, StoryObj } from '@storybook/react';
import { InputOtp } from './index';
import InputOtpTemplate from './InputOtp.stories.mdx';

const meta: Meta<typeof InputOtp> = {
  title: 'Components/InputOtp',
  component: InputOtp,
  tags: ['autodocs'],
  parameters: {
    docs: { page: InputOtpTemplate },
  },
};

export default meta;

type Story = StoryObj<typeof InputOtp>;

export const Demo: Story = {
  args: {
    maxOtpLength: 5,
    variant: 'mail',
    onVerifyOtp: () => {},
    onCancel: () => {},
    onResendOtp: () => {},
    headerBgColor: 'auto',
    otpExpirySeconds: 10,
  },
};
