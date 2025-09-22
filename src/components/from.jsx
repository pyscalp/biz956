// src/components/FormField.jsx
import React from 'react';

/**
 * Reusable FormField component for input and textarea with label and error display.
 * @param {object} props - Component props.
 * @param {string} props.label - The label for the form field.
 * @param {string} props.id - The unique ID for the input/textarea.
 * @param {'text' | 'email' | 'password' | 'number' | 'textarea'} [props.type='text'] - The type of input field.
 * @param {object} props.register - The register function from react-hook-form.
 * @param {object} [props.error] - The error object for the field from react-hook-form.
 * @param {string} [props.placeholder] - Placeholder text for the input.
 * @param {string} [props.className] - Additional CSS classes for the container.
 * @param {React.InputHTMLAttributes<HTMLInputElement> | React.TextareaHTMLAttributes<HTMLTextAreaElement>} [props.inputProps] - Additional props for the input/textarea element.
 */
const FormField = ({ label, id, type = 'text', register, error, placeholder, className = '', ...inputProps }) => {
  const inputBaseStyles = 'mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm';
  const errorStyles = error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : '';

  return (
    <div className={`mb-4 ${className}`}>
      <label htmlFor={id} className="block text-sm font-medium text-dark">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={id}
          {...register(id)}
          rows="4"
          className={`${inputBaseStyles} ${errorStyles}`}
          placeholder={placeholder}
          aria-invalid={error ? "true" : "false"}
          {...inputProps}
        ></textarea>
      ) : (
        <input
          type={type}
          id={id}
          {...register(id)}
          className={`${inputBaseStyles} ${errorStyles}`}
          placeholder={placeholder}
          aria-invalid={error ? "true" : "false"}
          {...inputProps}
        />
      )}
      {error && <p role="alert" className="mt-1 text-sm text-red-500">{error.message}</p>}
    </div>
  );
};

export default FormField;