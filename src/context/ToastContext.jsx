import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-notification toast-${t.type}`}>
            <div className="toast-content">
              <i
                className={`fas ${
                  t.type === 'success'
                    ? 'fa-circle-check'
                    : t.type === 'error'
                    ? 'fa-circle-xmark'
                    : 'fa-circle-info'
                }`}
                style={{
                  color:
                    t.type === 'success'
                      ? '#10b981'
                      : t.type === 'error'
                      ? '#ef4444'
                      : '#6366f1',
                  fontSize: '1.2rem'
                }}
              ></i>
              <span className="toast-message">{t.message}</span>
            </div>
            <button
              className="toast-close"
              onClick={() => removeToast(t.id)}
              aria-label="Close notification"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
