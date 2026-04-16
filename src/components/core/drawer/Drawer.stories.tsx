import { Meta, StoryObj } from '@storybook/react';
import { DrawerModule, DrawerProps } from './index';
import DrawerTemplate from './Drawer.docs.mdx';
import { useState } from 'react';
import { HFNButton } from '../button';
import { HFNHeading } from '@/index';
import { HFNSubHeading } from '@/index';

const meta: Meta<typeof DrawerModule> = {
  title: 'Components/Drawer',
  component: DrawerModule,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DrawerTemplate,
    },
  },
};

export default meta;
type Story = StoryObj<typeof DrawerModule>;

const HFNDrawer = ({
  content,
  drawerSides,
  title,
  closeOnOutsideClick,
  drawerWidth,
}: Omit<DrawerProps, 'open' | 'onClose'>) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <HFNButton
        color="auto"
        label="Open Drawer"
        onClick={() => {
          setOpen(true);
        }}
        size="md"
        variant="solid"
      />

      <DrawerModule
        content={content}
        drawerSides={drawerSides}
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        closeOnOutsideClick={closeOnOutsideClick}
        drawerWidth={drawerWidth}
      />
    </>
  );
};

export const Demo: Story = {
  args: {
    content: (
      <>
        <div className="flex flex-col gap-2 hfn-mb-4">
          <HFNSubHeading
            content="Lorem ipsum dolor sit amet"
            size="lg"
            isInverse={false}
          />
        </div>

        <div className="mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </div>
        <div className="mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </div>
        <div className="mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </div>
        <div className="mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </div>
        <div className="mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </div>
      </>
    ),
    title: (
      <HFNHeading
        content="Lorem ipsum dolor sit amet."
        size="lg"
        isInverse={false}
      />
    ),
    drawerSides: 'right',
    closeOnOutsideClick: true,
    open: false,
    onClose: () => {},
    drawerWidth: 'md',
  },

  render: (args) => <HFNDrawer {...args} />,
};
