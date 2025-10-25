import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs';
import clientPromise from '@/lib/mongodb';
import { getWeatherData } from '@/lib/weather-api';
import { generateAlerts } from '@/lib/alerts';

export async function GET(request: NextRequest) {
  try {
    const { userId } = auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db('climatecrop');

    // Get user preferences
    const preferences = await db
      .collection('user_preferences')
      .findOne({ userId });

    if (!preferences) {
      return NextResponse.json([]);
    }

    // Get weather data
    const weatherData = await getWeatherData(preferences.province);

    // Generate alerts based on weather and user crops
    const alerts = generateAlerts(
      weatherData.current,
      weatherData.forecast,
      preferences.province,
      preferences.crops
    );

    // Filter alerts based on user preferences
    const filteredAlerts = alerts.filter(
      alert => preferences.alertPreferences[alert.type]
    );

    // Get dismissed alerts from database
    const dismissedAlerts = await db
      .collection('dismissed_alerts')
      .find({ userId })
      .toArray();

    const dismissedIds = new Set(dismissedAlerts.map(a => a.alertId));

    // Mark alerts as dismissed if they're in the database
    const alertsWithDismissStatus = filteredAlerts.map(alert => ({
      ...alert,
      dismissed: dismissedIds.has(alert.id),
    }));

    return NextResponse.json(alertsWithDismissStatus);
  } catch (error) {
    console.error('Error fetching alerts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch alerts' },
      { status: 500 }
    );
  }
}