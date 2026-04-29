import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Modal, ModalProps } from './index';
import { HFNButton } from '../button';
import DialogTemplate from './Modal.stories.mdx';

const meta: Meta<ModalProps> = {
  title: 'Components/Modal',
  component: Modal,
  argTypes: {
    trigger: { control: { disable: true } },
    title: { control: 'text' },
    icon: {
      description: 'Icon name (string) or custom React node',
      control: 'text',
    },
    children: { control: { disable: true } },
    defaultHeader: { control: 'boolean' },
    open: { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
    onOpenChange: { action: 'openChanged' },
    onClose: { action: 'closed' },
    closeOnInteractOutside: { control: 'boolean' },
    closeOnEscapeKeyDown: { control: 'boolean' },
    showCloseButton: { control: 'boolean' },
    width: {
      description: 'Modal width (e.g. 400px, 90%, 32rem)',
      control: 'text',
    },
    height: {
      description: 'Modal height (e.g. 400px, 80vh, auto)',
      control: 'text',
    },
  },
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DialogTemplate,
    },
  },
};

export default meta;

type Story = StoryObj<ModalProps>;

export const Demo: Story = {
  args: {
    trigger: <HFNButton>Open Modal</HFNButton>,
    // title: 'Modal Title',
    title: (
      <div className="flex flex-col gap-4 justify-center">
        <h2>Modal title</h2>
        <p>Description</p>
      </div>
    ),
    // icon: 'check-circle',
    children: (
      <p className="hfn-p-6">
        Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo
        ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis
        dis parturient montes, nascetur ridiculus mus. Donec quam felis,
        ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa
        quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget,
        arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo.
        Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras
        dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend
        tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac,
        enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus.
        Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean
        imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper
        ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus
        eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing
        sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar,
        hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec
        vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit
        amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris
        sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget
        bibendum sodales, augue velit cursus nunc,
      </p>
    ),
    defaultHeader: true,
    height: '80vh',
    size: 'sm',
  },
};
