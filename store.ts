import { create } from "zustand";
import type { CityData, CityConfig, AIBriefing } from "@/types/aqi";
import { CITIES } from "@/lib/constants";
import { fetchFromPipeline } from "@/services/pipeline";
import { generateAllMockData } from "@/lib/mock-data";

interface DashboardState {
  cities: CityData[];
  selectedCityId: string;
  activeView: "overview" | "trends" | "briefing" | "alerts";
  isRefreshing: boolean;
  briefings: Record<string, AIBriefing>;
  briefingLoading: Record<string, boolean>;
  initialize: () => void;
  selectCity: (id: string) => void;
  setView: (view: DashboardState["activeView"]) => void;
  refreshCity: (cityId: string) => Promise<void>;
  refreshAll: () => Promise<void>;
  setBriefing: (cityId: string, briefing: AIBriefing) => void;
  setBriefingLoading: (cityId: string, loading: boolean) => void;
}

function createEmptyCityData(config: CityConfig): CityData {
  return {
    config,
    current: null,
    history: [],
    forecast: [],
    lastUpdated: "",
    pipelineStatus: null,
    error: null,
  };
}

function updateCityData(cities: CityData[], cityId: string, update: Partial<CityData>): CityData[] {
  return cities.map((c) => (c.config.id === cityId ? { ...c, ...update } : c));
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  cities: CITIES.map(createEmptyCityData),
  selectedCityId: "delhi",
  activeView: "overview",
  isRefreshing: false,
  briefings: {},
  briefingLoading: {},

  initialize: () => {
    const mockData = generateAllMockData();
    set({ cities: mockData });

    // Attempt live data fetch in background
    setTimeout(async () => {
      for (const city of CITIES) {
        try {
          const result = await fetchFromPipeline(city);
          set((s) => ({
            cities: updateCityData(s.cities, city.id, {
              current: result.reading,
              pipelineStatus: result.source,
              lastUpdated: new Date().toISOString(),
              error: null,
            }),
          }));
        } catch (err) {
          set((s) => ({
            cities: updateCityData(s.cities, city.id, {
              error: err instanceof Error ? err.message : "Unknown error",
            }),
          }));
        }
      }
    }, 100);
  },

  selectCity: (id) => set({ selectedCityId: id }),
  setView: (view) => set({ activeView: view }),

  refreshCity: async (cityId) => {
    const city = CITIES.find((c) => c.id === cityId);
    if (!city) return;
    set({ isRefreshing: true });
    try {
      const result = await fetchFromPipeline(city);
      const current = get().cities.find((c) => c.config.id === cityId);
      set((s) => ({
        cities: updateCityData(s.cities, cityId, {
          current: result.reading,
          pipelineStatus: result.source,
          lastUpdated: new Date().toISOString(),
          error: null,
          history: current ? [result.reading, ...current.history.slice(0, 47)] : [result.reading],
        }),
      }));
    } catch (err) {
      set((s) => ({
        cities: updateCityData(s.cities, cityId, {
          error: err instanceof Error ? err.message : "Refresh failed",
        }),
      }));
    } finally {
      set({ isRefreshing: false });
    }
  },

  refreshAll: async () => {
    set({ isRefreshing: true });
    await Promise.allSettled(CITIES.map((c) => get().refreshCity(c.id)));
    set({ isRefreshing: false });
  },

  setBriefing: (cityId, briefing) =>
    set((s) => ({ briefings: { ...s.briefings, [cityId]: briefing } })),

  setBriefingLoading: (cityId, loading) =>
    set((s) => ({ briefingLoading: { ...s.briefingLoading, [cityId]: loading } })),
}));
