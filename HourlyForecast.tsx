import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import type { CityData } from "@/types/aqi";
import { getAQILevel } from "@/lib/constants";

interface HourlyForecastProps {
  data: CityData[];
}

export function HourlyForecast({ data }: HourlyForecastProps) {
  const chartData = data.map((city) => ({
    name: city.config.name,
    aqi: city.current?.aqi ?? 0,
    level: getAQILevel(city.current?.aqi ?? 0),
  }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 11, fill: "#94a3b8" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            background: "rgba(15, 23, 42, 0.9)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8,
            fontSize: 12,
          }}
          formatter={(value) => {
            const numValue = Number(value);
            const level = getAQILevel(numValue);
            return [`${numValue} — ${level.label}`, "AQI"];
          }}
        />
        <Bar dataKey="aqi" radius={[6, 6, 0, 0]} maxBarSize={48}>
          {chartData.map((entry, index) => (
            <Cell key={index} fill={entry.level.color} fillOpacity={0.8} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
