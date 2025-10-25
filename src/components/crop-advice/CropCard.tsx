'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Crop } from '@/types/crop';

interface CropCardProps {
  crop: Crop;
  selected: boolean;
  onClick: () => void;
}

export const CropCard: React.FC<CropCardProps> = ({ crop, selected, onClick }) => {
  return (
    <Card
      padding="md"
      className={`cursor-pointer transition-all hover:shadow-lg ${
        selected ? 'ring-2 ring-primary-500 bg-primary-50' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex flex-col items-center text-center">
        <span className="text-5xl mb-3">{crop.icon}</span>
        <h3 className="font-semibold text-gray-900 mb-1">{crop.name}</h3>
        <p className="text-xs text-gray-600 capitalize">{crop.category}</p>
        <p className="text-xs text-gray-500 mt-2 line-clamp-2">{crop.description}</p>
      </div>
    </Card>
  );
};