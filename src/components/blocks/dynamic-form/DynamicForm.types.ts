import { IconName } from '@/components/core/icon';

export type ConditionOperator = 'equals' | 'notEquals' | 'in' | 'notIn';

export interface Condition {
  /** Optional for cross-section dependency */
  section?: string;
  field: string;
  operator: ConditionOperator;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any;
}

export interface RuleGroup {
  operator: 'AND' | 'OR';
  conditions: Condition[];
}

// src/components/blocks/dynamic-form/DynamicForm.types.ts
export interface FieldProperties {
  type: string;
  label?: string | React.ReactNode;
  placeholder?: string;
  hint?: string;
  hintPosition?: 'top' | 'bottom';
  validations?: string[];
  gridClass?: string;
  additionProps?: Record<string, unknown>;
  enableVerify?: boolean;

  /** Field visibility rules */
  visibleWhen?: RuleGroup;

  /** Makes field readonly dynamically */
  readOnlyWhen?: RuleGroup;

  /** Makes field disabled dynamically */
  disableWhen?: RuleGroup;
}

export interface SectionField {
  fieldName: string;
  properties: FieldProperties;
}

export interface FormSection {
  sectionKey: string;
  sectionTitle: string;
  sectionIcon?: IconName;
  sectionDesc?: string;
  /**
   * Optional CSS grid classes for this section's container. Overrides default column logic.
   */
  gridClass?: string;
  sectionFields: SectionField[];
  sectionSubTitle?: string | React.ReactNode;
}

export type FormSchema = FormSection[];

export type FormValues = Record<
  string,
  Record<string, string | object | number | boolean | null>
>;
