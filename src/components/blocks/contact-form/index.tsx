import React from 'react';
import { DynamicForm } from '../dynamic-form';
import { HFNButton } from '@/components/core/button';

export type FormValues = Record<
  string,
  Record<string, string | number | boolean | object | null>
>;

export type ValidationRule = 'required' | 'whiteSpace';

export interface FieldConfig {
  type: string;
  label: string;
  validations?: ValidationRule[];
  gridClass?: string;
}

export interface ContactFormProps {
  /** Title for the form section */
  title?: string;
  /** Description for the form section */
  description?: string;
  initialValues?: FormValues;
  onSubmit: (values: FormValues) => void | Promise<void>;

  /** Text to display on the submit button */
  buttonText?: string;
  /** Width of the submit button (e.g. '100%', 200) */
  buttonFullWidth?: boolean;
  /** Position of the submit button within its container */
  buttonPosition?: 'left' | 'center' | 'right';
  /** Number of columns for the form layout */
  fieldSet: Array<FieldConfig>;
  columns?: 1 | 2;
  border?: boolean;
  footer?: string | React.ReactNode;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  title = 'Contact Us',
  description = 'Fill out the form and we will get back to you soon.',
  initialValues = {},
  onSubmit,
  buttonText = 'Contact',
  buttonFullWidth = false,
  buttonPosition = 'center',
  fieldSet,
  columns = 1,
  border = false,
  footer,
}) => {
  const buttonClass = buttonFullWidth ? 'w-full' : '';
  // Map our position prop to CSS flex alignment
  const justifyMap: Record<'left' | 'center' | 'right', string> = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
  };

  const generateFieldName = (label = '') =>
    label
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '') // remove special chars (/ , etc.)
      .trim()
      .split(/\s+/) // split by spaces
      .map((word, index) =>
        index === 0 ? word : word[0].toUpperCase() + word.slice(1)
      )
      .join('');

  const transformedFields =
    fieldSet?.map((field) => ({
      fieldName: generateFieldName(field.label),
      properties: field,
    })) || [];

  const formSchema = [
    {
      sectionKey: 'contact',
      sectionTitle: title,
      sectionDesc: description,
      sectionFields: transformedFields,
      sectionSubTitle: 'Contact sub title',
    },
  ];

  const sectionKey = 'contact';
  const computedInitialValues: FormValues = {
    [sectionKey]: transformedFields.reduce(
      (acc, { fieldName }) => {
        const sectionInit = initialValues?.[sectionKey] || {};
        acc[fieldName] = sectionInit[fieldName] ?? '';
        return acc;
      },
      {} as Record<string, string | number | boolean | object | null>
    ),
  };

  const handleSubmit = (values: FormValues) => {
    onSubmit(values);
  };

  return (
    <DynamicForm
      formSchema={formSchema}
      initialValues={computedInitialValues}
      columns={columns}
      onSubmit={handleSubmit}
      buttonGroupProps={{
        className: `flex ${justifyMap[buttonPosition]}`,
      }}
      border={border}
      footer={footer}
      submitButton={
        <HFNButton
          color="auto"
          label={buttonText}
          onClick={() => {}}
          size="md"
          variant="solid"
          className={buttonClass}
        />
      }
    />
  );
};
