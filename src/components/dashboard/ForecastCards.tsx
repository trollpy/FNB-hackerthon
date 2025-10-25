'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { ForecastDay } from '@/types/weather';
import { formatTemperature, formatDate } from '@/lib/utils';
import { CloudRain, Cloud, Sun } from 'lucide-react';

interface ForecastCardsProps {
  forecast: ForecastDay[];
}

export const ForecastCards: React.FC<ForecastCardsProps> = ({ forecast }) => {
  const getWeatherIcon = (icon: string) => {
    if (icon.includes('rain')) return <CloudRain className="w-8 h-8 text-blue-500" />;
    if (icon.includes('cloud')) return <Cloud className="w-8 h-8 text-gray-500" />;
    return <Sun className="w-8 h-8 text-yellow-500" />;
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">7-Day Forecast</h3>
      <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide">
        {forecast.map((day, index) => (
          <Card 
            key={index} 
            padding="sm"
            className="min-w-[140px] flex-shrink-0 hover:shadow-lg transition-shadow"
          >
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700">
                {index === 0 ? 'Today' : formatDate(day.date)}
              </p>
              <div className="my-3 flex justify-center">
                {getWeatherIcon(day.icon)}
              </div>
              <div className="space-y-1">
                <p className="text-lg font-bold text-gray-900">
                  {formatTemperature(day.tempMax)}
                </p>
                <p className="text-sm text-gray-500">
                  {formatTemperature(day.tempMin)}
                </p>
              </div>
              <div className="mt-2 pt-2 border-t border-gray-200">
                <div className="flex justify-between text-xs text-gray-600">
                  <span>💧 {day.rainfall}mm</span>
                  <span>💨 {day.windSpeed}km/h</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};