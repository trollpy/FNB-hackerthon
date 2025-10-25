'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface PhoneNumberInputProps {
  phoneNumber: string;
  smsEnabled: boolean;
  onSave: (phoneNumber: string, smsEnabled: boolean) => void;
}

export const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({
  phoneNumber: initialPhone,
  smsEnabled: initialSmsEnabled,
  onSave,
}) => {
  const [phoneNumber, setPhoneNumber] = useState(initialPhone);
  const [smsEnabled, setSmsEnabled] = useState(initialSmsEnabled);
  const [testStatus, setTestStatus] = useState<string>('');

  const handleSave = () => {
    onSave(phoneNumber, smsEnabled);
    setTestStatus('Settings saved successfully!');
    setTimeout(() => setTestStatus(''), 3000);
  };

  const handleTestAlert = async () => {
    setTestStatus('Sending test SMS...');
    try {
      const response = await fetch('/api/test-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber }),
      });
      
      if (response.ok) {
        setTestStatus('Test SMS sent successfully!');
      } else {
        setTestStatus('Failed to send test SMS');
      }
    } catch (error) {
      setTestStatus('Error sending test SMS');
    }
    setTimeout(() => setTestStatus(''), 3000);
  };

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        SMS Notifications
      </h3>
      
      <div className="space-y-4">
        <Input
          label="Phone Number"
          type="tel"
          placeholder="+27 XX XXX XXXX"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />

        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium text-gray-900">
            Enable SMS Alerts
          </span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={smsEnabled}
              onChange={(e) => setSmsEnabled(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>

        <div className="flex gap-2">
          <Button onClick={handleSave} className="flex-1">
            Save Settings
          </Button>
          <Button
            variant="outline"
            onClick={handleTestAlert}
            disabled={!phoneNumber || !smsEnabled}
          >
            Test Alert
          </Button>
        </div>

        {testStatus && (
          <p className="text-sm text-center text-gray-600 bg-gray-100 p-2 rounded">
            {testStatus}
          </p>
        )}
      </div>
    </Card>
  );
};