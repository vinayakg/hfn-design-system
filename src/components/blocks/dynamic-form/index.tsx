'use client';

import React, { ChangeEvent, useState } from 'react';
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
} from '@/index';
import { FormSchema, FormValues } from './DynamicForm.types';

export interface DynamicFormProps {
  formSchema: FormSchema;
  initialValues?: FormValues;
  onSubmit?: (values: Record<string, unknown>) => void;
  onReset?: () => void;
  submitButton?: React.ReactNode;
  resetButton?: React.ReactNode;
  columns?: 1 | 2 | 3;
  buttonGroupProps?: React.HTMLAttributes<HTMLDivElement>;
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
  onReset,
  submitButton,
  resetButton,
  columns = 2,
  buttonGroupProps = {},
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
    'mt-4',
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

  // --- submit ---
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, Record<string, string>> = {};
    let hasError = false;

    formSchema.forEach(({ sectionKey, sectionFields }) => {
      sectionFields.forEach(({ fieldName, properties }) => {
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

  // --- reset ---
  const handleReset = () => {
    setFormData(initialValues);
    setErrors({});
    onReset?.();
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

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {formSchema.map((section, idx) => {
        const isLast = idx === formSchema.length - 1;
        const gridClasses = [
          'grid',
          'grid-cols-1',
          columns >= 2 ? 'sm:grid-cols-2' : '',
          columns >= 3 ? 'lg:grid-cols-3' : '',
          'gap-6',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <div
            key={section.sectionKey}
            className={`px-4 pb-10 space-y-4${!isLast ? ' border-b' : ''}`}
          >
            {section.sectionTitle && (
              <h3 className="hfn-h4 border-b pb-2">{section.sectionTitle}</h3>
            )}
            {section.sectionDesc && (
              <p className="text-sm text-gray-500">{section.sectionDesc}</p>
            )}
            <div className={gridClasses}>
              {section.sectionFields.map(({ fieldName, properties }) => {
                const {
                  type,
                  label,
                  placeholder,
                  hint, // ← pull out the hint
                  additionProps,
                  validations: fieldValidations,
                } = properties;

                // fieldKey is the name you used in your values/errors
                const value = formData[section.sectionKey]?.[fieldName] ?? '';
                const error = errors[section.sectionKey]?.[fieldName];
                const uniqueId = `${section.sectionKey}_${fieldName}`;

                return (
                  <div key={uniqueId} className="space-y-1">
                    <label
                      htmlFor={uniqueId}
                      className="block text-sm font-semibold text-gray-700"
                    >
                      {label}
                      {fieldValidations?.includes('required') && (
                        <span className="text-red-500"> *</span>
                      )}
                    </label>
                    <div className="mt-1">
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
                        },
                        error
                      )}
                    </div>
                    {/* only show hint when there is no error */}
                    {hint && !error && (
                      <p className="text-sm text-gray-400 font-normal mt-1">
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
          </div>
        );
      })}

      <div
        className={buttonGroupClassNames}
        style={buttonGroupStyles}
        {...restButtonGroupProps}
      >
        {resetButton ?? (
          <HFNButton
            color="default"
            label="Reset"
            onClick={handleReset}
            size="md"
            variant="solid"
          />
        )}
        {submitButton ?? (
          <HFNButton
            color="auto"
            label="Submit"
            onClick={() => {}}
            size="md"
            variant="solid"
          />
        )}
      </div>
    </form>
  );
};

DynamicForm.displayName = 'HFNDynamicForm';
