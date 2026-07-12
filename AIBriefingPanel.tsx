import { useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Brain, Heart, TrendingUp, Clock } from "lucide-react";
import { useAIBriefing } from "@/hooks/useAQIData";
import { useDashboardStore } from "@/lib/store";

export function AIBriefingPanel() {
  const { selectedCityId } = useDashboardStore();
  const { briefing, isLoading, fetchBriefing } = useAIBriefing(selectedCityId);

  useEffect(() => {
    if (!briefing && !isLoading) {
      fetchBriefing();
    }
  }, [selectedCityId, briefing, isLoading, fetchBriefing]);

  if (isLoading && !briefing) {
    return (
      <div className="glass rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-4 w-4 text-violet-400" />
          <h3 className="text-sm font-semibold">AI Air Quality Briefing</h3>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="shimmer h-4 rounded-lg" style={{ width: `${80 - i * 15}%` }} />
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-violet-400">
          <div className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
          Gemini is analyzing air quality data...
        </div>
      </div>
    );
  }

  if (!briefing) {
    return (
      <div className="glass rounded-xl p-6 text-center">
        <Sparkles className="mx-auto h-8 w-8 text-muted-foreground" />
        <p className="mt-2 text-sm text-muted-foreground">No briefing available yet</p>
        <button
          onClick={fetchBriefing}
          className="mt-3 rounded-lg bg-violet-500/15 px-4 py-1.5 text-xs font-medium text-violet-400 hover:bg-violet-500/25 transition-all"
        >
          Generate Briefing
        </button>
      </div>
    );
  }

  const sections = [
    { icon: Brain, label: "Summary", text: briefing.summary, color: "text-violet-400" },
    { icon: Heart, label: "Health Advice", text: briefing.healthAdvice, color: "text-emerald-400" },
    { icon: TrendingUp, label: "Trend", text: briefing.trend, color: "text-sky-400" },
    { icon: Clock, label: "Prediction", text: briefing.prediction, color: "text-amber-400" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">AI Air Quality Briefing</h3>
            <p className="text-[10px] text-muted-foreground">Powered by Gemini 2.5 Flash</p>
          </div>
        </div>
        <button
          onClick={fetchBriefing}
          disabled={isLoading}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          {isLoading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div className="space-y-3">
        {sections.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3"
            >
              <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${s.color}`} />
              <div>
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </span>
                <p className="text-xs leading-relaxed text-foreground/80">{s.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
