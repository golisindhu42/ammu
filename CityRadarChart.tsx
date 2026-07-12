import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Legend,
  Tooltip,
} from "recharts";
import type { CityData } from "@/types/aqi";

interface CityRadarChartProps {
  cities: CityData[];
}

export function CityRadarChart({ cities }: CityRadarChartProps) {
  const pollutants = ["pm25", "pm10", "no2", "so2", "o3", "co"];
  const pollNames: Record<string, string> = {
    pm25: "PM2.5",
    pm10: "PM10",
    no2: "NO₂",
    so2: "SO₂",
    o3: "O₃",
    co: "CO",
  };

  const chartData = pollutants.map((p) => {
    const entry: Record<string, string | number> = { pollutant: pollNames[p] };
    cities.forEach((city) => {
      const pollutant = city.current?.pollutants.find((pl) => pl.name === p);
      entry[city.config.name] = pollutant?.value ?? 0;
    });
    return entry;
  });

  const colors = ["#06b6d4", "#a855f7", "#22c55e", "#f97316", "#ef4444"];

  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={chartData}>
        <PolarGrid stroke="rgba(255,255,255,0.06)" />
        <PolarAngleAxis
          dataKey="pollutant"
          tick={{ fontSize: 10, fill: "#94a3b8" }}
        />
        {cities.map((city, i) => (
          <Radar
            key={city.config.id}
            name={city.config.name}
            dataKey={city.config.name}
            stroke={colors[i % colors.length]}
            fill={colors[i % colors.length]}
            fillOpacity={0.1}
            strokeWidth={1.5}
          />
        ))}
        <Legend
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
        />
        <Tooltip
          contentStyle={{
            background: "rgba(15, 23, 42, 0.9)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8,
            fontSize: 12,
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
