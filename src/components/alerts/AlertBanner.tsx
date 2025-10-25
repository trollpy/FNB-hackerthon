'use client';

import React from 'react';
import { Alert } from '@/types/alert';
import { AlertTriangle, X } from 'lucide-react';

interface AlertBannerProps {
  alert: Alert;
  onDismiss: (id: string) => void;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({ alert, onDismiss }) => {
  const getBgColor = () => {
    switch (alert.severity) {
      case 'danger': return 'bg-danger-100 border-danger-500';
      case 'warning': return 'bg-warning-100 border-warning-500';
      default: return 'bg-blue-100 border-blue-500';
    }
  };

  const getTextColor = () => {
    switch (alert.severity) {
      case 'danger': return 'text-danger-800';
      case 'warning': return 'text-warning-800';
      default: return 'text-blue-800';
    }
  };

  return (
    <div className={`${getBgColor()} border-l-4 p-4 rounded-r-lg mb-4`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <AlertTriangle className={`w-5 h-5 ${getTextColor()}`} />
          <div>
            <p className={`font-semibold ${getTextColor()}`}>{alert.title}</p>
            <p className={`text-sm ${getTextColor()} opacity-90`}>{alert.description}</p>
          </div>
        </div>
        <button
          onClick={() => onDismiss(alert.id)}
          className="ml-4 hover:bg-white/50 p-1 rounded transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};