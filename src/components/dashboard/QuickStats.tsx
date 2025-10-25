'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { TrendingUp, AlertTriangle, Sprout } from 'lucide-react';

interface QuickStatsProps {
  activeAlerts: number;
  cropsMonitored: number;
  weatherScore: number;
}

export const QuickStats: React.FC<QuickStatsProps> = ({
  activeAlerts,
  cropsMonitored,
  weatherScore,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card padding="md">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Active Alerts</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{activeAlerts}</p>
          </div>
          <AlertTriangle className="w-10 h-10 text-warning-500" />
        </div>
      </Card>

      <Card padding="md">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Crops Monitored</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{cropsMonitored}</p>
          </div>
          <Sprout className="w-10 h-10 text-primary-500" />
        </div>
      </Card>

      <Card padding="md">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Weather Score</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{weatherScore}/100</p>
          </div>
          <TrendingUp className="w-10 h-10 text-blue-500" />
        </div>
      </Card>
    </div>
  );
};