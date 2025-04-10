import React, { useEffect } from 'react';
import './Notification.css';

const Notification = ({ message, isVisible, onHide }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onHide();
      }, 4000); // 4 seconds duration

      return () => clearTimeout(timer);
    }
  }, [isVisible, onHide]);

  if (!isVisible) return null;

  const isError = message.includes('❌');
  const className = `notification ${isError ? 'error' : 'success'}`;

  return (
    <div className={className}>
      {message}
    </div>
  );
};

export default Notification; 