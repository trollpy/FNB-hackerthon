'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';

interface OnboardingStepProps {
  title: string;
  description: string;
  illustration?: string;
  children: React.ReactNode;
}

export const OnboardingStep: React.FC<OnboardingStepProps> = ({
  title,
  description,
  illustration,
  children,
}) => {
  return (
    <Card padding="lg" className="max-w-2xl mx-auto">
      {illustration && (
        <div className="flex justify-center mb-6">
          <div className="text-6xl">{illustration}</div>
        </div>
      )}
      
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
        <p className="text-gray-600">{description}</p>
      </div>

      <div className="mt-6">
        {children}
      </div>
    </Card>
  );
};