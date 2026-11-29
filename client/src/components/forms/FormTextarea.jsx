import React from 'react';

export default function FormTextarea({
  label,
  id,
  placeholder,
  value,
  onChange,
  rows = 3,
  error,
  helperText,
  required = false,
  disabled = false,
  className = '',
  ...props
}) {
  const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={textareaId} className="label flex items-center justify-between">
          <span>
            {label} {required && <span className="text-amber-600 font-bold">*</span>}
          </span>
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`input resize-none py-2.5 ${
          error
            ? 'border-red-400 focus:ring-red-400/20 focus:border-red-500'
            : 'border-cream-400 focus:border-brand-blue'
        } ${disabled ? 'bg-cream-100 text-brand-muted cursor-not-allowed' : ''}`}
        {...props}
      />

      {error ? (
        <p className="text-xs text-red-600 font-bold mt-1">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-brand-muted mt-1">{helperText}</p>
      ) : null}
    </div>
  );
}
