import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" role="region" aria-label="Notifications">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 className="toast-icon success" size={18} />,
          error: <AlertCircle className="toast-icon error" size={18} />,
          info: <Info className="toast-icon info" size={18} />
        };

        return (
          <div
            key={toast.id}
            className={`toast-item toast-${toast.type || 'info'} animate-slide-in`}
            role="alert"
          >
            <div className="toast-icon-wrapper">
              {icons[toast.type] || icons.info}
            </div>
            <div className="toast-content">
              {toast.title && <div className="toast-title">{toast.title}</div>}
              <div className="toast-message">{toast.message}</div>
            </div>
            <button
              className="toast-close"
              onClick={() => onDismiss(toast.id)}
              aria-label="Close notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
