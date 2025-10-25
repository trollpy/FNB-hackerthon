'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { ForecastDay } from '@/types/weather';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatDate } from '@/lib/utils';

interface WeatherChartProps {
  forecast: ForecastDay[];
}

export const WeatherChart: React.FC<WeatherChartProps> = ({ forecast }) => {
  const chartData = forecast.map(day => ({
    date: formatDate(day.date),
    max: Math.round(day.tempMax),
    min: Math.round(day.tempMin),
    rainfall: day.rainfall,
  }));

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Temperature Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="max" 
            stroke="#ef4444" 
            name="Max Temp (°C)"
            strokeWidth={2}
          />
          <Line 
            type="monotone" 
            dataKey="min" 
            stroke="#3b82f6" 
            name="Min Temp (°C)"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>

      <h3 className="text-lg font-semibold text-gray-900 mb-4 mt-8">Rainfall</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Line 
            type="monotone" 
            dataKey="rainfall" 
            stroke="#22c55e" 
            name="Rainfall (mm)"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};