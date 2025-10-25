'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/types/alert';
import { AlertTriangle, Info, X, CheckCircle } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface AlertCardProps {
  alert: Alert;
  onDismiss: (id: string) => void;
}

export const AlertCard: React.FC<AlertCardProps> = ({ alert, onDismiss }) => {
  const getIcon = () => {
    switch (alert.severity) {
      case 'danger':
        return <AlertTriangle className="w-6 h-6 text-danger-500" />;
      case 'warning':
        return <AlertTriangle className="w-6 h-6 text-warning-500" />;
      default:
        return <Info className="w-6 h-6 text-blue-500" />;
    }
  };

  const getBadgeVariant = () => {
    switch (alert.severity) {
      case 'danger': return 'danger';
      case 'warning': return 'warning';
      default: return 'info';
    }
  };

  return (
    <Card className={`border-l-4 ${
      alert.severity === 'danger' ? 'border-l-danger-500' :
      alert.severity === 'warning' ? 'border-l-warning-500' :
      'border-l-blue-500'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          {getIcon()}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold text-gray-900">{alert.title}</h3>
              <Badge variant={getBadgeVariant()}>
                {alert.type.toUpperCase()}
              </Badge>
            </div>
            <p className="text-sm text-gray-700 mb-3">{alert.description}</p>
            
            <div className="mb-3">
              <p className="text-xs text-gray-500 mb-1">
                Valid until: {formatDate(alert.validUntil)}
              </p>
              <p className="text-xs text-gray-500">
                Affected crops: {alert.affectedCrops.join(', ')}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-sm font-medium text-gray-900 mb-2">What to do:</p>
              <ul className="space-y-1">
                {alert.actionItems.map((item, index) => (
                  <li key={index} className="flex items-start text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-primary-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        <button
          onClick={() => onDismiss(alert.id)}
          className="ml-4 p-1 hover:bg-gray-100 rounded transition-colors"
          aria-label="Dismiss alert"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>
    </Card>
  );
};