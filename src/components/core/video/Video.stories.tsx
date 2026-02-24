import type { Meta, StoryObj } from '@storybook/react';
import { Video, VideoProps } from './index';
import Docs from './Video.docs.mdx';
import { HFNIcon } from '../icon';
import { useState } from 'react';

const meta: Meta<typeof Video> = {
  title: 'Components/Video',
  component: Video,
  tags: ['autodocs'],
  parameters: { docs: { page: Docs } },
};

export default meta;

type Story = StoryObj<typeof Video>;

const HFNVideo = (args: VideoProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Video
      {...args}
      open={open}
      onOpenChange={setOpen}
      customModalHeader={
        <div className="hfn-py-4 flex justify-between">
          <h2 className="hfn-h4">Demo Video</h2>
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
    displayType: 'button',
    thumbnailsUrl:
      'https://cdn-prod-static.heartfulness.org/The_Wisdom_Bridge_Conversation_between_Daaji_and_Kaveree_Bamzai_India_Today_Group_featured_d134159cb2.jpg',
    buttonText: 'Play Video',
    videoTitle: 'Youtube Video',
    videoType: 'youtube',
    src: 'gDClb-yjNdQ',
    videoRef: null,
    open: true,
    onOpenChange: () => {},
    customModalHeader: null,
    modalWidth: '80%',
  },
  render: (args) => <HFNVideo {...args} />,
};

export const Vimeo: Story = {
  args: {
    displayType: 'thumbnails',
    thumbnailsUrl:
      'https://cdn-prod-static.heartfulness.org/The_Wisdom_Bridge_Conversation_between_Daaji_and_Kaveree_Bamzai_India_Today_Group_featured_d134159cb2.jpg',
    videoTitle: 'Vimeo Video',
    videoType: 'vimeo',
    src: '336812686',
    videoRef: null,
    open: true,
    onOpenChange: () => {},
    customModalHeader: null,
    modalWidth: '80%',
  },
  render: (args) => <HFNVideo {...args} />,
};
