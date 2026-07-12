import { Wind, RefreshCw, Clock } from "lucide-react";
import { useDashboardStore } from "@/lib/store";
import { timeAgo } from "@/lib/utils";

export function Header() {
  const { refreshAll, isRefreshing, selectedCityId, cities } = useDashboardStore();
  const city = cities.find((c) => c.config.id === selectedCityId);

  return (
    <header className="glass-strong sticky top-0 z-50 flex items-center justify-between px-6 py-3">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-violet-500">
          <Wind className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight">
            Air<span className="text-gradient">Safe</span> India
          </h1>
          <p className="text-[10px] text-muted-foreground">AI Air Quality Intelligence</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {city?.lastUpdated && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>Updated {timeAgo(city.lastUpdated)}</span>
          </div>
        )}
        <button
          onClick={refreshAll}
          disabled={isRefreshing}
          className="flex items-center gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-400 transition-all hover:bg-cyan-500/20 disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>
    </header>
  );
}
