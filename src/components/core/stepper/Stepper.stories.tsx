import type { Meta } from '@storybook/react';
import React from 'react';
import { Stepper, StepperData } from './index';
import { HFNButton } from '../button';
import { HFNIcon } from '../icon';
import DocsPage from './Stepper.docs.mdx';

const meta: Meta<typeof Stepper> = {
  title: 'Components/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  parameters: { docs: { page: DocsPage } },
};

export default meta;

const statusStyles = {
  active: {
    circle: 'border-blue-600',
    line: 'bg-gray-300',
  },
  completed: {
    circle: 'border-green-600',
    line: 'bg-green-600',
  },
  inactive: {
    circle: 'border-gray-300',
    line: 'bg-gray-300',
  },
};

const verticalStepsData = {
  steps: [
    {
      id: 1,
      title: 'Inspiration',
      description: 'Consistency and depth of personal practice',
      content: (
        <>
          <h2 className="mb-4">Step 1 Content</h2>
          <p className="mb-4">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.
            Nulla consequat massa quis enim. Donec pede justo, fringilla vel,
            aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
            imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
            mollis pretium.
          </p>
        </>
      ),
    },
    {
      id: 2,
      title: 'Practice',
      description: 'Consistency and depth of personal practice',
      icon: <HFNIcon color="#b73535ff" name="home" size={16} />,
      content: (
        <>
          <h2 className="mb-4">Step 2 Content</h2>
          <p className="mb-4">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.
            Nulla consequat massa quis enim. Donec pede justo, fringilla vel,
            aliquet nec, vulputate eget, arcu.
          </p>
        </>
      ),
    },
    {
      id: 3,
      title: 'Character',
      description: 'Consistency and depth of personal practice',
      content: (
        <>
          <h2 className="mb-4">Step 3 Content</h2>
          <p className="mb-4">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.
            Nulla consequat massa quis enim. Donec pede justo, fringilla vel,
            aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
            imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
            mollis pretium.
          </p>
        </>
      ),
    },
    {
      id: 4,
      title: 'Solid',
      description: 'Depth of personal practice',
      content: (
        <>
          <h2 className="mb-4">Step 4 Content</h2>
          <p className="mb-4">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.
            Nulla consequat massa quis enim. Donec pede justo, fringilla vel,
            aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
            imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
            mollis pretium.
          </p>
        </>
      ),
    },
  ],
  statusStyles: statusStyles,
};

const StepsStory = ({ direction, activeStepId }) => {
  const [activeStep, setActiveStep] = React.useState(activeStepId);
  const verticalSteps: StepperData = {
    steps: [
      {
        id: 1,
        title: 'Inspiration',
        description: 'Consistency and depth of personal practice',
        content: (
          <>
            <h2 className="mb-4">Step 1 Content</h2>
            <p className="mb-4">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
              commodo ligula eget dolor. Aenean massa. Cum sociis natoque
              penatibus et magnis dis parturient montes, nascetur ridiculus mus.
              Donec quam felis, ultricies nec, pellentesque eu, pretium quis,
              sem. Nulla consequat massa quis enim. Donec pede justo, fringilla
              vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
              imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
              mollis pretium.
            </p>
            <HFNButton
              color="auto"
              iconPosition="right"
              label="Next"
              onClick={() => setActiveStep(2)}
              size="md"
              variant="solid"
            />
          </>
        ),
      },
      {
        id: 2,
        title: 'Practice',
        description: 'Consistency and depth of personal practice',
        icon: <HFNIcon color="#b73535ff" name="home" size={16} />,
        content: (
          <>
            <h2 className="mb-4">Step 2 Content</h2>
            <p className="mb-4">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
              commodo ligula eget dolor. Aenean massa. Cum sociis natoque
              penatibus et magnis dis parturient montes, nascetur ridiculus mus.
              Donec quam felis, ultricies nec, pellentesque eu, pretium quis,
              sem. Nulla consequat massa quis enim. Donec pede justo, fringilla
              vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
              imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
              mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum
              semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula,
              porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem
              ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus
              viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean
              imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper
              ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus,
              tellus eget condimentum rhoncus, sem quam semper libero, sit amet
              adipiscing sem neque sed ipsum.
            </p>
            <div className="flex gap-4">
              <HFNButton
                color="auto"
                iconPosition="right"
                label="Previous"
                onClick={() => setActiveStep(1)}
                size="md"
                variant="solid"
              />
              <HFNButton
                color="auto"
                iconPosition="right"
                label="Next"
                onClick={() => setActiveStep(3)}
                size="md"
                variant="solid"
              />
            </div>
          </>
        ),
      },
      {
        id: 3,
        title: 'Character',
        description: 'Consistency and depth of personal practice',
        content: (
          <>
            <h2 className="mb-4">Step 3 Content</h2>
            <p className="mb-4">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
              commodo ligula eget dolor. Aenean massa. Cum sociis natoque
              penatibus et magnis dis parturient montes, nascetur ridiculus mus.
              Donec quam felis, ultricies nec, pellentesque eu, pretium quis,
              sem. Nulla consequat massa quis enim. Donec pede justo, fringilla
              vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
              imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
              mollis pretium.
            </p>
            <div className="flex gap-4">
              <HFNButton
                color="auto"
                iconPosition="right"
                label="Back to step 1"
                onClick={() => setActiveStep(1)}
                size="md"
                variant="solid"
              />
              <HFNButton
                color="auto"
                iconPosition="right"
                label="Next"
                onClick={() => setActiveStep(4)}
                size="md"
                variant="solid"
              />
            </div>
          </>
        ),
      },
      {
        id: 4,
        title: 'Solid',
        description: 'Depth of personal practice',
        content: (
          <>
            <h2 className="mb-4">Step 4 Content</h2>
            <p className="mb-4">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
              commodo ligula eget dolor. Aenean massa. Cum sociis natoque
              penatibus et magnis dis parturient montes, nascetur ridiculus mus.
              Donec quam felis, ultricies nec, pellentesque eu, pretium quis,
              sem. Nulla consequat massa quis enim. Donec pede justo, fringilla
              vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
              imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
              mollis pretium.
            </p>
            <HFNButton
              color="auto"
              iconPosition="right"
              label="Previous"
              onClick={() => setActiveStep(3)}
              size="md"
              variant="solid"
            />
          </>
        ),
      },
    ],
    statusStyles: statusStyles,
  };
  return (
    <Stepper
      stepsData={verticalSteps}
      activeStepId={activeStep}
      direction={direction}
      onStepChange={setActiveStep}
    />
  );
};

export const Demo = {
  args: {
    stepsData: verticalStepsData,
    direction: 'vertical',
    activeStepId: 2,
    onStepChange: () => {},
  },
  render: (args) => <StepsStory {...args} />,
};
