'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { OnboardingStep } from '@/components/onboarding/OnboardingStep';
import { ProgressIndicator } from '@/components/onboarding/ProgressIndicator';
import { ProvinceSelector } from '@/components/onboarding/ProvinceSelector';
import { CropSelector } from '@/components/crop-advice/CropSelector';
import { Button } from '@/components/ui/Button';
import { Crop } from '@/types/crop';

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

export default function OnboardingPage() {
  const { user } = useUser();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [province, setProvince] = useState('');
  const [selectedCrops, setSelectedCrops] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const totalSteps = 4;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/user-preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          province,
          crops: selectedCrops,
          alertPreferences: {
            frost: true,
            drought: true,
            flood: true,
            heatwave: true,
            storm: true,
            pest: true,
          },
          smsEnabled: false,
          emailEnabled: true,
          onboardingCompleted: true,
        }),
      });

      if (response.ok) {
        router.push('/dashboard');
      } else {
        console.error('Failed to save preferences');
      }
    } catch (error) {
      console.error('Error completing onboarding:', error);
    } finally {
      setLoading(false);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 2:
        return province !== '';
      case 3:
        return selectedCrops.length > 0;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <span className="text-4xl">🌾</span>
            <span className="text-2xl font-bold text-primary-600">
              ClimateCrop SA
            </span>
          </div>
        </div>

        <ProgressIndicator currentStep={currentStep} totalSteps={totalSteps} />

        {currentStep === 1 && (
          <OnboardingStep
            title="Welcome to ClimateCrop SA!"
            description="Let's set up your account to provide you with the most relevant weather insights and crop advice."
            illustration="👋"
          >
            <div className="space-y-4 text-left">
              <div className="bg-white p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">
                  🌤️ Real-Time Weather
                </h3>
                <p className="text-sm text-gray-600">
                  Get accurate weather forecasts tailored to your province
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">
                  ⚠️ Risk Alerts
                </h3>
                <p className="text-sm text-gray-600">
                  Receive timely warnings about frost, drought, and other weather risks
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">
                  🌱 Crop Advice
                </h3>
                <p className="text-sm text-gray-600">
                  Get expert recommendations for protecting your specific crops
                </p>
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <Button onClick={handleNext} size="lg">
                Get Started
              </Button>
            </div>
          </OnboardingStep>
        )}

        {currentStep === 2 && (
          <OnboardingStep
            title="Select Your Province"
            description="This helps us provide accurate local weather data and alerts."
            illustration="📍"
          >
            <ProvinceSelector
              selectedProvince={province}
              onSelect={setProvince}
            />
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button onClick={handleNext} disabled={!canProceed()}>
                Continue
              </Button>
            </div>
          </OnboardingStep>
        )}

        {currentStep === 3 && (
          <OnboardingStep
            title="What Do You Grow?"
            description="Select all the crops you grow to receive tailored advice."
            illustration="🌾"
          >
            <CropSelector
              crops={CROPS}
              selectedCrops={selectedCrops}
              onToggleCrop={(cropId) => {
                setSelectedCrops(
                  selectedCrops.includes(cropId)
                    ? selectedCrops.filter(id => id !== cropId)
                    : [...selectedCrops, cropId]
                );
              }}
            />
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button onClick={handleNext} disabled={!canProceed()}>
                Continue
              </Button>
            </div>
          </OnboardingStep>
        )}

        {currentStep === 4 && (
          <OnboardingStep
            title="You're All Set!"
            description="Start protecting your crops with intelligent weather insights."
            illustration="🎉"
          >
            <div className="space-y-4 text-left">
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-gray-600">Province</p>
                <p className="font-semibold text-gray-900 text-lg">{province}</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Your Crops</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCrops.map(cropId => {
                    const crop = CROPS.find(c => c.id === cropId);
                    return (
                      <span
                        key={cropId}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
                      >
                        {crop?.icon} {crop?.name}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div className="bg-primary-50 border border-primary-200 p-4 rounded-lg">
                <p className="text-sm text-primary-800">
                  💡 <strong>Tip:</strong> You can update these settings anytime from your profile page.
                </p>
              </div>
            </div>
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button
                onClick={handleComplete}
                disabled={loading}
                size="lg"
              >
                {loading ? 'Setting up...' : 'Go to Dashboard'}
              </Button>
            </div>
          </OnboardingStep>
        )}
      </div>
    </div>
  );
}