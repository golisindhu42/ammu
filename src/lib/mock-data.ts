import type { AQIReading, Pollutant, CityConfig } from "@/types/aqi";
import { CITIES, getAQILevel } from "@/lib/constants";

function generatePollutants(baseAqi: number): Pollutant[] {
  const pm25 = Math.round(baseAqi * 0.75 + (Math.random() - 0.5) * 20);
  const pm10 = Math.round(baseAqi * 0.88 + (Math.random() - 0.5) * 25);
  const no2 = Math.round(baseAqi * 0.36 + (Math.random() - 0.5) * 10);
  const so2 = Math.round(baseAqi * 0.1 + (Math.random() - 0.5) * 5);
  const o3 = Math.round(baseAqi * 0.24 + (Math.random() - 0.5) * 8);
  const co = Math.round((baseAqi * 0.012 + (Math.random() - 0.5) * 0.5) * 100) / 100;

  return [
    { name: "pm25", fullName: "PM2.5", value: pm25, unit: "µg/m³", aqiContribution: Math.round(pm25 * 1.2) },
    { name: "pm10", fullName: "PM10", value: pm10, unit: "µg/m³", aqiContribution: Math.round(pm10 * 0.9) },
    { name: "no2", fullName: "NO₂", value: no2, unit: "µg/m³", aqiContribution: Math.round(no2 * 1.5) },
    { name: "so2", fullName: "SO₂", value: so2, unit: "µg/m³", aqiContribution: Math.round(so2 * 2.5) },
    { name: "o3", fullName: "O₃", value: o3, unit: "µg/m³", aqiContribution: Math.round(o3 * 1.1) },
    { name: "co", fullName: "CO", value: co, unit: "mg/m³", aqiContribution: Math.round(co * 15) },
  ];
}

function generateWeather(city: CityConfig) {
  const baseTemp = city.lat > 25 ? 34 : city.lat > 20 ? 31 : 28;
  return {
    temperature: Math.round(baseTemp + (Math.random() - 0.5) * 6),
    humidity: Math.round(55 + Math.random() * 30),
    windSpeed: Math.round(8 + Math.random() * 16),
    windDirection: Math.round(Math.random() * 360),
    pressure: Math.round(1010 + (Math.random() - 0.5) * 10),
    uvIndex: Math.round(4 + Math.random() * 7),
    condition: ["Haze", "Clear", "Cloudy", "Partly Cloudy"][Math.floor(Math.random() * 4)],
  };
}

const CITY_BASE_AQI: Record<string, number> = {
  delhi: 185,
  mumbai: 92,
  kolkata: 125,
  chennai: 70,
  bengaluru: 65,
};

export function generateMockReading(city: CityConfig, hoursAgo = 0): AQIReading {
  const baseAqi = CITY_BASE_AQI[city.id] ?? 100;
  const variation = Math.sin(Date.now() / 3600000 + hoursAgo) * 30;
  const aqi = Math.max(10, Math.min(500, Math.round(baseAqi + variation + (Math.random() - 0.5) * 20)));
  const pollutants = generatePollutants(aqi);

  return {
    city: city.id,
    aqi,
    level: getAQILevel(aqi).level,
    dominantPollutant: "pm25",
    pollutants,
    weather: generateWeather(city),
    timestamp: new Date(Date.now() - hoursAgo * 3600000).toISOString(),
    source: "mock",
  };
}

export function generateMockHistory(city: CityConfig, hours = 24): AQIReading[] {
  return Array.from({ length: hours }, (_, i) => generateMockReading(city, i));
}

export function generateMockForecast(city: CityConfig, hours = 24): AQIReading[] {
  return Array.from({ length: hours }, (_, i) => {
    const reading = generateMockReading(city, -i);
    reading.timestamp = new Date(Date.now() + i * 3600000).toISOString();
    return reading;
  });
}

export function generateAllMockData() {
  return CITIES.map((city) => ({
    config: city,
    current: generateMockReading(city),
    history: generateMockHistory(city),
    forecast: generateMockForecast(city),
    lastUpdated: new Date().toISOString(),
    pipelineStatus: "mock" as const,
    error: null,
  }));
}
