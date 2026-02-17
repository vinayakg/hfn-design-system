import React, { useEffect } from 'react';

export type StepStatus = 'active' | 'completed' | 'inactive';
export type StepDirection = 'vertical' | 'horizontal';
export type StepVariant = 'fill' | 'outline';

export interface StepItemType {
  id: number;
  title: string;
  description?: string;
  content?: React.ReactNode;
  icon?: React.ReactNode | null;
  status?: string;
}

export interface StepperStatusStyle {
  circle: string;
  line: string;
}

export type StepperStatusStyles = Record<StepStatus, StepperStatusStyle>;

export interface StepperProps {
  stepsData: StepItemType[];
  activeStepId?: number;
  direction?: StepDirection;
  onStepChange: (id: number) => void;
  activeColor: string;
  variant: StepVariant;
  stepperClassName: string;
  isCompleted?: boolean;
  verticalContentClassName?: string | null;
  verticalStepsClassName?: string | null;
  verticalWrapperClassName?: string | null;
}

export interface StatusColorType {
  circle: string;
  line: string;
  text: string;
}

const colorCode = {
  completed: {
    text: 'var(--color-accent-200)',
    border: 'border-[var(--color-accent-200)]',
    bg: 'bg-[var(--color-accent-200)] text-white',
  },
  inactive: {
    text: 'var(--color-gray-100)',
    border: 'border-[var(--color-gray-100)]',
    bg: 'bg-[var(--color-gray-100)] text-gray-500',
  },
};

const StepCircle: React.FC<{
  step: StepItemType;
  styles: StatusColorType;
  variant: string;
  activeColor: string;
}> = ({ step, styles, variant, activeColor }) => {
  const isIcon = Boolean(step.icon);
  const isActive = step?.status === 'active';

  const activeCircleStyle =
    isActive && variant === 'fill'
      ? { backgroundColor: activeColor }
      : isActive && variant === 'outline'
        ? { borderColor: activeColor }
        : undefined;

  return (
    <div
      style={activeCircleStyle}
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
        ${
          variant === 'outline'
            ? `border-[2px] bg-transparent ${!isActive ? styles.circle : ''}`
            : `border-0 ${!isActive ? styles.circle : ''}`
        }
      `}
    >
      <span
        style={{
          color:
            variant === 'fill' ? '#fff' : isActive ? activeColor : styles.text,
        }}
        className={`
          flex items-center justify-center
          ${isIcon ? 'translate-y-[0.01rem]' : ''}
        `}
      >
        {step.icon ? (
          <span className="flex h-4 w-4 items-center justify-center">
            {step.icon}
          </span>
        ) : (
          <span className="text-[14px] font-semibold">{step.id}</span>
        )}
      </span>
    </div>
  );
};

const getStepStyle = (
  status: StepStatus,
  variant: string,
  activeColor: string
) => {
  if (status === 'active') {
    return {
      circle: variant === 'fill' ? activeColor : `${activeColor}`,
      line: activeColor,
      text: variant === 'fill' ? activeColor : `${activeColor}`,
    };
  }

  return {
    circle:
      variant === 'fill' ? colorCode[status].bg : `${colorCode[status].border}`,
    line: colorCode[status].bg,
    text: variant === 'fill' ? 'text-white' : `${colorCode[status].text}`,
  };
};

// Vertical Stepper

const VerticalSteps: React.FC<{
  steps: StepItemType[];
  onStepChange: (id: number) => void;
  activeColor: string;
  variant: string;
}> = ({ steps, onStepChange, activeColor, variant }) => {
  return (
    <div className="flex flex-col">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const style = getStepStyle(
          step.status as StepStatus,
          variant,
          activeColor
        );
        const lineColor =
          step?.status === 'active' ? 'bg-[var(--color-gray-100)]' : style.line;

        return (
          <div key={step.id} className={`flex flex-col items-start`}>
            <button onClick={() => onStepChange(step.id)} className="mb-2">
              <StepCircle
                step={step}
                styles={style}
                variant={variant}
                activeColor={activeColor}
              />
            </button>

            <h4 className="font-bold text-[15px] text-gray-900 ">
              {step.title}
            </h4>

            {step.description && (
              <p className="mt-1 text-[14px] text-gray-500">
                {step.description}
              </p>
            )}

            {!isLast && (
              <div className="my-3 ml-[18px] flex">
                <div className={`w-px min-h-[60px] ${lineColor}`} />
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
  steps: StepItemType[];
  onStepChange: (id: number) => void;
  activeColor: string;
  variant: string;
}> = ({ steps, onStepChange, activeColor, variant }) => {
  return (
    <div className="flex w-full overflow-x-auto sm:overflow-x-visible py-4">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const style = getStepStyle(
          step.status as StepStatus,
          variant,
          activeColor
        );

        const lineColor =
          step?.status === 'active' ? 'bg-[var(--color-gray-100)]' : style.line;
        return (
          <div key={step.id} className={`flex flex-1 flex-col items-start`}>
            <div className="flex w-full items-center">
              <button onClick={() => onStepChange(step.id)}>
                <StepCircle
                  step={step}
                  styles={style}
                  variant={variant}
                  activeColor={activeColor}
                />
              </button>

              {!isLast && (
                <div className="mx-3 flex-1">
                  <div className={`h-px w-full ${lineColor}`} />
                </div>
              )}
            </div>

            <div className="mt-3 w-[160px]">
              <h4 className="font-bold text-[15px] text-gray-900">
                {step.title}
              </h4>

              {step.description && (
                <p className="mt-1 text-[14px] text-gray-500">
                  {step.description}
                </p>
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
  activeStepId = 1,
  direction = 'vertical',
  onStepChange,
  activeColor,
  variant = 'fill',
  isCompleted = false,
  verticalContentClassName,
  verticalStepsClassName,
  verticalWrapperClassName,
}) => {
  const resolvedActiveColor = activeColor || '#2b56aa';
  const checkActiveStepId =
    activeStepId <= 0 || activeStepId > stepsData?.length ? 1 : activeStepId;
  const [complete, setComplete] = React.useState(false);
  const isInitialRender = React.useRef(true);

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }
    setComplete(isCompleted);
  }, [isCompleted]);

  const derivedSteps = stepsData.map((step) => {
    if (step.id < checkActiveStepId) {
      return { ...step, status: 'completed' };
    }

    if (step.id === checkActiveStepId) {
      return {
        ...step,
        status: complete ? 'completed' : 'active',
      };
    }

    return { ...step, status: 'inactive' };
  });

  const activeStep = derivedSteps.find((s) => s.id === checkActiveStepId);

  const wrapperClass =
    verticalWrapperClassName && verticalContentClassName?.length > 0
      ? verticalWrapperClassName
      : 'hfn-container-flex w-full';
  const stepsClass =
    verticalStepsClassName && verticalStepsClassName?.length > 0
      ? verticalStepsClassName
      : 'w-1/5';
  const contentClass =
    verticalContentClassName && verticalContentClassName?.length > 0
      ? verticalContentClassName
      : 'w-4/5 hfn-pl-8';

  if (direction === 'vertical') {
    return (
      <div className={wrapperClass}>
        <div className="hfn-row">
          <div className={stepsClass}>
            <VerticalSteps
              steps={derivedSteps}
              onStepChange={onStepChange}
              activeColor={resolvedActiveColor}
              variant={variant}
            />
          </div>
          <div className={contentClass}>{activeStep.content}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <HorizontalSteps
        steps={derivedSteps}
        onStepChange={onStepChange}
        activeColor={resolvedActiveColor}
        variant={variant}
      />
      <div className="mt-6">
        <div className="mt-4">{activeStep.content}</div>
      </div>
    </div>
  );
};

Stepper.displayName = 'HFNStepper';
