'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';

interface NotificationTogglesProps {
  preferences: Record<string, boolean>;
  onToggle: (key: string, value: boolean) => void;
}

const ALERT_TYPES = [
  { key: 'frost', label: 'Frost Warnings', icon: '❄️' },
  { key: 'drought', label: 'Drought Alerts', icon: '🏜️' },
  { key: 'flood', label: 'Flood Warnings', icon: '🌊' },
  { key: 'heatwave', label: 'Heatwave Alerts', icon: '🌡️' },
  { key: 'storm', label: 'Storm Warnings', icon: '⛈️' },
  { key: 'pest', label: 'Pest Alerts', icon: '🐛' },
];

export const NotificationToggles: React.FC<NotificationTogglesProps> = ({
  preferences,
  onToggle,
}) => {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Alert Preferences
      </h3>
      <div className="space-y-3">
        {ALERT_TYPES.map((alert) => (
          <div
            key={alert.key}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{alert.icon}</span>
              <span className="text-sm font-medium text-gray-900">
                {alert.label}
              </span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={preferences[alert.key] || false}
                onChange={(e) => onToggle(alert.key, e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>
        ))}
      </div>
    </Card>
  );
};