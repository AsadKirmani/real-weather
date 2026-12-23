export interface WeatherCondition {
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  dt: number;
  temp: number;
  feels_like: number;
  humidity: number;
  uvi?: number;
  wind_speed: number;
  sunrise?: number;
  sunset?: number;
  weather: WeatherCondition[];
}

export interface HourlyForecast {
  dt: number;
  temp: number;
  humidity: number;
  weather: WeatherCondition[];
}

export interface DailyForecast {
  dt: number;
  humidity: number;
  temp: {
    min: number;
    max: number;
  };
  weather: WeatherCondition[];
}

export interface OneCallResponse<T> {
  lat: number;
  lon: number;
  timezone: string;
  timezone_offset: number;
  data: T[];
  prev?: string;
  next?: string;
}

export interface GeoLocation {
  name: string;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}
