export type AQILevel = "good" | "moderate" | "sensitive" | "unhealthy" | "very-unhealthy" | "hazardous";

export interface Pollutant {
  name: string;
  fullName: string;
  value: number;
  unit: string;
  aqiContribution: number;
}

export interface AQIReading {
  city: string;
  aqi: number;
  level: AQILevel;
  dominantPollutant: string;
  pollutants: Pollutant[];
  weather: WeatherData;
  timestamp: string;
  source: DataSource;
  stationId?: string;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  uvIndex?: number;
  condition?: string;
}

export type DataSource = "waqi" | "openweather" | "openmeteo" | "csv-fallback" | "mock";

export interface CityConfig {
  id: string;
  name: string;
  state: string;
  lat: number;
  lng: number;
  waqiId: string;
  openweatherLat: number;
  openweatherLon: number;
  timezone: string;
}

export interface CityData {
  config: CityConfig;
  current: AQIReading | null;
  history: AQIReading[];
  forecast: AQIReading[];
  lastUpdated: string;
  pipelineStatus: DataSource | null;
  error: string | null;
}

export interface AIBriefing {
  city: string;
  summary: string;
  healthAdvice: string;
  trend: string;
  prediction: string;
  generatedAt: string;
}
