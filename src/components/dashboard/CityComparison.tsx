import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { useDashboardStore } from "@/lib/store";
import { getAQILevel } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { MiniSparkline } from "@/components/charts/MiniSparkline";

export function CityComparison() {
  const { cities } = useDashboardStore();

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-3">
      {cities.map((city) => {
        const aqi = city.current?.aqi ?? 0;
        const level = getAQILevel(aqi);
        const sparkData = city.history.slice(0, 12).map((h) => h.aqi).reverse();

        return (
          <motion.div
            key={city.config.id}
            variants={staggerItem}
            className={cn("glass rounded-xl p-5")}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="h-10 w-1 rounded-full"
                  style={{ backgroundColor: level.color }}
                />
                <div>
                  <h4 className="text-sm font-semibold">{city.config.name}</h4>
                  <p className="text-[10px] text-muted-foreground">{city.config.state}</p>
                </div>
              </div>
              <div className="w-24">
                <MiniSparkline data={sparkData} color={level.color} height={32} />
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold" style={{ color: level.color }}>
                  {aqi}
                </div>
                <div className="text-[10px] text-muted-foreground">AQI</div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
