import { useDashboardStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { getAQILevel } from "@/lib/constants";

export function CitySelector() {
  const { cities, selectedCityId, selectCity } = useDashboardStore();

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {cities.map((city) => {
        const isSelected = city.config.id === selectedCityId;
        const aqi = city.current?.aqi;
        const level = aqi ? getAQILevel(aqi) : null;

        return (
          <button
            key={city.config.id}
            onClick={() => selectCity(city.config.id)}
            className={cn(
              "relative flex shrink-0 flex-col items-center rounded-xl px-4 py-3 text-sm transition-all",
              isSelected
                ? "glass-strong text-foreground"
                : "text-muted-foreground hover:bg-white/5"
            )}
          >
            {isSelected && level && (
              <div
                className="absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                style={{ backgroundColor: level.color }}
              />
            )}
            <span className="font-semibold">{city.config.name}</span>
            <span className="text-xs text-muted-foreground">{city.config.state}</span>
            {aqi && (
              <span
                className="mt-1 text-lg font-bold"
                style={{ color: level?.color }}
              >
                {aqi}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
