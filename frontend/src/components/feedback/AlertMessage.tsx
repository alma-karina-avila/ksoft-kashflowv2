import { useCallback, useEffect, useState } from 'react';

interface AlertMessageProps {
  type?: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
  autoClose?: boolean;
  autoCloseDuration?: number;
}

const AlertMessage = ({
  type = 'info',
  message,
  onClose,
  autoClose = true,
  autoCloseDuration = 4000,
}: AlertMessageProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!autoClose || !isVisible) return;

    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onClose) {
        onClose();
      }
    }, autoCloseDuration);

    return () => clearTimeout(timer);
  }, [autoClose, autoCloseDuration, onClose, isVisible]);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    if (onClose) {
      onClose();
    }
  }, [onClose]);

  if (!isVisible) return null;

  return (
    <div className={`alert alert-${type}`}>
      <span>{message}</span>
      <button
        className="alert-close"
        onClick={handleClose}
        aria-label="Close alert"
        type="button"
      >
        ✕
      </button>
    </div>
  );
};

export default AlertMessage;

