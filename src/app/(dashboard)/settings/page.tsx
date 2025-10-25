'use client';

import { useEffect, useState } from 'react';
import { NotificationToggles } from '@/components/settings/NotificationToggles';
import { PhoneNumberInput } from '@/components/settings/PhoneNumberInput';
import { Card } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { UserPreferences } from '@/types/user';

const PROVINCES = [
  'Gauteng',
  'Western Cape',
  'Eastern Cape',
  'KwaZulu-Natal',
  'Limpopo',
  'Mpumalanga',
  'North West',
  'Northern Cape',
  'Free State',
];

export default function SettingsPage() {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState('');

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    try {
      const response = await fetch('/api/user-preferences');
      const data = await response.json();
      setPreferences(data);
    } catch (error) {
      console.error('Error fetching preferences:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAlertToggle = async (alertType: string, enabled: boolean) => {
    if (!preferences) return;

    const updatedPreferences = {
      ...preferences,
      alertPreferences: {
        ...preferences.alertPreferences,
        [alertType]: enabled,
      },
    };

    setPreferences(updatedPreferences);

    try {
      await fetch('/api/user-preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alertPreferences: updatedPreferences.alertPreferences }),
      });
    } catch (error) {
      console.error('Error updating alert preferences:', error);
    }
  };

  const handlePhoneSave = async (phoneNumber: string, smsEnabled: boolean) => {
    if (!preferences) return;

    try {
      await fetch('/api/user-preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber, smsEnabled }),
      });

      setPreferences({ ...preferences, phoneNumber, smsEnabled });
      setSaveStatus('Phone settings saved!');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      console.error('Error updating phone settings:', error);
      setSaveStatus('Error saving settings');
    }
  };

  const handleProvinceChange = async (province: string) => {
    if (!preferences) return;

    try {
      await fetch('/api/user-preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ province }),
      });

      setPreferences({ ...preferences, province });
      setSaveStatus('Province updated!');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      console.error('Error updating province:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading settings...</p>
        </div>
      </div>
    );
  }

  if (!preferences) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Unable to load settings.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">
          Manage your account and notification preferences
        </p>
      </div>

      {saveStatus && (
        <div className="bg-primary-100 border border-primary-300 text-primary-800 px-4 py-3 rounded-lg">
          {saveStatus}
        </div>
      )}

      <Card>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Location Settings
        </h2>
        <Select
          label="Province"
          value={preferences.province}
          onChange={(e) => handleProvinceChange(e.target.value)}
          options={PROVINCES.map(province => ({
            value: province,
            label: province,
          }))}
        />
        <p className="text-sm text-gray-600 mt-2">
          Weather data and alerts will be tailored to your selected province.
        </p>
      </Card>

      <NotificationToggles
        preferences={preferences.alertPreferences}
        onToggle={handleAlertToggle}
      />

      <PhoneNumberInput
        phoneNumber={preferences.phoneNumber || ''}
        smsEnabled={preferences.smsEnabled}
        onSave={handlePhoneSave}
      />

      <Card>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Account Information
        </h2>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-600">Account Status</p>
            <p className="font-medium">Active</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Member Since</p>
            <p className="font-medium">
              {new Date(preferences.createdAt).toLocaleDateString('en-ZA', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}