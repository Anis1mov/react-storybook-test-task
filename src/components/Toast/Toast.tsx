import React, { useEffect, useState, useCallback } from 'react';
import './Toast.css';

export interface ToastProps {
  type?: 'success' | 'error' | 'warning' | 'info';
  message: string;
  title?: string;
  duration?: number;
  closable?: boolean;
  onClose?: () => void;
  position?:
    | 'top-right'
    | 'top-left'
    | 'bottom-right'
    | 'bottom-left'
    | 'top-center'
    | 'bottom-center';
  className?: string;
}

export const Toast: React.FC<ToastProps> = ({
  type = 'info',
  message,
  title,
  duration = 5000,
  closable = true,
  onClose,
  position = 'bottom-right',
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClose = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsVisible(false);
      if (onClose) {
        onClose();
      }
    }, 300); // Час анімації закриття
  }, [onClose]);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, handleClose]);

  if (!isVisible) {
    return null;
  }

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      case 'warning':
        return '⚠️';
      case 'info':
      default:
        return 'ℹ️';
    }
  };

  return (
    <div
      className={`toast toast--${type} toast--${position} ${isAnimating ? 'toast--closing' : ''} ${className}`}
      role="alert"
      aria-live="polite"
    >
      <div className="toast__content">
        <div className="toast__icon">{getIcon()}</div>
        <div className="toast__body">
          {title && <div className="toast__title">{title}</div>}
          <div className="toast__message">{message}</div>
        </div>
        {closable && (
          <button
            className="toast__close"
            onClick={handleClose}
            aria-label="Close message"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};
