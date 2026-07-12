import { Thermometer, Droplets, Wind, Sun } from "lucide-react";
import type { WeatherData } from "@/types/aqi";
import { formatTemperature, formatPercent, formatWind } from "@/lib/utils";

interface WeatherStripProps {
  weather: WeatherData;
}

export function WeatherStrip({ weather }: WeatherStripProps) {
  const items = [
    { icon: Thermometer, label: "Temp", value: formatTemperature(weather.temperature), color: "text-orange-400" },
    { icon: Droplets, label: "Humidity", value: formatPercent(weather.humidity), color: "text-sky-400" },
    { icon: Wind, label: "Wind", value: formatWind(weather.windSpeed), color: "text-teal-400" },
    { icon: Sun, label: "UV Index", value: String(weather.uvIndex ?? "—"), color: "text-yellow-400" },
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {items.map(({ icon: Icon, label, value, color }) => (
        <div key={label} className="glass flex items-center gap-3 rounded-xl px-4 py-3">
          <Icon className={`h-5 w-5 ${color}`} />
          <div>
            <div className="text-[10px] text-muted-foreground">{label}</div>
            <div className="text-sm font-semibold">{value}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
