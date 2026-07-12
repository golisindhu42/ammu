import {
  LayoutDashboard,
  TrendingUp,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import { useDashboardStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "overview" as const, label: "Overview", icon: LayoutDashboard },
  { id: "trends" as const, label: "Trends", icon: TrendingUp },
  { id: "briefing" as const, label: "AI Briefing", icon: Sparkles },
  { id: "alerts" as const, label: "Alerts", icon: AlertTriangle },
];

export function Sidebar() {
  const { activeView, setView } = useDashboardStore();

  return (
    <aside className="glass flex w-16 flex-col items-center gap-1 py-4 lg:w-56 lg:items-stretch lg:px-3">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
              isActive
                ? "bg-cyan-500/15 text-cyan-400 glow-cyan"
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
            )}
          >
            <Icon className="h-4.5 w-4.5 shrink-0" />
            <span className="hidden lg:inline">{item.label}</span>
          </button>
        );
      })}
    </aside>
  );
}
