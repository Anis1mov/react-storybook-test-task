import React, { useState, forwardRef } from 'react';
import './Input.css';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  clearable?: boolean;
  showPasswordToggle?: boolean;
  className?: string;
  onClear?: () => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = 'text',
      clearable = false,
      showPasswordToggle = false,
      className = '',
      onClear,
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const [inputType, setInputType] = useState(type);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const handlePasswordToggle = () => {
      const newVisibility = !isPasswordVisible;
      setIsPasswordVisible(newVisibility);
      setInputType(newVisibility ? 'text' : 'password');
    };

    const handleClear = () => {
      if (onClear) {
        onClear();
      }
    };

    const shouldShowPasswordToggle = type === 'password' || showPasswordToggle;
    const shouldShowClearButton =
      clearable && value && String(value).length > 0;

    return (
      <div className={`input-container ${className}`}>
        <input
          ref={ref}
          type={inputType}
          value={value}
          onChange={onChange}
          className="input-field"
          {...props}
        />

        {shouldShowClearButton && (
          <button
            type="button"
            className="input-clear-button"
            onClick={handleClear}
            aria-label="Clear field"
          >
            ✕
          </button>
        )}

        {shouldShowPasswordToggle && (
          <button
            type="button"
            className="input-password-toggle"
            onClick={handlePasswordToggle}
            aria-label={
              isPasswordVisible ? 'Hide password' : 'Show password'
            }
          >
            {isPasswordVisible ? '👁️' : '👁️‍🗨️'}
          </button>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
