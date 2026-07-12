import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { format } from "date-fns";
import type { AQIReading } from "@/types/aqi";
import { getAQILevel } from "@/lib/constants";

interface AQITrendChartProps {
  data: AQIReading[];
}

export function AQITrendChart({ data }: AQITrendChartProps) {
  const chartData = data
    .slice(0, 24)
    .reverse()
    .map((r) => ({
      time: format(new Date(r.timestamp), "HH:mm"),
      aqi: r.aqi,
      level: getAQILevel(r.aqi),
    }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="aqiGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
        <XAxis
          dataKey="time"
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          axisLine={false}
          tickLine={false}
          domain={[0, "auto"]}
        />
        <Tooltip
          contentStyle={{
            background: "rgba(15, 23, 42, 0.9)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8,
            fontSize: 12,
          }}
          labelStyle={{ color: "#94a3b8" }}
          formatter={(value) => {
            const numValue = Number(value);
            const level = getAQILevel(numValue);
            return [`${numValue} — ${level.label}`, "AQI"];
          }}
        />
        <Area
          type="monotone"
          dataKey="aqi"
          stroke="#06b6d4"
          strokeWidth={2}
          fill="url(#aqiGradient)"
          dot={false}
          activeDot={{ r: 4, strokeWidth: 0, fill: "#06b6d4" }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
