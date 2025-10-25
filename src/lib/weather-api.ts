import axios from 'axios';
import { CurrentWeather, ForecastDay, WeatherData } from '@/types/weather';

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;
const WEATHER_API_URL = process.env.WEATHER_API_URL;

// South African province coordinates (approximate centers)
const PROVINCE_COORDS: Record<string, { lat: number; lon: number }> = {
  'Gauteng': { lat: -26.2708, lon: 28.1123 },
  'Western Cape': { lat: -33.9249, lon: 18.4241 },
  'Eastern Cape': { lat: -32.2968, lon: 26.4194 },
  'KwaZulu-Natal': { lat: -29.8587, lon: 31.0218 },
  'Limpopo': { lat: -23.4013, lon: 29.4179 },
  'Mpumalanga': { lat: -25.5653, lon: 30.5279 },
  'North West': { lat: -26.6708, lon: 25.5695 },
  'Northern Cape': { lat: -28.7282, lon: 24.7499 },
  'Free State': { lat: -28.4796, lon: 26.6704 },
};

export async function getWeatherData(province: string): Promise<WeatherData> {
  const coords = PROVINCE_COORDS[province] || PROVINCE_COORDS['Gauteng'];
  
  try {
    // Fetch current weather
    const currentResponse = await axios.get(`${WEATHER_API_URL}/weather`, {
      params: {
        lat: coords.lat,
        lon: coords.lon,
        appid: WEATHER_API_KEY,
        units: 'metric',
      },
    });

    // Fetch 7-day forecast
    const forecastResponse = await axios.get(`${WEATHER_API_URL}/forecast`, {
      params: {
        lat: coords.lat,
        lon: coords.lon,
        appid: WEATHER_API_KEY,
        units: 'metric',
        cnt: 56, // 7 days * 8 (3-hour intervals)
      },
    });

    const current: CurrentWeather = {
      temperature: currentResponse.data.main.temp,
      feelsLike: currentResponse.data.main.feels_like,
      humidity: currentResponse.data.main.humidity,
      windSpeed: currentResponse.data.wind.speed,
      uvIndex: currentResponse.data.uvi || 0,
      description: currentResponse.data.weather[0].description,
      icon: currentResponse.data.weather[0].icon,
      location: province,
      timestamp: new Date(),
    };

    // Process forecast data into daily summaries
    const forecast: ForecastDay[] = processForecastData(forecastResponse.data.list);

    return { current, forecast };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw new Error('Failed to fetch weather data');
  }
}

function processForecastData(data: any[]): ForecastDay[] {
  const dailyData: Record<string, any[]> = {};

  data.forEach(item => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!dailyData[date]) {
      dailyData[date] = [];
    }
    dailyData[date].push(item);
  });

  return Object.entries(dailyData).slice(0, 7).map(([date, items]) => {
    const temps = items.map(i => i.main.temp);
    const rainfall = items.reduce((sum, i) => sum + (i.rain?.['3h'] || 0), 0);
    
    return {
      date: new Date(date),
      tempMax: Math.max(...temps),
      tempMin: Math.min(...temps),
      humidity: Math.round(items.reduce((sum, i) => sum + i.main.humidity, 0) / items.length),
      rainfall,
      windSpeed: Math.round(items.reduce((sum, i) => sum + i.wind.speed, 0) / items.length),
      description: items[4]?.weather[0]?.description || items[0].weather[0].description,
      icon: items[4]?.weather[0]?.icon || items[0].weather[0].icon,
    };
  });
}