const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

export const CITIES = [
  { id: 'kathmandu', name: 'Kathmandu', country: 'Nepal', latitude: 27.7172, longitude: 85.3240 },
  { id: 'london', name: 'London', country: 'United Kingdom', latitude: 51.5072, longitude: -0.1276 },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', latitude: 35.6762, longitude: 139.6503 },
  { id: 'new-york', name: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.0060 },
  { id: 'sydney', name: 'Sydney', country: 'Australia', latitude: -33.8688, longitude: 151.2093 },
  { id: 'dubai', name: 'Dubai', country: 'United Arab Emirates', latitude: 25.2048, longitude: 55.2708 }
];

export async function getCurrentWeather(city, signal) {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m',
    timezone: 'auto'
  });
  const response = await fetch(`${BASE_URL}?${params}`, { signal });
  if (!response.ok) throw new Error(`Weather service returned ${response.status}`);
  const payload = await response.json();
  if (!payload.current) throw new Error('The weather service returned incomplete data.');
  return payload;
}

export function describeWeather(code) {
  if (code === 0) return 'Clear sky';
  if ([1, 2, 3].includes(code)) return ['Mainly clear', 'Partly cloudy', 'Overcast'][code - 1];
  if ([45, 48].includes(code)) return 'Fog';
  if ([51, 53, 55, 56, 57].includes(code)) return 'Drizzle';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snow';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Variable conditions';
}

export function weatherSymbol(code, isDay = 1) {
  if ([0, 1].includes(code)) return isDay ? '☀️' : '🌙';
  if ([2, 3, 45, 48].includes(code)) return '☁️';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return '🌧️';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return '❄️';
  if ([95, 96, 99].includes(code)) return '⛈️';
  return '🌤️';
}
