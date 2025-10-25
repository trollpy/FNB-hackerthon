'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { CropAdvice } from '@/types/crop';
import { CheckCircle } from 'lucide-react';

interface AdvicePanelProps {
  cropName: string;
  advice: CropAdvice;
}

export const AdvicePanel: React.FC<AdvicePanelProps> = ({ cropName, advice }) => {
  const sections = [
    { title: 'Before the Event', items: advice.before, color: 'blue' },
    { title: 'During the Event', items: advice.during, color: 'orange' },
    { title: 'After the Event', items: advice.after, color: 'green' },
  ];

  return (
    <Card>
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        {cropName} - {advice.weatherCondition.charAt(0).toUpperCase() + advice.weatherCondition.slice(1)} Advice
      </h2>

      <div className="space-y-6">
        {sections.map((section, idx) => (
          <div key={idx}>
            <h3 className={`text-lg font-semibold mb-3 text-${section.color}-600`}>
              {section.title}
            </h3>
            <ul className="space-y-2">
              {section.items.map((item, itemIdx) => (
                <li key={itemIdx} className="flex items-start text-gray-700">
                  <CheckCircle className="w-5 h-5 text-primary-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>
  );
};