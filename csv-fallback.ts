import type { AQIReading, CityConfig } from "@/types/aqi";
import { getAQILevel } from "@/lib/constants";
import fallbackCsv from "@/data/fallback.csv?raw";

export function fetchCSVFallback(city: CityConfig): AQIReading {
  const lines = fallbackCsv.trim().split("\n");
  const headers = lines[0].split(",");
  const row = lines.find((l: string) => l.toLowerCase().startsWith(city.name.toLowerCase()));

  if (!row) {
    return {
      city: city.id,
      aqi: 100,
      level: getAQILevel(100).level,
      dominantPollutant: "pm25",
      pollutants: [],
      weather: { temperature: 30, humidity: 55, windSpeed: 10, windDirection: 0, pressure: 1010 },
      timestamp: new Date().toISOString(),
      source: "csv-fallback",
    };
  }

  const values = row.split(",");
  const get = (key: string) => {
    const idx = headers.indexOf(key);
    return idx >= 0 ? parseFloat(values[idx]) : 0;
  };

  const aqi = get("aqi");
  return {
    city: city.id,
    aqi,
    level: getAQILevel(aqi).level,
    dominantPollutant: "pm25",
    pollutants: [
      { name: "pm25", fullName: "PM2.5", value: get("pm25"), unit: "µg/m³", aqiContribution: Math.round(get("pm25") * 1.5) },
      { name: "pm10", fullName: "PM10", value: get("pm10"), unit: "µg/m³", aqiContribution: Math.round(get("pm10") * 1.0) },
      { name: "no2", fullName: "NO₂", value: get("no2"), unit: "µg/m³", aqiContribution: Math.round(get("no2") * 2.0) },
      { name: "so2", fullName: "SO₂", value: get("so2"), unit: "µg/m³", aqiContribution: Math.round(get("so2") * 3.0) },
      { name: "o3", fullName: "O₃", value: get("o3"), unit: "µg/m³", aqiContribution: Math.round(get("o3") * 1.2) },
      { name: "co", fullName: "CO", value: get("co"), unit: "mg/m³", aqiContribution: Math.round(get("co") * 15) },
    ],
    weather: {
      temperature: get("temp"),
      humidity: get("humidity"),
      windSpeed: get("wind_speed"),
      windDirection: 0,
      pressure: 1010,
    },
    timestamp: new Date().toISOString(),
    source: "csv-fallback",
  };
}
