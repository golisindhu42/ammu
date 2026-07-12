import type { AQIReading, Pollutant, CityConfig } from "@/types/aqi";
import { getAQILevel } from "@/lib/constants";

interface OWAirResponse {
  coord: { lon: number; lat: number };
  list: [{
    main: { aqi: number };
    components: {
      co: number;
      no: number;
      no2: number;
      o3: number;
      so2: number;
      pm2_5: number;
      pm10: number;
      nh3: number;
    };
    dt: number;
  }];
}

export async function fetchOpenWeather(city: CityConfig, token: string): Promise<AQIReading> {
  const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${city.openweatherLat}&lon=${city.openweatherLon}&appid=${token}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`OW ${res.status}`);
  const json: OWAirResponse = await res.json();
  const c = json.list[0];

  const owAqi = c.main.aqi;
  const scaledAqi = Math.round(owAqi * 75 + 25);

  const pollutants: Pollutant[] = [
    { name: "pm25", fullName: "PM2.5", value: Math.round(c.components.pm2_5), unit: "µg/m³", aqiContribution: Math.round(c.components.pm2_5 * 1.5) },
    { name: "pm10", fullName: "PM10", value: Math.round(c.components.pm10), unit: "µg/m³", aqiContribution: Math.round(c.components.pm10 * 1.0) },
    { name: "no2", fullName: "NO₂", value: Math.round(c.components.no2), unit: "µg/m³", aqiContribution: Math.round(c.components.no2 * 2.0) },
    { name: "so2", fullName: "SO₂", value: Math.round(c.components.so2), unit: "µg/m³", aqiContribution: Math.round(c.components.so2 * 3.0) },
    { name: "o3", fullName: "O₃", value: Math.round(c.components.o3), unit: "µg/m³", aqiContribution: Math.round(c.components.o3 * 1.2) },
    { name: "co", fullName: "CO", value: Math.round(c.components.co / 1000 * 100) / 100, unit: "mg/m³", aqiContribution: Math.round(c.components.co / 100) },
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
    timestamp: new Date(c.dt * 1000).toISOString(),
    source: "openweather",
  };
}
