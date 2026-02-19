import type { Meta } from '@storybook/react';
import React from 'react';
import { Stepper, StepItemType } from './index';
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

const stepsData = [
  {
    id: 1,
    title: 'Inspiration',
    description: 'Consistency and depth of personal practice',
    content: (
      <>
        <h2 className="mb-4">Step 1 Content</h2>
        <p className="mb-4">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus mus. Donec quam
          felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla
          consequat massa quis enim. Donec pede justo, fringilla vel, aliquet
          nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a,
          venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium.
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
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus mus. Donec quam
          felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla
          consequat massa quis enim. Donec pede justo, fringilla vel, aliquet
          nec, vulputate eget, arcu.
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
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus mus. Donec quam
          felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla
          consequat massa quis enim. Donec pede justo, fringilla vel, aliquet
          nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a,
          venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium.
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
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus mus. Donec quam
          felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla
          consequat massa quis enim. Donec pede justo, fringilla vel, aliquet
          nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a,
          venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium.
        </p>
      </>
    ),
  },
];

const HFNStepper = ({
  direction,
  activeStepId,
  activeColor,
  variant,
  stepperClassName,
  verticalWrapperClassName,
  verticalStepsClassName,
  verticalContentClassName,
}) => {
  const [activeStep, setActiveStep] = React.useState(activeStepId);
  const [completeTick, setCompleteTick] = React.useState(false);

  const handleSubmit = () => {
    setCompleteTick(true);
  };

  const stepperData: StepItemType[] = [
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
      icon: <HFNIcon color="currentColor" name="home" size={16} />,
      content: (
        <>
          <h2 className="mb-4">Step 2 Content</h2>
          <p className="mb-4">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.
            Nulla consequat massa quis enim. Donec pede justo, fringilla vel,
            aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
            imperdiet a, venenatis vitae, justo.
          </p>
          <div className="flex gap-4 flex-end">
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
            Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.
            Nulla consequat massa quis enim. Donec pede justo, fringilla vel,
            aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
            imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
            mollis pretium.
          </p>
          <div className="flex gap-4">
            <HFNButton
              color="auto"
              iconPosition="right"
              label="Previous"
              onClick={() => setActiveStep(2)}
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
            Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.
            Nulla consequat massa quis enim. Donec pede justo, fringilla vel,
            aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
            imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
            mollis pretium.
          </p>
          <div className="flex gap-3">
            <HFNButton
              color="auto"
              iconPosition="right"
              label="Previous"
              onClick={() => setActiveStep(3)}
              size="md"
              variant="solid"
            />
            <HFNButton
              color="auto"
              label="Submit"
              onClick={handleSubmit}
              size="md"
              variant="solid"
            />
          </div>
        </>
      ),
    },
  ];

  return (
    <Stepper
      stepsData={stepperData}
      activeStepId={activeStep}
      direction={direction}
      onStepChange={setActiveStep}
      activeColor={activeColor}
      variant={variant}
      stepperClassName={stepperClassName}
      isCompleted={completeTick}
      verticalWrapperClassName={verticalWrapperClassName}
      verticalStepsClassName={verticalStepsClassName}
      verticalContentClassName={verticalContentClassName}
    />
  );
};

export const Demo = {
  args: {
    stepsData: stepsData,
    direction: 'vertical',
    activeStepId: 1,
    onStepChange: () => {},
    variant: 'fill',
    activeColor: '#1a52d6ff',
    isCompleted: false,
    verticalWrapperClassName: 'hfn-row',
    verticalStepsClassName: 'hfn-grid-col-12 hfn-grid-col-md-3',
    verticalContentClassName: 'hfn-grid-col-12 hfn-grid-col-md-9',
  },
  render: (args) => (
    <div className="hfn-container-grid">
      <HFNStepper {...args} />
    </div>
  ),
};
