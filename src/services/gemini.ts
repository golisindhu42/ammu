import { GoogleGenAI } from "@google/genai";
import type { AIBriefing, CityConfig } from "@/types/aqi";
import { getAQILevel } from "@/lib/constants";

let genai: GoogleGenAI | null = null;

function getClient(): GoogleGenAI {
  if (!genai) {
    const key = import.meta.env.VITE_GEMINI_API_KEY;
    if (!key) throw new Error("GEMINI_API_KEY not set");
    genai = new GoogleGenAI({ apiKey: key });
  }
  return genai;
}

export async function generateBriefing(
  city: CityConfig,
  aqi: number,
  pollutants: { name: string; fullName?: string; value: number; unit: string }[],
  weather: { temperature: number; humidity: number; windSpeed: number }
): Promise<AIBriefing> {
  const level = getAQILevel(aqi);
  const pollutantStr = pollutants.map((p) => `${p.fullName}: ${p.value} ${p.unit}`).join(", ");

  const prompt = `You are an air quality expert for India. Generate a concise briefing for ${city.name}, ${city.state}.
Current AQI: ${aqi} (${level.label})
Pollutants: ${pollutantStr}
Weather: ${weather.temperature}°C, ${weather.humidity}% humidity, ${weather.windSpeed} km/h wind

Respond in JSON with these exact fields:
- summary: 2-3 sentences about current air quality
- healthAdvice: Specific health recommendations for this AQI level
- trend: One sentence about expected trend in next few hours
- prediction: One sentence about tomorrow's expected air quality

Keep responses under 80 words total. Be direct and actionable.`;

  try {
    const client = getClient();
    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 },
        maxOutputTokens: 200,
        responseMimeType: "application/json",
      },
    });

    const text = response.text ?? "{}";
    const parsed = JSON.parse(text);

    return {
      city: city.id,
      summary: parsed.summary ?? `Air quality in ${city.name} is currently at AQI ${aqi}, classified as ${level.label}.`,
      healthAdvice: parsed.healthAdvice ?? getHealthAdvice(aqi),
      trend: parsed.trend ?? "Monitoring continues.",
      prediction: parsed.prediction ?? "Forecast unavailable.",
      generatedAt: new Date().toISOString(),
    };
  } catch {
    return {
      city: city.id,
      summary: `Air quality in ${city.name} is currently at AQI ${aqi}, classified as ${level.label}.`,
      healthAdvice: getHealthAdvice(aqi),
      trend: "Data is being collected for trend analysis.",
      prediction: "AI prediction temporarily unavailable.",
      generatedAt: new Date().toISOString(),
    };
  }
}

function getHealthAdvice(aqi: number): string {
  if (aqi <= 50) return "Air quality is satisfactory. No health risk. Enjoy outdoor activities freely.";
  if (aqi <= 100) return "Acceptable air quality. Unusually sensitive people should consider reducing prolonged outdoor exertion.";
  if (aqi <= 150) return "Sensitive groups (children, elderly, those with respiratory conditions) should limit prolonged outdoor exertion.";
  if (aqi <= 200) return "Everyone may begin to experience health effects. Limit prolonged outdoor exertion. Wear N95 masks outdoors.";
  if (aqi <= 300) return "Health alert: everyone may experience serious health effects. Avoid all outdoor activities. Use air purifiers indoors.";
  return "Emergency conditions. Avoid all outdoor exposure. Keep windows closed. Use HEPA air purifiers.";
}
