'use client';

import React, { ChangeEvent, useEffect, useState } from 'react';
import { validations } from './validation';
import {
  HFNInputText,
  HFNPhoneInput,
  HFNTextarea,
  HFNCityAutocomplete,
  HFNButton,
  HFNSelect,
  HFNInputCalendar,
  HFNRadioGroup,
  HFNToggle,
  HFNCheckbox,
  HFNAutocomplete,
  HFNIcon,
  HFNTooltip,
  ButtonProps,
  HFNSubHeading,
} from '@/index';
import {
  Condition,
  FormSchema,
  FormValues,
  RuleGroup,
} from './DynamicForm.types';

export interface DynamicFormProps {
  formSchema: FormSchema;
  initialValues?: FormValues;
  sectionSeparator?: 'line' | 'block';
  onSubmit?: (values: Record<string, unknown>) => void;
  submitButton?: React.ReactNode;
  submitButtonProps?: ButtonProps;
  enableResetButton?: boolean;
  resetButtonProps?: ButtonProps;
  enableCancelButton?: boolean;
  cancelButtonProps?: ButtonProps;
  onVerify?: (sectionKey: string, fieldName: string, value: unknown) => void;
  /** Map of sectionKey -> fieldName -> verified status */
  verified?: Record<string, Record<string, boolean>>;
  columns?: 1 | 2 | 3;
  buttonGroupProps?: React.HTMLAttributes<HTMLDivElement>;
  border?: boolean;
  footer?: string | React.ReactNode;
}

const defaultRulesByType: Record<string, string[]> = {
  email: ['email'],
  url: ['url'],
  number: ['numeric'],
  integer: ['integer'],
  // you can add more:
  // phone: ['phone'],
  // zipcode: ['zip'],
};

export function applyDefaultRules(
  type: string,
  existingRules: string[]
): string[] {
  const defaults = defaultRulesByType[type] || [];
  const merged = new Set(existingRules);
  for (const rule of defaults) {
    merged.add(rule);
  }
  return Array.from(merged);
}

export const DynamicForm: React.FC<DynamicFormProps> = ({
  formSchema,
  initialValues = {},
  onSubmit,
  onVerify,
  verified = {},
  submitButton,
  sectionSeparator = 'block',
  enableResetButton,
  resetButtonProps,
  enableCancelButton,
  cancelButtonProps,
  submitButtonProps,
  buttonGroupProps = {},
  border = false,
  footer,
}) => {
  const {
    className: buttonGroupClassName,
    style: buttonGroupStyle,
    ...restButtonGroupProps
  } = buttonGroupProps;

  const defaultButtonGroupClasses = [
    'flex',
    'items-center',
    'justify-end',
    'space-x-2',
    'py-4',
  ];

  const dynamicClassName = buttonGroupClassName
    ? [buttonGroupClassName] // if override provided, use only that
    : defaultButtonGroupClasses; // otherwise fall back to defaults
  const buttonGroupClassNames = dynamicClassName.join(' ');

  const buttonGroupStyles: React.CSSProperties = {
    ...buttonGroupStyle,
  };

  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, Record<string, string>>>(
    {}
  );

  useEffect(() => {
    formSchema.forEach((section) => {
      section.sectionFields.forEach(({ fieldName, properties }) => {
        const isVisible = evaluateRuleGroup(
          properties?.visibleWhen,
          section.sectionKey
        );

        if (!isVisible && formData?.[section.sectionKey]?.[fieldName]) {
          setFormData((prev) => ({
            ...prev,
            [section.sectionKey]: {
              ...prev[section.sectionKey],
              [fieldName]: null,
            },
          }));
        }
      });
    });
  }, [formData]);

  // --- handle change ---
  const handleChange = (
    sectionKey: string,
    fieldName: string,
    value: string | object | Date | boolean | null
  ) => {
    setFormData((prev) => ({
      ...prev,
      [sectionKey]: { ...prev[sectionKey], [fieldName]: value },
    }));
    // clear existing error on change
    setErrors((prev) => ({
      ...prev,
      [sectionKey]: { ...prev[sectionKey], [fieldName]: '' },
    }));
  };

  // --- validation ---
  const validateField = (value: unknown, rules?: string[]) => {
    if (!rules) return undefined;

    let testValue = value;
    if (value && typeof value === 'object' && 'phoneNumber' in value) {
      testValue = value.phoneNumber;
    }

    if (value && typeof value === 'object' && 'id' in value) {
      testValue = value?.id || null;
    }

    for (const ruleKey of rules) {
      const rule = validations[ruleKey as keyof typeof validations];
      if (!rule) continue;

      // either a custom validate fn, or a RegExp
      if (rule.validate && !rule.validate(testValue)) {
        return rule.message;
      }
      if (
        rule.pattern &&
        typeof testValue == 'string' &&
        !rule.pattern.test(testValue)
      ) {
        return rule.message;
      }
    }

    return undefined;
  };

  const evaluateCondition = (condition: Condition) => {
    const sectionKey = condition.section;
    const actualValue = formData?.[sectionKey]?.[condition.field];

    switch (condition.operator) {
      case 'equals':
        return actualValue === condition.value;
      case 'notEquals':
        return actualValue !== condition.value;
      case 'in':
        return condition.value?.includes(actualValue);
      case 'notIn':
        return !condition.value?.includes(actualValue);
      default:
        return false;
    }
  };

  const evaluateRuleGroup = (
    ruleGroup?: RuleGroup,
    currentSectionKey?: string
  ) => {
    if (!ruleGroup) return true;

    const results = ruleGroup.conditions.map((condition) =>
      evaluateCondition({
        ...condition,
        section: condition.section || currentSectionKey,
      })
    );

    return ruleGroup.operator === 'AND'
      ? results.every(Boolean)
      : results.some(Boolean);
  };

  const handleBlur = (
    sectionKey: string,
    fieldKey: string,
    type: string,
    rawValue: unknown,
    fieldValidations: string[] = []
  ) => {
    // apply defaults  custom rules
    const rules = applyDefaultRules(type, fieldValidations);
    // if you have a phone‐object you “unwrap” here
    const msg = validateField(rawValue, rules);

    setErrors((prev) => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        [fieldKey]: msg || '',
      },
    }));
  };

  const handleVerify = (
    sectionKey: string,
    fieldKey: string,
    type: string,
    rawValue: unknown,
    fieldValidations: string[] = []
  ) => {
    // apply default + custom rules and set inline errors
    const rules = applyDefaultRules(type, fieldValidations);
    const msg = validateField(rawValue, rules);
    setErrors((prev) => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        [fieldKey]: msg || '',
      },
    }));

    // only trigger callback if no validation message
    if (!msg) {
      onVerify?.(sectionKey, fieldKey, rawValue);
    }
  };

  // --- submit ---
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, Record<string, string>> = {};
    let hasError = false;

    formSchema.forEach(({ sectionKey, sectionFields }) => {
      sectionFields.forEach(({ fieldName, properties }) => {
        // skip any fields that are currently hidden
        const isVisible = evaluateRuleGroup(
          properties?.visibleWhen,
          sectionKey
        );
        if (!isVisible) return;
        const { type, validations: fieldValidations = [] } = properties;
        let value = formData[sectionKey]?.[fieldName];
        if (value === '' || value === null) {
          if (type === 'city') value = null;
          else if (type === 'country' || type === 'select') value = null;
          else if (type === 'autocomplete') value = null;
          else if (type === 'date') value = null;
        }
        const rules = applyDefaultRules(type, fieldValidations);

        const msg = validateField(value, rules);
        if (msg) {
          hasError = true;
          newErrors[sectionKey] = {
            ...(newErrors[sectionKey] || {}),
            [fieldName]: msg,
          };
        }
      });
    });

    setErrors(newErrors);
    if (!hasError) {
      onSubmit?.(formData);
    }
  };

  type HTMLFormElementEvent = ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >;

  // --- render field ---
  const renderField = (
    sectionKey: string,
    fieldName: string,
    type: string,
    value: unknown,
    additionProps: any, // eslint-disable-line @typescript-eslint/no-explicit-any
    errorMessage?: string
  ) => {
    // Ensure no box-shadow on any input component
    const {
      className: extraClass = '',
      style: extraStyle = {},
      ...restProps
    } = additionProps;
    const className = [extraClass, 'shadow-none'].filter(Boolean).join(' ');
    const style: React.CSSProperties = { ...extraStyle, boxShadow: 'none' };

    const { validations: fieldValidations = [] } = additionProps;

    const commonProps = {
      value,
      onChange: (e: HTMLFormElementEvent) => {
        const newValue = e?.target?.value ?? e;
        handleChange(sectionKey, fieldName, newValue);
      },
      onBlur: () => {
        handleBlur(sectionKey, fieldName, type, value, fieldValidations);
      },
      ...additionProps,
      ...restProps,
      className,
      style,
    };
    const hasError: boolean = !!errorMessage;
    switch (type) {
      case 'text':
      case 'email':
        return <HFNInputText {...commonProps} error={hasError} />;
      case 'phone':
        return <HFNPhoneInput {...commonProps} error={hasError} />;
      case 'date':
        return <HFNInputCalendar {...commonProps} error={hasError} />;
      case 'city':
        return (
          <HFNCityAutocomplete
            value={value || null}
            onChange={(city) => handleChange(sectionKey, fieldName, city)}
            error={hasError}
            {...additionProps}
          />
        );
      case 'textarea':
        return <HFNTextarea {...commonProps} error={hasError} />;
      case 'select':
      case 'country':
        return (
          <HFNSelect
            selected={value}
            onChange={(opt) => handleChange(sectionKey, fieldName, opt)}
            error={hasError}
            {...additionProps}
          />
        );
      case 'toggle':
        return (
          <HFNToggle
            checked={!!value}
            onCheckedChange={(val) => handleChange(sectionKey, fieldName, val)}
            error={hasError}
            variant="auto"
            {...additionProps}
          />
        );
      case 'checkbox':
        return (
          <HFNCheckbox
            checked={!!value}
            onChange={(e) =>
              handleChange(sectionKey, fieldName, e.target.checked)
            }
            {...additionProps}
            error={hasError}
          />
        );
      case 'autocomplete':
        return (
          <HFNAutocomplete
            selected={value || null}
            onChange={(opt) => {
              handleChange(sectionKey, fieldName, opt);
            }}
            {...additionProps}
            invalid={hasError}
          />
        );
      case 'radio':
        return (
          <HFNRadioGroup
            value={value}
            onValueChange={(val: string) => {
              handleChange(sectionKey, fieldName, val);
            }}
            onBlur={() => {
              handleBlur(sectionKey, fieldName, type, value, fieldValidations);
            }}
            {...additionProps}
            error={hasError}
          />
        );
      default:
        return (
          <div className="text-red-500 text-sm">
            Unsupported field type: {type}
          </div>
        );
    }
  };
  const isValidStringFooter =
    typeof footer === 'string' && footer.trim() !== '';

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-4 hfn-pb-4 hfn-container-flex`}
    >
      {formSchema.map((section, index) => {
        return (
          <div
            key={section.sectionKey}
            className={`hfn-p-4 space-y-4 ${sectionSeparator === 'block' ? `bg-white hfn-shadow-z8` : ``} ${border === true && sectionSeparator === 'block' ? 'border border-[var(--color-border)]' : ''}`}
          >
            {section.sectionTitle && (
              <div className="flex items-center gap-2 border-b border-[var(--color-border)] pb-4">
                {section?.sectionIcon && (
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--theme-notification-bg)]">
                    <HFNIcon name={section.sectionIcon} />
                  </div>
                )}
                <h3 className="hfn-h4">{section.sectionTitle}</h3>
              </div>
            )}
            {typeof section.sectionSubTitle === 'string' ? (
              <div className="hfn-mb-1">
                <HFNSubHeading size="lg" content={section.sectionSubTitle} />
              </div>
            ) : (
              <div className="hfn-mb-1">{section.sectionSubTitle}</div>
            )}
            {section.sectionDesc && (
              <p className="text-sm hfn-text-normal">{section.sectionDesc}</p>
            )}
            <div className="hfn-row">
              {section.sectionFields.map(({ fieldName, properties }) => {
                const {
                  type,
                  label,
                  placeholder,
                  hint, // ← pull out the hint
                  hintPosition = 'bottom',
                  additionProps,
                  gridClass,
                  enableVerify,
                  validations: fieldValidations,
                } = properties;

                // fieldKey is the name you used in your values/errors
                const value = formData[section.sectionKey]?.[fieldName] ?? '';
                const error = errors[section.sectionKey]?.[fieldName];
                const uniqueId = `${section.sectionKey}_${fieldName}`;

                const verifyBtnEnabled =
                  enableVerify && ['email', 'phone']?.includes(type);
                // check if this field has already been verified
                const isVerified =
                  verified[section.sectionKey]?.[fieldName] ?? false;

                const isVisible = evaluateRuleGroup(
                  properties?.visibleWhen,
                  section.sectionKey
                );

                if (!isVisible) {
                  // auto reset hidden field
                  if (formData[section.sectionKey]?.[fieldName]) {
                    handleChange(section.sectionKey, fieldName, null);
                  }
                  return null;
                }

                const isReadOnly = properties?.readOnlyWhen
                  ? evaluateRuleGroup(
                      properties.readOnlyWhen,
                      section.sectionKey
                    )
                  : false;

                const isDisabled = properties?.disableWhen
                  ? evaluateRuleGroup(
                      properties.disableWhen,
                      section.sectionKey
                    )
                  : false;

                return (
                  <div
                    key={uniqueId}
                    className={`${gridClass || `hfn-col-12 hfn-col-md-6`} gap-4 hfn-my-2`}
                  >
                    <label
                      htmlFor={uniqueId}
                      className="flex items-center gap-1 text-sm font-medium hfn-text-normal"
                    >
                      <span className="font-bold min-h-4">{label}</span>

                      {label && fieldValidations?.includes('required') && (
                        <span className="text-red-500">*</span>
                      )}

                      {hint && hintPosition === 'top' && (
                        <HFNTooltip
                          content={hint}
                          side="bottom"
                          sideOffset={8}
                          variant="black"
                        >
                          <HFNIcon
                            name="info"
                            color="currentColor"
                            className="align-middle"
                            size={16}
                          />
                        </HFNTooltip>
                      )}
                    </label>
                    <div
                      className={`${verifyBtnEnabled ? `flex mt-1` : `mt-1`}`}
                    >
                      <div className={`${verifyBtnEnabled ? `w-[80%]` : ``}`}>
                        {renderField(
                          section.sectionKey,
                          fieldName,
                          type,
                          value,
                          {
                            id: uniqueId,
                            name: fieldName,
                            placeholder,
                            ...additionProps,

                            ...(isVerified || isReadOnly
                              ? { readOnly: true }
                              : {}),
                            ...(isDisabled ? { disabled: true } : {}),
                          },
                          error
                        )}
                      </div>

                      {verifyBtnEnabled && (
                        <div className="w-[20%] hfn-ml-2">
                          {isVerified ? (
                            <HFNButton
                              label="Verified"
                              className="w-full"
                              color="success"
                              disabled
                            />
                          ) : (
                            <HFNButton
                              label="Verify"
                              className="w-full"
                              onClick={() =>
                                handleVerify(
                                  section.sectionKey,
                                  fieldName,
                                  type,
                                  value,
                                  fieldValidations
                                )
                              }
                            />
                          )}
                        </div>
                      )}
                    </div>
                    {/* only show hint when there is no error */}
                    {hint && !error && hintPosition === 'bottom' && (
                      <p className="text-sm hfn-text-light font-normal mt-1">
                        {hint}
                      </p>
                    )}
                    {error && (
                      <p className="text-sm text-red-600 font-normal mt-1">
                        {error}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            {formSchema?.length - 1 === index && (
              <>
                <div
                  className={buttonGroupClassNames}
                  style={buttonGroupStyles}
                  {...restButtonGroupProps}
                >
                  <div>
                    {enableCancelButton && <HFNButton {...cancelButtonProps} />}
                  </div>
                  <div className="ml-auto">
                    {enableResetButton && <HFNButton {...resetButtonProps} />}
                    {submitButton ?? (
                      <HFNButton
                        color="auto"
                        label="Submit"
                        onClick={() => {}}
                        size="md"
                        variant="solid"
                        {...submitButtonProps}
                      />
                    )}
                  </div>
                </div>
                {isValidStringFooter ? (
                  <p className="text-sm hfn-text-normal hfn-pt-4 border-t border-[var(--color-border)] hfn-mt-4">
                    {footer}
                  </p>
                ) : (
                  <div className="hfn-pt-4 border-t border-[var(--color-border)] hfn-mt-4">
                    {footer}
                  </div>
                )}
              </>
            )}
          </div>
        );
      })}
    </form>
  );
};

DynamicForm.displayName = 'HFNDynamicForm';
