import { Alert } from '@/types/alert';
import { CurrentWeather, ForecastDay } from '@/types/weather';

export function generateAlerts(
  current: CurrentWeather,
  forecast: ForecastDay[],
  province: string,
  userCrops: string[]
): Alert[] {
  const alerts: Alert[] = [];

  // Frost alert
  const frostDays = forecast.filter(day => day.tempMin < 2);
  if (frostDays.length > 0) {
    alerts.push({
      id: `frost-${Date.now()}`,
      type: 'frost',
      severity: frostDays[0].tempMin < 0 ? 'danger' : 'warning',
      title: 'Frost Warning',
      description: `Temperatures expected to drop to ${Math.round(frostDays[0].tempMin)}°C. Protect your crops.`,
      actionItems: [
        'Cover sensitive crops with frost cloth',
        'Water plants before sunset to retain soil heat',
        'Move potted plants indoors',
        'Harvest mature vegetables before frost hits',
      ],
      affectedCrops: userCrops,
      validFrom: new Date(),
      validUntil: frostDays[frostDays.length - 1].date,
      province,
      dismissed: false,
    });
  }

  // Drought alert
  const totalRainfall = forecast.reduce((sum, day) => sum + day.rainfall, 0);
  if (totalRainfall < 5 && current.humidity < 40) {
    alerts.push({
      id: `drought-${Date.now()}`,
      type: 'drought',
      severity: 'warning',
      title: 'Low Rainfall Expected',
      description: `Only ${Math.round(totalRainfall)}mm of rain expected in the next 7 days.`,
      actionItems: [
        'Implement water conservation strategies',
        'Check irrigation systems',
        'Apply mulch to retain soil moisture',
        'Prioritize watering for high-value crops',
      ],
      affectedCrops: userCrops,
      validFrom: new Date(),
      validUntil: forecast[forecast.length - 1].date,
      province,
      dismissed: false,
    });
  }

  // Heatwave alert
  const hotDays = forecast.filter(day => day.tempMax > 35);
  if (hotDays.length >= 3) {
    alerts.push({
      id: `heatwave-${Date.now()}`,
      type: 'heatwave',
      severity: 'danger',
      title: 'Extreme Heat Warning',
      description: `${hotDays.length} days with temperatures above 35°C expected.`,
      actionItems: [
        'Increase irrigation frequency',
        'Provide shade for livestock',
        'Monitor crops for heat stress',
        'Avoid midday field work',
      ],
      affectedCrops: userCrops,
      validFrom: new Date(),
      validUntil: hotDays[hotDays.length - 1].date,
      province,
      dismissed: false,
    });
  }

  // Heavy rain/flood alert
  const heavyRainDays = forecast.filter(day => day.rainfall > 20);
  if (heavyRainDays.length > 0) {
    alerts.push({
      id: `flood-${Date.now()}`,
      type: 'flood',
      severity: 'warning',
      title: 'Heavy Rainfall Expected',
      description: `Expect heavy rainfall of ${Math.round(heavyRainDays[0].rainfall)}mm.`,
      actionItems: [
        'Check drainage systems',
        'Move equipment to higher ground',
        'Harvest ripe crops before rain',
        'Prepare for possible flooding in low-lying areas',
      ],
      affectedCrops: userCrops,
      validFrom: new Date(),
      validUntil: heavyRainDays[heavyRainDays.length - 1].date,
      province,
      dismissed: false,
    });
  }

  return alerts;
}