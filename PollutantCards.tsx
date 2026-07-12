import { motion } from "framer-motion";
import type { Pollutant } from "@/types/aqi";
import { staggerItem } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface PollutantCardsProps {
  pollutants: Pollutant[];
}

function getPollutantColor(value: number, goodMax: number, badMin: number): string {
  if (value <= goodMax) return "text-emerald-400";
  if (value >= badMin) return "text-red-400";
  return "text-amber-400";
}

function getPollutantBarWidth(value: number, max: number): number {
  return Math.min(100, (value / max) * 100);
}

const POLLUTANT_MAX: Record<string, number> = {
  pm25: 200,
  pm10: 250,
  no2: 150,
  so2: 100,
  o3: 150,
  co: 15,
};

const POLLUTANT_GOOD: Record<string, number> = {
  pm25: 30,
  pm10: 50,
  no2: 40,
  so2: 20,
  o3: 60,
  co: 2,
};

export function PollutantCards({ pollutants }: PollutantCardsProps) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {pollutants.map((p, i) => {
        const color = getPollutantColor(p.value, POLLUTANT_GOOD[p.name] ?? 30, (POLLUTANT_MAX[p.name] ?? 100) * 0.6);
        const barWidth = getPollutantBarWidth(p.value, POLLUTANT_MAX[p.name] ?? 100);

        return (
          <motion.div
            key={p.name}
            variants={staggerItem}
            initial="hidden"
            animate="visible"
            transition={{ delay: i * 0.05 }}
            className="glass rounded-xl p-3"
          >
            <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              {p.fullName}
            </div>
            <div className={cn("mt-1 text-xl font-bold", color)}>
              {p.value}
            </div>
            <div className="text-[10px] text-muted-foreground">{p.unit}</div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${barWidth}%`,
                  backgroundColor: color.replace("text-", "").includes("emerald") ? "#22c55e"
                    : color.includes("red") ? "#ef4444"
                    : "#eab308",
                }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
