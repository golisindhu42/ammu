import type { CityConfig, AQILevel } from "@/types/aqi";

export const CITIES: CityConfig[] = [
  {
    id: "delhi",
    name: "Delhi",
    state: "NCT",
    lat: 28.6139,
    lng: 77.209,
    waqiId: "delhi",
    openweatherLat: 28.6139,
    openweatherLon: 77.209,
    timezone: "Asia/Kolkata",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    lat: 19.076,
    lng: 72.8777,
    waqiId: "mumbai",
    openweatherLat: 19.076,
    openweatherLon: 72.8777,
    timezone: "Asia/Kolkata",
  },
  {
    id: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    lat: 22.5726,
    lng: 88.3639,
    waqiId: "kolkata",
    openweatherLat: 22.5726,
    openweatherLon: 88.3639,
    timezone: "Asia/Kolkata",
  },
  {
    id: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    lat: 13.0827,
    lng: 80.2707,
    waqiId: "chennai",
    openweatherLat: 13.0827,
    openweatherLon: 80.2707,
    timezone: "Asia/Kolkata",
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    lat: 12.9716,
    lng: 77.5946,
    waqiId: "bengaluru",
    openweatherLat: 12.9716,
    openweatherLon: 77.5946,
    timezone: "Asia/Kolkata",
  },
];

export const AQI_BREAKPOINTS: { max: number; level: AQILevel; label: string; color: string; bg: string }[] = [
  { max: 50, level: "good", label: "Good", color: "#22c55e", bg: "rgba(34, 197, 94, 0.12)" },
  { max: 100, level: "moderate", label: "Moderate", color: "#eab308", bg: "rgba(234, 179, 8, 0.12)" },
  { max: 150, level: "sensitive", label: "Unhealthy for Sensitive Groups", color: "#f97316", bg: "rgba(249, 115, 22, 0.12)" },
  { max: 200, level: "unhealthy", label: "Unhealthy", color: "#ef4444", bg: "rgba(239, 68, 68, 0.12)" },
  { max: 300, level: "very-unhealthy", label: "Very Unhealthy", color: "#a855f7", bg: "rgba(168, 85, 247, 0.12)" },
  { max: 500, level: "hazardous", label: "Hazardous", color: "#7f1d1d", bg: "rgba(127, 29, 29, 0.12)" },
];

export function getAQILevel(aqi: number) {
  return AQI_BREAKPOINTS.find((bp) => aqi <= bp.max) ?? AQI_BREAKPOINTS[5];
}

export const POLLUTANT_CONFIG: Record<string, { fullName: string; unit: string; icon: string; goodMax: number; badMin: number }> = {
  pm25: { fullName: "PM2.5", unit: "µg/m³", icon: "Wind", goodMax: 30, badMin: 90 },
  pm10: { fullName: "PM10", unit: "µg/m³", icon: "CloudFog", goodMax: 50, badMin: 150 },
  no2: { fullName: "NO₂", unit: "µg/m³", icon: "Flame", goodMax: 40, badMin: 120 },
  so2: { fullName: "SO₂", unit: "µg/m³", icon: "CloudRain", goodMax: 20, badMin: 80 },
  o3: { fullName: "O₃", unit: "µg/m³", icon: "Sun", goodMax: 60, badMin: 120 },
  co: { fullName: "CO", unit: "mg/m³", icon: "Thermometer", goodMax: 2, badMin: 10 },
};

export const REFRESH_INTERVAL_MS = 5 * 60 * 1000;
export const API_TIMEOUT_MS = 5000;
