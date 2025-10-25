'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { CurrentWeather } from '@/types/weather';
import { formatTemperature } from '@/lib/utils';
import { Cloud, Droplets, Wind, Sun } from 'lucide-react';

interface WeatherHeroProps {
  weather: CurrentWeather;
}

export const WeatherHero: React.FC<WeatherHeroProps> = ({ weather }) => {
  return (
    <Card className="bg-gradient-to-br from-primary-500 to-primary-700 text-white">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <div className="flex-1">
          <h2 className="text-sm font-medium opacity-90">{weather.location}</h2>
          <div className="flex items-center mt-2">
            <span className="text-6xl font-bold">
              {formatTemperature(weather.temperature)}
            </span>
            <div className="ml-4">
              <Cloud className="w-12 h-12" />
              <p className="text-sm capitalize mt-1">{weather.description}</p>
            </div>
          </div>
          <p className="text-sm mt-2 opacity-90">
            Feels like {formatTemperature(weather.feelsLike)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6 md:mt-0 md:ml-8">
          <div className="flex items-center space-x-2">
            <Droplets className="w-5 h-5" />
            <div>
              <p className="text-xs opacity-90">Humidity</p>
              <p className="text-lg font-semibold">{weather.humidity}%</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Wind className="w-5 h-5" />
            <div>
              <p className="text-xs opacity-90">Wind</p>
              <p className="text-lg font-semibold">{weather.windSpeed} km/h</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Sun className="w-5 h-5" />
            <div>
              <p className="text-xs opacity-90">UV Index</p>
              <p className="text-lg font-semibold">{weather.uvIndex}</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};