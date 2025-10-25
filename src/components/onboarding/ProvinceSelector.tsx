'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';

interface ProvinceSelectorProps {
  selectedProvince: string;
  onSelect: (province: string) => void;
}

const PROVINCES = [
  { name: 'Gauteng', emoji: '🏙️' },
  { name: 'Western Cape', emoji: '🏔️' },
  { name: 'Eastern Cape', emoji: '🌊' },
  { name: 'KwaZulu-Natal', emoji: '🌴' },
  { name: 'Limpopo', emoji: '🌳' },
  { name: 'Mpumalanga', emoji: '⛰️' },
  { name: 'North West', emoji: '🌾' },
  { name: 'Northern Cape', emoji: '🏜️' },
  { name: 'Free State', emoji: '🌻' },
];

export const ProvinceSelector: React.FC<ProvinceSelectorProps> = ({
  selectedProvince,
  onSelect,
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {PROVINCES.map((province) => (
        <Card
          key={province.name}
          padding="md"
          className={`cursor-pointer transition-all hover:shadow-lg ${
            selectedProvince === province.name
              ? 'ring-2 ring-primary-500 bg-primary-50'
              : ''
          }`}
          onClick={() => onSelect(province.name)}
        >
          <div className="text-center">
            <div className="text-3xl mb-2">{province.emoji}</div>
            <p className="text-sm font-medium text-gray-900">{province.name}</p>
          </div>
        </Card>
      ))}
    </div>
  );
};