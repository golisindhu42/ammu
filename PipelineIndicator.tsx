import { cn } from "@/lib/utils";
import type { DataSource } from "@/types/aqi";
import { Radio } from "lucide-react";

interface PipelineIndicatorProps {
  source: DataSource | null;
  className?: string;
}

const SOURCE_LABELS: Record<DataSource, string> = {
  waqi: "WAQI Live",
  openweather: "OpenWeather",
  openmeteo: "Open-Meteo",
  "csv-fallback": "Offline Data",
  mock: "Simulated",
};

const SOURCE_COLORS: Record<DataSource, string> = {
  waqi: "text-emerald-400",
  openweather: "text-sky-400",
  openmeteo: "text-violet-400",
  "csv-fallback": "text-amber-400",
  mock: "text-slate-400",
};

export function PipelineIndicator({ source, className }: PipelineIndicatorProps) {
  if (!source) return null;
  return (
    <div className={cn("flex items-center gap-1.5 text-xs", className)}>
      <Radio className="h-3 w-3 animate-pulse" />
      <span className={SOURCE_COLORS[source]}>{SOURCE_LABELS[source]}</span>
    </div>
  );
}
