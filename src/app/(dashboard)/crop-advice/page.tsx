'use client';

import { useEffect, useState } from 'react';
import { CropSelector } from '@/components/crop-advice/CropSelector';
import { AdvicePanel } from '@/components/crop-advice/AdvicePanel';
import { Crop, CropAdvice } from '@/types/crop';
import { Card } from '@/components/ui/Card';

const CROPS: Crop[] = [
  { id: 'maize', name: 'Maize', icon: '🌽', category: 'grain', description: 'Staple grain crop' },
  { id: 'wheat', name: 'Wheat', icon: '🌾', category: 'grain', description: 'Winter cereal crop' },
  { id: 'citrus', name: 'Citrus', icon: '🍊', category: 'fruit', description: 'Orange, lemon, grapefruit' },
  { id: 'grapes', name: 'Grapes', icon: '🍇', category: 'fruit', description: 'Wine and table grapes' },
  { id: 'vegetables', name: 'Vegetables', icon: '🥬', category: 'vegetable', description: 'Various vegetables' },
  { id: 'potatoes', name: 'Potatoes', icon: '🥔', category: 'vegetable', description: 'Root vegetable' },
  { id: 'cattle', name: 'Cattle', icon: '🐄', category: 'livestock', description: 'Beef and dairy' },
  { id: 'sheep', name: 'Sheep', icon: '🐑', category: 'livestock', description: 'Wool and meat' },
];

const CROP_ADVICE: Record<string, CropAdvice> = {
  'maize-frost': {
    cropId: 'maize',
    weatherCondition: 'frost',
    before: [
      'Monitor weather forecasts closely during flowering and grain filling stages',
      'Consider early planting to avoid late-season frost',
      'Ensure adequate irrigation to help plants withstand stress',
    ],
    during: [
      'Avoid disturbing plants during frost conditions',
      'Do not irrigate during freezing temperatures',
      'Wait for temperatures to rise before assessing damage',
    ],
    after: [
      'Assess damage levels - leaf burn vs. growing point damage',
      'Remove severely damaged plants if necessary',
      'Apply nitrogen fertilizer to help recovery if growing points survived',
      'Monitor for secondary infections in damaged tissue',
    ],
  },
  'citrus-frost': {
    cropId: 'citrus',
    weatherCondition: 'frost',
    before: [
      'Use wind machines or heaters in vulnerable areas',
      'Maintain adequate soil moisture',
      'Avoid heavy pruning before frost season',
      'Consider covering young trees with frost cloth',
    ],
    during: [
      'Activate frost protection systems when temperatures drop below 2°C',
      'Monitor orchard temperatures continuously',
      'Keep heaters running until after sunrise',
    ],
    after: [
      'Wait 2-3 days before assessing full damage',
      'Do not prune damaged wood immediately',
      'Apply fungicide to prevent secondary infections',
      'Monitor fruit quality if frost occurred during fruiting',
    ],
  },
  'cattle-heatwave': {
    cropId: 'cattle',
    weatherCondition: 'heatwave',
    before: [
      'Ensure adequate shade structures are available',
      'Check and increase water supply capacity',
      'Adjust feeding times to cooler parts of the day',
      'Trim long hair on cattle if necessary',
    ],
    during: [
      'Provide continuous access to clean, cool water',
      'Use sprinklers or misters in holding areas',
      'Monitor animals for signs of heat stress',
      'Reduce handling and movement of animals',
      'Feed during early morning or late evening',
    ],
    after: [
      'Continue monitoring for delayed heat stress effects',
      'Check for dehydration and treat as necessary',
      'Resume normal feeding schedule gradually',
      'Assess any pregnancy losses in breeding stock',
    ],
  },
};

export default function CropAdvicePage() {
  const [selectedCrops, setSelectedCrops] = useState<string[]>([]);
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const [weatherCondition, setWeatherCondition] = useState<string>('frost');

  useEffect(() => {
    // Load user's selected crops from preferences
    const loadPreferences = async () => {
      try {
        const response = await fetch('/api/user-preferences');
        const data = await response.json();
        setSelectedCrops(data.crops || []);
      } catch (error) {
        console.error('Error loading preferences:', error);
      }
    };
    loadPreferences();
  }, []);

  const handleToggleCrop = async (cropId: string) => {
    const newSelectedCrops = selectedCrops.includes(cropId)
      ? selectedCrops.filter(id => id !== cropId)
      : [...selectedCrops, cropId];

    setSelectedCrops(newSelectedCrops);

    // Update preferences
    try {
      await fetch('/api/user-preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ crops: newSelectedCrops }),
      });
    } catch (error) {
      console.error('Error updating preferences:', error);
    }
  };

  const getAdvice = (cropId: string, condition: string): CropAdvice | null => {
    const key = `${cropId}-${condition}`;
    return CROP_ADVICE[key] || null;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Crop Advice</h1>
        <p className="text-gray-600 mt-1">
          Select your crops to get weather-specific advice
        </p>
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Your Crops
        </h2>
        <CropSelector
          crops={CROPS}
          selectedCrops={selectedCrops}
          onToggleCrop={handleToggleCrop}
        />
      </Card>

      {selectedCrops.length > 0 && (
        <>
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Select Weather Condition
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {['frost', 'drought', 'flood', 'heatwave', 'storm'].map(condition => (
                <button
                  key={condition}
                  onClick={() => setWeatherCondition(condition)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    weatherCondition === condition
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="capitalize font-medium">{condition}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Select Crop for Advice
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {CROPS.filter(crop => selectedCrops.includes(crop.id)).map(crop => (
                <button
                  key={crop.id}
                  onClick={() => setSelectedCrop(crop.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedCrop === crop.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{crop.icon}</div>
                  <div className="text-sm font-medium">{crop.name}</div>
                </button>
              ))}
            </div>
          </Card>

          {selectedCrop && weatherCondition && (
            <>
              {getAdvice(selectedCrop, weatherCondition) ? (
                <AdvicePanel
                  cropName={CROPS.find(c => c.id === selectedCrop)?.name || ''}
                  advice={getAdvice(selectedCrop, weatherCondition)!}
                />
              ) : (
                <Card>
                  <div className="text-center py-8">
                    <p className="text-gray-600">
                      No specific advice available for this combination yet.
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      Check back soon for more crop-specific guidance.
                    </p>
                  </div>
                </Card>
              )}
            </>
          )}
        </>
      )}

      {selectedCrops.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌱</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Select Your Crops
            </h3>
            <p className="text-gray-600">
              Choose the crops you grow to receive tailored weather advice
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}