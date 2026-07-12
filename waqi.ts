import type { AQIReading, Pollutant } from "@/types/aqi";
import type { CityConfig } from "@/types/aqi";
import { getAQILevel } from "@/lib/constants";

interface WAQIResponse {
  status: string;
  data: {
    aqi: number;
    city: { name: string };
    dominantis: string;
    iaqi: Record<string, { v: number }>;
    time: { iso: string };
  };
}

export async function fetchWAQI(city: CityConfig, token: string): Promise<AQIReading> {
  const url = `https://api.waqi.info/feed/${city.waqiId}/?token=${token}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`WAQI ${res.status}`);
  const json: WAQIResponse = await res.json();
  if (json.status !== "ok") throw new Error("WAQI error");

  const d = json.data;
  const pollutants: Pollutant[] = ["pm25", "pm10", "no2", "so2", "o3", "co"].map((name) => ({
    name,
    fullName: name.toUpperCase().replace("PM", "PM").replace("NO", "NO₂").replace("SO", "SO₂"),
    value: d.iaqi[name]?.v ?? 0,
    unit: name === "co" ? "mg/m³" : "µg/m³",
    aqiContribution: Math.round(d.iaqi[name]?.v ?? 0),
  }));

  return {
    city: city.id,
    aqi: d.aqi,
    level: getAQILevel(d.aqi).level,
    dominantPollutant: d.dominantis,
    pollutants,
    weather: {
      temperature: d.iaqi.t?.v ?? 30,
      humidity: d.iaqi.h?.v ?? 50,
      windSpeed: d.iaqi.w?.v ?? 10,
      windDirection: 0,
      pressure: d.iaqi.p?.v ?? 1010,
    },
    timestamp: d.time.iso || new Date().toISOString(),
    source: "waqi",
  };
}
