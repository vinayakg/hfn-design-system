// src/components/blocks/dynamic-form/DynamicForm.types.ts
export interface FieldProperties {
  type: string;
  label?: string;
  placeholder?: string;
  hint?: string;
  validations?: string[];
  additionProps?: Record<string, unknown>;
}

export interface SectionField {
  fieldName: string;
  properties: FieldProperties;
}

export interface FormSection {
  sectionKey: string;
  sectionTitle: string;
  sectionDesc?: string;
  sectionFields: SectionField[];
}

export type FormSchema = FormSection[];

export type FormValues = Record<
  string,
  Record<string, string | object | number | boolean | null>
>;
