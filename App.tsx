import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { CitySelector } from "@/components/dashboard/CitySelector";
import { AQIGauge } from "@/components/dashboard/AQIGauge";
import { PollutantCards } from "@/components/dashboard/PollutantCards";
import { WeatherStrip } from "@/components/dashboard/WeatherStrip";
import { HealthAdvice } from "@/components/dashboard/HealthAdvice";
import { CityComparison } from "@/components/dashboard/CityComparison";
import { AIBriefingPanel } from "@/components/ai/AIBriefingPanel";
import { ChartCard } from "@/components/charts/ChartCard";
import { AQITrendChart } from "@/components/charts/AQITrendChart";
import { CityRadarChart } from "@/components/charts/CityRadarChart";
import { HourlyForecast } from "@/components/charts/HourlyForecast";
import { PipelineIndicator } from "@/components/common/PipelineIndicator";
import { useAQIData, useSelectedCity } from "@/hooks/useAQIData";
import { useDashboardStore } from "@/lib/store";
import { staggerContainer } from "@/lib/animations";
import { AlertTriangle, Clock, Shield } from "lucide-react";

function OverviewView() {
  const city = useSelectedCity();
  const { cities } = useDashboardStore();

  if (!city?.current) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />
          <p className="mt-3 text-sm text-muted-foreground">Loading air quality data...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">{city.config.name}, {city.config.state}</h2>
          <PipelineIndicator source={city.pipelineStatus} className="mt-1" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="glass flex items-center justify-center rounded-xl py-4">
            <AQIGauge aqi={city.current.aqi} />
          </div>
        </div>
        <div className="lg:col-span-8 space-y-5">
          <PollutantCards pollutants={city.current.pollutants} />
          <WeatherStrip weather={city.current.weather} />
        </div>
      </div>

      <HealthAdvice aqi={city.current.aqi} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ChartCard title="AQI Trend" subtitle="Last 24 readings">
          <AQITrendChart data={city.history} />
        </ChartCard>
        <ChartCard title="5-City Comparison" subtitle="Pollutant levels">
          <CityRadarChart cities={cities} />
        </ChartCard>
      </div>

      <AIBriefingPanel />
    </motion.div>
  );
}

function TrendsView() {
  const city = useSelectedCity();
  const { cities } = useDashboardStore();

  if (!city?.current) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
      <h2 className="text-lg font-bold">Air Quality Trends</h2>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ChartCard title="AQI Over Time" subtitle={`${city.config.name} — recent history`}>
          <AQITrendChart data={city.history} />
        </ChartCard>
        <ChartCard title="City AQI Comparison" subtitle="Current levels across cities">
          <HourlyForecast data={cities} />
        </ChartCard>
      </div>
      <ChartCard title="Multi-City Pollutant Radar" subtitle="Normalized pollutant comparison">
        <CityRadarChart cities={cities} />
      </ChartCard>
      <ChartCard title="All Cities Overview" subtitle="Current AQI with sparklines">
        <CityComparison />
      </ChartCard>
    </motion.div>
  );
}

function BriefingView() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
      <h2 className="text-lg font-bold">AI-Powered Air Quality Briefing</h2>
      <p className="text-sm text-muted-foreground">
        Gemini 2.5 Flash analyzes current air quality data, weather conditions, and historical
        patterns to provide actionable health insights.
      </p>
      <AIBriefingPanel />
    </motion.div>
  );
}

function AlertsView() {
  const { cities } = useDashboardStore();
  const alerts = cities
    .filter((c) => (c.current?.aqi ?? 0) > 100)
    .sort((a, b) => (b.current?.aqi ?? 0) - (a.current?.aqi ?? 0));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
      <h2 className="text-lg font-bold">Health Alerts</h2>
      {alerts.length === 0 ? (
        <div className="glass flex flex-col items-center justify-center rounded-xl p-12 text-center">
          <Shield className="h-12 w-12 text-emerald-400" />
          <h3 className="mt-3 text-base font-semibold text-emerald-400">All Clear</h3>
          <p className="mt-1 text-sm text-muted-foreground">No cities currently exceed healthy AQI levels.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((city) => {
            const aqi = city.current?.aqi ?? 0;
            const level = getAQILevel(aqi);
            return (
              <div
                key={city.config.id}
                className="glass flex items-center gap-4 rounded-xl p-4"
                style={{ borderLeft: `3px solid ${level.color}` }}
              >
                <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: level.color }} />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold">{city.config.name}</h4>
                  <p className="text-xs text-muted-foreground">
                    AQI {aqi} — {level.label}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {city.lastUpdated ? new Date(city.lastUpdated).toLocaleTimeString() : "—"}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}

function getAQILevel(aqi: number) {
  if (aqi <= 50) return { color: "#22c55e", label: "Good" };
  if (aqi <= 100) return { color: "#eab308", label: "Moderate" };
  if (aqi <= 150) return { color: "#f97316", label: "USG" };
  if (aqi <= 200) return { color: "#ef4444", label: "Unhealthy" };
  if (aqi <= 300) return { color: "#a855f7", label: "Very Unhealthy" };
  return { color: "#7f1d1d", label: "Hazardous" };
}

export default function App() {
  const { activeView } = useDashboardStore();
  useAQIData();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background mesh-gradient">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-5">
          <div className="mb-5">
            <CitySelector />
          </div>
          {activeView === "overview" && <OverviewView />}
          {activeView === "trends" && <TrendsView />}
          {activeView === "briefing" && <BriefingView />}
          {activeView === "alerts" && <AlertsView />}
        </main>
      </div>
    </div>
  );
}
