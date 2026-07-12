import type { AQIReading, Pollutant, CityConfig } from "@/types/aqi";
import { getAQILevel } from "@/lib/constants";

interface OpenMeteoResponse {
  current: {
    european_aqi: number;
    pm2_5: number;
    pm10: number;
    nitrogen_dioxide: number;
    sulphur_dioxide: number;
    ozone: number;
    carbon_monoxide: number;
    time: string;
  };
}

export async function fetchOpenMeteo(city: CityConfig): Promise<AQIReading> {
  const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lng}&current=european_aqi,pm2_5,pm10,nitrogen_dioxide,sulphur_dioxide,ozone,carbon_monoxide`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`OM ${res.status}`);
  const json: OpenMeteoResponse = await res.json();
  const c = json.current;

  const euAqi = c.european_aqi;
  const scaledAqi = Math.min(500, Math.round(euAqi * 1.8 + 10));

  const pollutants: Pollutant[] = [
    { name: "pm25", fullName: "PM2.5", value: Math.round(c.pm2_5), unit: "µg/m³", aqiContribution: Math.round(c.pm2_5 * 1.5) },
    { name: "pm10", fullName: "PM10", value: Math.round(c.pm10), unit: "µg/m³", aqiContribution: Math.round(c.pm10 * 1.0) },
    { name: "no2", fullName: "NO₂", value: Math.round(c.nitrogen_dioxide), unit: "µg/m³", aqiContribution: Math.round(c.nitrogen_dioxide * 2.0) },
    { name: "so2", fullName: "SO₂", value: Math.round(c.sulphur_dioxide), unit: "µg/m³", aqiContribution: Math.round(c.sulphur_dioxide * 3.0) },
    { name: "o3", fullName: "O₃", value: Math.round(c.ozone), unit: "µg/m³", aqiContribution: Math.round(c.ozone * 1.2) },
    { name: "co", fullName: "CO", value: Math.round(c.carbon_monoxide / 1000 * 100) / 100, unit: "mg/m³", aqiContribution: Math.round(c.carbon_monoxide / 100) },
  ];

  return {
    city: city.id,
    aqi: scaledAqi,
    level: getAQILevel(scaledAqi).level,
    dominantPollutant: "pm25",
    pollutants,
    weather: {
      temperature: 30,
      humidity: 55,
      windSpeed: 10,
      windDirection: 0,
      pressure: 1010,
    },
    timestamp: c.time || new Date().toISOString(),
    source: "openmeteo",
  };
}
