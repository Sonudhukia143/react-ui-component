import React, { useState } from 'react';

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showClearButton?: boolean;
  showPasswordToggle?: boolean;
  loading?: boolean;
  darkMode?: boolean;
}

const sizeClasses = {
  sm: 'p-2 text-sm',
  md: 'p-3 text-base',
  lg: 'p-4 text-lg',
};

const variantClasses = {
  filled: 'bg-gray-100 border border-gray-300 dark:bg-gray-700 dark:border-gray-600',
  outlined: 'border border-gray-500 bg-white dark:bg-gray-800 dark:border-gray-700',
  ghost: 'border-b border-gray-400 bg-transparent dark:border-gray-600 dark:text-white',
};

const InputField: React.FC<InputFieldProps> = ({
  value = '',
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = 'outlined',
  size = 'md',
  showClearButton = false,
  showPasswordToggle = false,
  loading = false,
  darkMode = false,
}) => {
  const [inputType, setInputType] = useState('text');

  const handleClear = () => {
    if (onChange) {
      onChange({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  const togglePassword = () => {
    setInputType((prev) => (prev === 'text' ? 'password' : 'text'));
  };

  return (
    <div className={`flex flex-col space-y-1 ${darkMode ? 'text-white' : 'text-gray-700'}`}>
      {label && (
        <label htmlFor={label} className="font-medium">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={label}
          type={showPasswordToggle ? inputType : 'text'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid}
          className={`w-full ${sizeClasses[size]} ${variantClasses[variant]} rounded-md focus:outline-none focus:ring-2 ${
            darkMode ? 'focus:ring-blue-400' : 'focus:ring-blue-500'
          } disabled:opacity-50 ${invalid ? 'border-red-500' : ''}`}
        />
        {showClearButton && value && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-10 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white"
            aria-label="Clear input"
          >
            ✕
          </button>
        )}
        {showPasswordToggle && (
          <button
            type="button"
            onClick={togglePassword}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white"
            aria-label="Toggle password visibility"
          >
            {inputType === 'text' ? '🙈' : '👁️'}
          </button>
        )}
        {loading && (
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>
      {helperText && !invalid && (
        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{helperText}</p>
      )}
      {invalid && errorMessage && (
        <p className="text-sm text-red-500">{errorMessage}</p>
      )}
    </div>
  );
};

export default InputField;
