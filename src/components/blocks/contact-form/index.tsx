import React from 'react';
import { DynamicForm } from '../dynamic-form';
import { HFNButton } from '@/components/core/button';

export interface ContactFormValues {
  contact: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    comments: string;
  };
}

export type FormValues = Record<
  string,
  Record<string, string | number | boolean | object | null>
>;

export interface ContactFormProps {
  /** Title for the form section */
  sectionTitle?: string;
  /** Description for the form section */
  sectionDescription?: string;
  initialValues?: FormValues;
  onSubmit: (values: ContactFormValues) => void | Promise<void>;

  /** Text to display on the submit button */
  buttonText?: string;
  /** Width of the submit button (e.g. '100%', 200) */
  buttonFullWidth?: boolean;
  /** Position of the submit button within its container */
  buttonPosition?: 'left' | 'center' | 'right';
  /** Override labels for individual fields, keyed by fieldName */
  labelOverrides?: Record<string, string>;
}

const ContactForm: React.FC<ContactFormProps> = ({
  sectionTitle = 'Contact Us',
  sectionDescription = 'Fill out the form and we will get back to you soon.',
  initialValues = {},
  onSubmit,
  buttonText = 'Contact',
  buttonFullWidth = false,
  buttonPosition = 'center',
  labelOverrides = {},
}) => {
  const buttonClass = buttonFullWidth ? 'w-full' : '';
  // Map our position prop to CSS flex alignment
  const justifyMap: Record<'left' | 'center' | 'right', string> = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
  };

  const formSchema = [
    {
      sectionKey: 'contact',
      sectionTitle: sectionTitle,
      sectionDesc: sectionDescription,
      sectionFields: [
        {
          fieldName: 'firstName',
          properties: {
            type: 'text',
            label: labelOverrides.firstName || 'First Name',
            validations: ['required', 'whiteSpace'],
          },
        },
        {
          fieldName: 'lastName',
          properties: {
            type: 'text',
            label: labelOverrides.lastName || 'Last Name',
            validations: ['required', 'whiteSpace'],
          },
        },
        {
          fieldName: 'email',
          properties: {
            type: 'email',
            label: labelOverrides.email || 'Email',
            validations: ['required'],
          },
        },
        {
          fieldName: 'phone',
          properties: {
            type: 'phone',
            label: labelOverrides.phone || 'Phone Number',
            validations: ['required'],
          },
        },
        {
          fieldName: 'address',
          properties: {
            type: 'textarea',
            label: labelOverrides.address || 'Address',
            validations: ['required'],
          },
        },
        {
          fieldName: 'comments',
          properties: {
            type: 'textarea',
            label: labelOverrides.comments || 'Comments / Message',
            validations: ['required'],
          },
        },
      ],
    },
  ];

  const defaultValues: ContactFormValues = {
    contact: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      comments: '',
      ...(initialValues.contact || {}),
    },
  };

  const handleSubmit = (values: Record<string, unknown>) => {
    // Cast our loose record to the strict ContactFormValues
    const typedValues = values as unknown as ContactFormValues;
    onSubmit(typedValues);
  };

  return (
    <DynamicForm
      formSchema={formSchema}
      initialValues={defaultValues as unknown as FormValues}
      onSubmit={handleSubmit}
      buttonGroupProps={{
        className: `flex ${justifyMap[buttonPosition]}`,
      }}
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
      resetButton=""
    />
  );
};

export default ContactForm;
