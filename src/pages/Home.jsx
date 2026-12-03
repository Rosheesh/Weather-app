import { useEffect, useState } from 'react';
import {
  Cloud,
  Droplets,
  Wind,
  Thermometer,
  MapPin,
  RefreshCw
} from 'lucide-react';
import WeatherCard from '../components/WeatherCard.jsx';
import {
  CITIES,
  describeWeather,
  getCurrentWeather,
  weatherSymbol
} from '../services/weatherApi.js';
import { usePreferences } from '../context/PreferencesContext.jsx';

export default function Home() {
  const [cityId, setCityId] = useState('kathmandu');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const { unit, setUnit } = usePreferences();
  const city = CITIES.find((item) => item.id === cityId) ?? CITIES[0];

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError('');

      try {
        const result = await getCurrentWeather(city, controller.signal);
        setWeather(result.current);
      } catch (err) {
        if (err.name !== 'AbortError') setError('Weather data could not be loaded. Check your internet connection and try again.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadWeather();
    return () => controller.abort();
  }, [city, retryCount]);

  const convertTemperature = (celsius) => unit === 'fahrenheit' ? (celsius * 9 / 5) + 32 : celsius;
  const temperature = weather ? Math.round(convertTemperature(weather.temperature_2m)) : '--';
  const feelsLike = weather ? Math.round(convertTemperature(weather.apparent_temperature)) : '--';
  const unitLabel = unit === 'celsius' ? '°C' : '°F';

  return (
    <section className="home-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR DAILY WEATHER BRIEFING</p>
          <h1>Weather at a glance<span>.</span></h1>
          <p className="subheading">Real-time conditions for the places that matter to you.</p>
        </div>

        <label className="unit-control">
          <span>Temperature</span>
          <select
            value={unit}
            onChange={(event) => setUnit(event.target.value)}
            aria-label="Temperature unit"
          >
            <option value="celsius">Celsius (°C)</option>
            <option value="fahrenheit">Fahrenheit (°F)</option>
          </select>
        </label>
      </div>

      <div className="weather-panel">
        <div className="panel-toolbar">
          <label className="city-picker">
            <MapPin size={17} />
            <span className="sr-only">Choose a city</span>
            <select
              value={cityId}
              onChange={(event) => setCityId(event.target.value)}
            >
              {CITIES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}, {item.country}
                </option>
              ))}
            </select>
          </label>

          <span className="live-indicator"><i /> LIVE WEATHER</span>
        </div>

        {loading && (
          <div className="status-message" role="status">
            <RefreshCw className="spin" size={20} />
            Fetching current conditions…
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            {error}
            <button onClick={() => setRetryCount((count) => count + 1)}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && weather && (
          <>
            <div className="hero-weather">
              <div>
                <p className="location-label">CURRENT WEATHER IN</p>
                <h2>{city.name}</h2>
                <p className="country-label">{city.country}</p>
                <div className="condition-label">
                  {describeWeather(weather.weather_code)}
                </div>
              </div>

              <div className="temperature-display">
                <span className="weather-emoji" aria-hidden="true">
                  {weatherSymbol(weather.weather_code, weather.is_day)}
                </span>

                <div>
                  <strong>{temperature}°</strong>
                  <span>{unitLabel}</span>
                  <p>Feels like {feelsLike}{unitLabel}</p>
                </div>
              </div>
            </div>

            <div className="metric-grid">
              <WeatherCard
                title="Humidity"
                value={weather.relative_humidity_2m}
                unit="%"
                icon={Droplets}
                detail="Relative humidity"
              />

              <WeatherCard
                title="Wind speed"
                value={Math.round(weather.wind_speed_10m)}
                unit=" km/h"
                icon={Wind}
                detail="At 10 metres"
              />

              <WeatherCard
                title="Precipitation"
                value={weather.precipitation}
                unit=" mm"
                icon={Cloud}
                detail="Current amount"
              />

              <WeatherCard
                title="Temperature"
                value={temperature}
                unit={unitLabel}
                icon={Thermometer}
                detail="Air temperature"
              />
            </div>

            <p className="updated-note">
              Measurements supplied by Open-Meteo · Local time zone: {weather.timezone_abbreviation ?? 'city local time'}
            </p>
          </>
        )}
      </div>

      <div className="info-strip">
        <span className="info-icon">✦</span>
        <p>
          <strong>Weather that moves with you.</strong> Choose a city above to refresh its current conditions automatically.
        </p>
      </div>
    </section>
  );
}