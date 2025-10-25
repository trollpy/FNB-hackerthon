'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Crop } from '@/types/crop';

interface CropSelectorProps {
  crops: Crop[];
  selectedCrops: string[];
  onToggleCrop: (cropId: string) => void;
}

export const CropSelector: React.FC<CropSelectorProps> = ({
  crops,
  selectedCrops,
  onToggleCrop,
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {crops.map((crop) => {
        const isSelected = selectedCrops.includes(crop.id);
        return (
          <Card
            key={crop.id}
            padding="md"
            className={`cursor-pointer transition-all hover:shadow-lg ${
              isSelected ? 'ring-2 ring-primary-500 bg-primary-50' : ''
            }`}
            onClick={() => onToggleCrop(crop.id)}
          >
            <div className="text-center">
              <div className="text-4xl mb-2">{crop.icon}</div>
              <p className="text-sm font-semibold text-gray-900">{crop.name}</p>
              <p className="text-xs text-gray-600 mt-1">{crop.category}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
};