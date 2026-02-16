import type { Meta, StoryObj } from '@storybook/react';
import { Audio, AudioProps } from './index';
import Docs from './Audio.docs.mdx';
import { HFNIcon } from '../icon';
import { useState } from 'react';

const meta: Meta<typeof Audio> = {
  title: 'Components/Audio',
  component: Audio,
  tags: ['autodocs'],
  parameters: { docs: { page: Docs } },
};

export default meta;

type Story = StoryObj<typeof Audio>;

const HFNAudio = (args: AudioProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Audio
      {...args}
      open={open}
      onOpenChange={setOpen}
      customModalHeader={
        <div className="hfn-py-4 flex justify-between">
          <h2 className="hfn-h4">Demo Audio</h2>
          <span className="cursor-pointer" onClick={() => setOpen(false)}>
            <HFNIcon name="x" size={18} color="#000" />
          </span>
        </div>
      }
    />
  );
};

export const Demo: Story = {
  args: {
    title: 'Demo Audio',
    src: 'https://cdn-prod.heartfulness.org/hfn/daily-practices/Heartfulness_Relaxation_English.mp3',
    displayOnModal: true,
    buttonText: 'Listen Now',
    audioRef: null,
    open: true,
    onOpenChange: () => {},
    customModalHeader: null,
  },
  render: (args) => <HFNAudio {...args} />,
};
