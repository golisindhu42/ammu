import { useEffect, useCallback } from "react";
import { useDashboardStore } from "@/lib/store";
import { generateBriefing } from "@/services/gemini";
import { REFRESH_INTERVAL_MS } from "@/lib/constants";

export function useAQIData() {
  const { initialize, refreshAll, cities, isRefreshing } = useDashboardStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    const interval = setInterval(() => {
      refreshAll();
    }, REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [refreshAll]);

  return { cities, isRefreshing, refreshAll };
}

export function useAIBriefing(cityId: string) {
  const { cities, briefings, briefingLoading, setBriefing, setBriefingLoading } = useDashboardStore();
  const cityData = cities.find((c) => c.config.id === cityId);

  const fetchBriefing = useCallback(async () => {
    if (!cityData?.current) return;
    setBriefingLoading(cityId, true);
    try {
      const briefing = await generateBriefing(
        cityData.config,
        cityData.current.aqi,
        cityData.current.pollutants,
        cityData.current.weather
      );
      setBriefing(cityId, briefing);
    } catch {
      // Briefing service failed silently
    } finally {
      setBriefingLoading(cityId, false);
    }
  }, [cityData, cityId, setBriefing, setBriefingLoading]);

  return {
    briefing: briefings[cityId] ?? null,
    isLoading: briefingLoading[cityId] ?? false,
    fetchBriefing,
  };
}

export function useSelectedCity() {
  const { cities, selectedCityId } = useDashboardStore();
  return cities.find((c) => c.config.id === selectedCityId) ?? cities[0];
}
