import React from 'react';

export type StepStatus = 'active' | 'completed' | 'inactive';
export type StepDirection = 'vertical' | 'horizontal';

export interface StepperData {
  steps: StepItem[];
  statusStyles: StepperStatusStyles;
}
export interface StepItem {
  id: number;
  title: string;
  description?: string;
  content?: React.ReactNode;
  icon?: React.ReactNode | null;
  status?: string | null;
}

export interface StepperStatusStyle {
  circle: string;
  line: string;
}

export type StepperStatusStyles = Record<StepStatus, StepperStatusStyle>;

export interface StepperProps {
  stepsData: StepperData;
  activeStepId: number;
  direction?: StepDirection;
  onStepChange: (id: number) => void;
}

const StepCircle: React.FC<{
  step: StepItem;
  styles: StepperStatusStyle;
}> = ({ step, styles }) => {
  const isIcon = Boolean(step.icon);

  return (
    <div
      className={`
        relative
        flex
        h-10
        w-10
        shrink-0
        cursor-pointer
        items-center
        justify-center
        rounded-full
        border-[3px]
        ${styles.circle}
      `}
    >
      <span
        className={`
          flex
          items-center
          justify-center
          text-gray-900
          ${isIcon ? 'translate-y-[0.01rem]' : ''}
        `}
      >
        {step.icon ? (
          <span className="flex h-4 w-4 items-center justify-center">
            {step.icon}
          </span>
        ) : (
          <span className="text-sm font-semibold text-gray-500">{step.id}</span>
        )}
      </span>
    </div>
  );
};

// Vertical Stepper

const VerticalSteps: React.FC<{
  steps: StepItem[];
  styles: StepperStatusStyles;
  onStepChange: (id: number) => void;
}> = ({ steps, styles, onStepChange }) => {
  return (
    <div className="flex flex-col">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const style = styles[step.status];

        return (
          <div key={step.id} className="flex flex-col items-start">
            <button onClick={() => onStepChange(step.id)} className="mb-2">
              <StepCircle step={step} styles={style} />
            </button>

            <h4 className="text-sm font-semibold text-gray-900">
              {step.title}
            </h4>

            {step.description && (
              <p className="mt-1 text-sm text-gray-500">{step.description}</p>
            )}

            {!isLast && (
              <div className="my-3 ml-[18px] flex">
                <div className={`w-px min-h-[60px] ${style.line}`} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// Horizontal Stepper

const HorizontalSteps: React.FC<{
  steps: StepItem[];
  styles: StepperStatusStyles;
  onStepChange: (id: number) => void;
}> = ({ steps, styles, onStepChange }) => {
  return (
    <div className="flex w-full overflow-x-auto sm:overflow-x-visible py-4">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const style = styles[step.status];

        return (
          <div key={step.id} className="flex flex-1 flex-col items-start">
            <div className="flex w-full items-center">
              <button onClick={() => onStepChange(step.id)}>
                <StepCircle step={step} styles={style} />
              </button>

              {!isLast && (
                <div className="mx-3 flex-1">
                  <div className={`h-px w-full ${style.line}`} />
                </div>
              )}
            </div>

            <div className="mt-3 w-[160px]">
              <h4 className="text-sm font-semibold text-gray-900">
                {step.title}
              </h4>

              {step.description && (
                <p className="mt-1 text-xs text-gray-500">{step.description}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Stepper: React.FC<StepperProps> = ({
  stepsData,
  activeStepId,
  direction = 'vertical',
  onStepChange,
}) => {
  const derivedSteps = stepsData?.steps.map((step) => {
    if (step.id < activeStepId) {
      return { ...step, status: 'completed' as StepStatus };
    }

    if (step.id === activeStepId) {
      return { ...step, status: 'active' as StepStatus };
    }

    return { ...step, status: 'inactive' as StepStatus };
  });

  const activeStep = derivedSteps.find((s) => s.id === activeStepId);

  if (direction === 'vertical') {
    return (
      <div className="flex w-full gap-8">
        <div className="w-1/5">
          <VerticalSteps
            steps={derivedSteps}
            styles={stepsData?.statusStyles}
            onStepChange={onStepChange}
          />
        </div>
        <div className="w-4/5">{activeStep.content}</div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <HorizontalSteps
        steps={derivedSteps}
        styles={stepsData?.statusStyles}
        onStepChange={onStepChange}
      />
      <div className="mt-6">
        <div className="mt-4">{activeStep.content}</div>
      </div>
    </div>
  );
};
