/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from 'react';
import { HFNButton } from '../button';
import { InputText } from '../input-text';
import { InputSelect, SelectOption } from '../select';
import { X } from 'lucide-react';

export interface FilterField {
  key: string;
  label: string;
  type: 'text' | 'select' | 'date' | 'number';
  placeholder?: string;
  options?: Array<{ label: string; value: string }>;
  required?: boolean;
  defaultValue?: any;
}

export interface FilterModalConfig {
  title?: string;
  layout: {
    rows: number;
    columns: number;
  };
  fields: FilterField[];
  onApply: (filters: Record<string, any>) => void;
  onClose: () => void;
  initialValues?: Record<string, any>;
}

interface FilterModalProps {
  config: FilterModalConfig;
  isOpen: boolean;
}

export const FilterModal: React.FC<FilterModalProps> = ({ config, isOpen }) => {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      // Initialize form data with default values
      const initialData: Record<string, any> = {};
      config.fields.forEach((field) => {
        initialData[field.key] =
          config.initialValues?.[field.key] || field.defaultValue || '';
      });
      setFormData(initialData);
      setErrors({});
    }
  }, [isOpen, config.fields, config.initialValues]);

  const handleFieldChange = (key: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));

    // Clear error when user starts typing
    if (errors[key]) {
      setErrors((prev) => ({
        ...prev,
        [key]: '',
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    config.fields.forEach((field) => {
      if (
        field.required &&
        (!formData[field.key] || formData[field.key] === '')
      ) {
        newErrors[field.key] = `${field.label} is required`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleApply = () => {
    if (validateForm()) {
      config.onApply(formData);
    }
  };

  const handleClose = () => {
    setFormData({});
    setErrors({});
    config.onClose();
  };

  const renderField = (field: FilterField) => {
    const value = formData[field.key] || '';
    const error = Boolean(errors[field.key]);

    switch (field.type) {
      case 'select': {
        const selectOptions: SelectOption[] = [
          { label: 'All', value: '' },
          ...(field.options?.map((opt) => ({
            label: opt.label,
            value: opt.value,
          })) || []),
        ];
        return (
          <div key={field.key} className="space-y-1">
            <label htmlFor={field.key} className="text-sm font-medium">
              {field.label}
            </label>
            <InputSelect
              options={selectOptions}
              selected={selectOptions.find((opt) => opt.value === value)}
              onChange={(selected) => {
                const val = Array.isArray(selected)
                  ? selected[0]?.value
                  : selected?.value;
                handleFieldChange(field.key, val || '');
              }}
              placeholder={field.placeholder || `Select ${field.label}`}
              className="w-full"
            />
            {error && <p className="text-xs text-red-500">{error}</p>}
          </div>
        );
      }

      case 'date':
        return (
          <div key={field.key} className="space-y-1">
            <label htmlFor={field.key} className="text-sm font-medium">
              {field.label}
            </label>
            <InputText
              name={field.key}
              inputType="text"
              value={value}
              onChange={(val) => handleFieldChange(field.key, val)}
              placeholder={field.placeholder || 'DD/MM/YYYY'}
              error={error}
              className="w-full"
            />
          </div>
        );

      case 'number':
        return (
          <div key={field.key} className="space-y-1">
            <label htmlFor={field.key} className="text-sm font-medium">
              {field.label}
            </label>
            <InputText
              name={field.key}
              inputType="number"
              value={value}
              onChange={(val) => handleFieldChange(field.key, val)}
              placeholder={field.placeholder}
              error={error}
              className="w-full"
            />
          </div>
        );

      default: // text
        return (
          <div key={field.key} className="space-y-1">
            <label htmlFor={field.key} className="text-sm font-medium">
              {field.label}
            </label>
            <InputText
              name={field.key}
              inputType="text"
              value={value}
              onChange={(val) => handleFieldChange(field.key, val)}
              placeholder={field.placeholder}
              error={error}
              className="w-full"
            />
          </div>
        );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-2 sm:p-4">
      <div className="max-h-[95vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-[#212529] sm:text-xl">
            {config.title || 'Filter'}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 text-gray-400 transition-colors hover:text-gray-600 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Content */}
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {config.fields.map((field) => renderField(field))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col items-center justify-end gap-3 border-t border-gray-200 bg-white p-4 sm:flex-row sm:p-6">
          <HFNButton
            variant="outline"
            onClick={handleClose}
            className="w-full px-6 sm:w-auto"
          >
            Close
          </HFNButton>
          <HFNButton onClick={handleApply} className="w-full px-6 sm:w-auto">
            Apply Filters
          </HFNButton>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
