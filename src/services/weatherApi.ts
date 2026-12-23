import axios from "axios";
import type {
  CurrentWeather,
  DailyForecast,
  GeoLocation,
  HourlyForecast,
  WeatherCondition,
} from "../types/weather";

interface OpenWeatherCurrentResponse {
  name: string;
  dt: number;
  weather: WeatherCondition[];
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
  sys: {
    sunrise?: number;
    sunset?: number;
  };
}

interface OpenWeatherForecastItem {
  dt: number;
  dt_txt: string;
  main: {
    temp: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
  };
  weather: WeatherCondition[];
}

interface OpenWeatherForecastResponse {
  list: OpenWeatherForecastItem[];
}

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export const ICON_BASE_URL = "https://openweathermap.org/img/wn";

const weatherApi = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
  params: {
    appid: API_KEY,
    units: "metric",
  },
});

const geoApi = axios.create({
  baseURL: "https://api.openweathermap.org/geo/1.0",
  params: {
    appid: API_KEY,
  },
});

export async function getCurrentWeather(
  lat: number,
  lon: number,
): Promise<{ current: CurrentWeather; city: string }> {
  const response = await weatherApi.get<OpenWeatherCurrentResponse>(
    "/weather",
    { params: { lat, lon } },
  );
  const data = response.data;

  const current: CurrentWeather = {
    dt: data.dt,
    temp: data.main.temp,
    feels_like: data.main.feels_like,
    humidity: data.main.humidity,
    wind_speed: data.wind.speed,
    weather: data.weather,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
  };

  return {
    city: data.name,
    current,
  };
}

export async function getForecast(
  lat: number,
  lon: number,
): Promise<{ hourly: HourlyForecast[]; daily: DailyForecast[] }> {
  const response = await weatherApi.get<OpenWeatherForecastResponse>(
    "/forecast",
    { params: { lat, lon } },
  );
  const list = response.data.list;

  const hourly: HourlyForecast[] = list.slice(0, 8).map((item) => ({
    dt: item.dt,
    temp: item.main.temp,
    humidity: item.main.humidity,
    weather: item.weather,
  }));

  const grouped: Record<string, OpenWeatherForecastItem[]> = {};
  for (const item of list) {
    const dateKey = item.dt_txt.slice(0, 10);
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(item);
  }

  const daily: DailyForecast[] = Object.values(grouped).map((items) => {
    const min = Math.min(...items.map((item) => item.main.temp_min));
    const max = Math.max(...items.map((item) => item.main.temp_max));
    const middle = items[Math.floor(items.length / 2)];

    return {
      dt: middle.dt,
      humidity: middle.main.humidity,
      temp: { min, max },
      weather: middle.weather,
    };
  });

  return { hourly, daily };
}

export async function getCoordsByCity(
  city: string,
): Promise<GeoLocation | null> {
  const trimmed = city.trim();
  if (!trimmed) return null;

  const response = await geoApi.get<GeoLocation[]>("/direct", {
    params: { q: trimmed, limit: 1 },
  });
  return response.data[0] ?? null;
}
