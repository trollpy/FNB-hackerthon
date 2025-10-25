'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { WeatherHero } from '@/components/dashboard/WeatherHero';
import { ForecastCards } from '@/components/dashboard/ForecastCards';
import { WeatherChart } from '@/components/dashboard/WeatherChart';
import { QuickStats } from '@/components/dashboard/QuickStats';
import { AlertBanner } from '@/components/alerts/AlertBanner';
import { WeatherData } from '@/types/weather';
import { Alert } from '@/types/alert';
import { UserPreferences } from '@/types/user';

export default function DashboardPage() {
  const { user } = useUser();
  const router = useRouter();
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch user preferences
        const prefsResponse = await fetch('/api/user-preferences');
        const prefsData = await prefsResponse.json();
        
        if (!prefsData.onboardingCompleted) {
          router.push('/onboarding');
          return;
        }
        
        setPreferences(prefsData);

        // Fetch weather data
        const weatherResponse = await fetch(
          `/api/weather?province=${encodeURIComponent(prefsData.province)}`
        );
        const weatherData = await weatherResponse.json();
        setWeatherData(weatherData);

        // Fetch alerts
        const alertsResponse = await fetch('/api/alerts');
        const alertsData = await alertsResponse.json();
        setAlerts(alertsData.filter((alert: Alert) => !alert.dismissed).slice(0, 2));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user, router]);

  const handleDismissAlert = async (alertId: string) => {
    try {
      await fetch(`/api/alerts/${alertId}/dismiss`, {
        method: 'POST',
      });
      setAlerts(alerts.filter(alert => alert.id !== alertId));
    } catch (error) {
      console.error('Error dismissing alert:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!weatherData || !preferences) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Unable to load dashboard data.</p>
      </div>
    );
  }

  const weatherScore = Math.round(
    ((weatherData.current.temperature > 15 && weatherData.current.temperature < 30 ? 40 : 20) +
    (weatherData.current.humidity > 40 && weatherData.current.humidity < 70 ? 30 : 15) +
    (weatherData.forecast[0].rainfall < 10 ? 30 : 15))
  );

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.firstName || 'Farmer'}!
        </h1>
        <p className="text-gray-600 mt-1">
          Here's your farming overview for {preferences.province}
        </p>
      </div>

      {/* Alert Banners */}
      {alerts.length > 0 && (
        <div className="space-y-3">
          {alerts.map(alert => (
            <AlertBanner
              key={alert.id}
              alert={alert}
              onDismiss={handleDismissAlert}
            />
          ))}
        </div>
      )}

      {/* Quick Stats */}
      <QuickStats
        activeAlerts={alerts.length}
        cropsMonitored={preferences.crops.length}
        weatherScore={weatherScore}
      />

      {/* Weather Hero */}
      <WeatherHero weather={weatherData.current} />

      {/* Forecast Cards */}
      <ForecastCards forecast={weatherData.forecast} />

      {/* Weather Charts */}
      <WeatherChart forecast={weatherData.forecast} />
    </div>
  );
}