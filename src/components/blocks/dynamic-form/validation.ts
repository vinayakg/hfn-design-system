export interface ValidationRule {
  pattern?: RegExp;
  validate?: (value: any) => boolean; // eslint-disable-line @typescript-eslint/no-explicit-any
  message: string;
}

export type ValidationInput =
  | string
  | number
  | boolean
  | null
  | undefined
  | Record<string, unknown>
  | unknown[];

// explicitly typed object with index signature
export const validations: Record<string, ValidationRule> = {
  required: {
    validate: (value: ValidationInput) => {
      if (value === null || value === undefined) return false;

      // string
      if (typeof value === 'string') {
        return value.trim().length > 0;
      }

      // number
      if (typeof value === 'number') return true;

      // boolean
      if (typeof value === 'boolean') return true;

      // array (non-empty)
      if (Array.isArray(value)) {
        return value.length > 0;
      }

      // object (non-null)
      if (typeof value === 'object') {
        return Object.keys(value).length > 0;
      }

      return false;
    },
    message: 'This field is required.',
  },

  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address.',
  },

  numeric: {
    pattern: /^[0-9]+$/,
    message: 'Only numbers are allowed.',
  },

  whiteSpace: {
    pattern: /^[^\s]+(?:[\s]+[^\s]+)*$/,
    message: 'Extra whitespace not allowed.',
  },

  name: {
    pattern:
      /^[^ <>'\\"/;^`~_=+|?!@#$%^&*()[\]{}][^<>'\\"/;^`~_=+|?!@#$%^&*()[\]{}]*$/,
    message:
      'Whitespaces are not allowed at the start & Special characters are not allowed.',
  },

  alphabet: {
    pattern:
      /^[^ <>'\\"/;^`~_=+|?!@#$%^&*()[\]{}0-9][^<>'\\"/;^`~_=+|?!@#$%^&*()[\]{}0-9]*$/,
    message: 'Only alphabets are allowed',
  },
};
