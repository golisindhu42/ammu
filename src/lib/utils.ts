import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAQI(aqi: number): string {
  return aqi.toString();
}

export function formatTemperature(temp: number): string {
  return `${Math.round(temp)}°C`;
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

export function formatWind(speed: number): string {
  return `${Math.round(speed)} km/h`;
}

export function timeAgo(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}
