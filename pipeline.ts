import type { AQIReading, CityConfig, DataSource } from "@/types/aqi";
import { fetchWAQI } from "./waqi";
import { fetchOpenWeather } from "./openweather";
import { fetchOpenMeteo } from "./openmeteo";
import { fetchCSVFallback } from "./csv-fallback";
import { API_TIMEOUT_MS } from "@/lib/constants";

export interface PipelineResult {
  reading: AQIReading;
  source: DataSource;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
  ]);
}

export async function fetchFromPipeline(city: CityConfig): Promise<PipelineResult> {
  const waqiToken = import.meta.env.VITE_WAQI_TOKEN;
  const owToken = import.meta.env.VITE_OPENWEATHER_KEY;

  // Layer 1: WAQI
  if (waqiToken) {
    try {
      const reading = await withTimeout(fetchWAQI(city, waqiToken), API_TIMEOUT_MS);
      return { reading, source: "waqi" };
    } catch { /* fall through */ }
  }

  // Layer 2: OpenWeather
  if (owToken) {
    try {
      const reading = await withTimeout(fetchOpenWeather(city, owToken), API_TIMEOUT_MS);
      return { reading, source: "openweather" };
    } catch { /* fall through */ }
  }

  // Layer 3: Open-Meteo (no key needed)
  try {
    const reading = await withTimeout(fetchOpenMeteo(city), API_TIMEOUT_MS);
    return { reading, source: "openmeteo" };
  } catch { /* fall through */ }

  // Layer 4: CSV Fallback
  const reading = fetchCSVFallback(city);
  return { reading, source: "csv-fallback" };
}
