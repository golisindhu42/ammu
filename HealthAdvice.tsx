import { ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";
import { cn } from "@/lib/utils";

interface HealthAdviceProps {
  aqi: number;
}

function getAdvice(aqi: number) {
  if (aqi <= 50)
    return {
      icon: ShieldCheck,
      title: "Air Quality is Good",
      advice: "Enjoy outdoor activities freely. No health precautions needed.",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    };
  if (aqi <= 100)
    return {
      icon: ShieldCheck,
      title: "Moderate Air Quality",
      advice: "Unusually sensitive individuals should consider limiting prolonged outdoor exertion.",
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/20",
    };
  if (aqi <= 200)
    return {
      icon: ShieldAlert,
      title: "Health Alert",
      advice: "Sensitive groups should reduce outdoor exposure. Everyone should limit prolonged outdoor exertion. Consider wearing N95 masks.",
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      border: "border-orange-500/20",
    };
  return {
    icon: ShieldX,
    title: "Health Emergency",
    advice: "Avoid all outdoor activities. Keep windows closed. Use HEPA air purifiers indoors. Wear N95 masks if going outside is unavoidable.",
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
  };
}

export function HealthAdvice({ aqi }: HealthAdviceProps) {
  const { icon: Icon, title, advice, color, bg, border } = getAdvice(aqi);

  return (
    <div className={cn("glass rounded-xl border p-4", bg, border)}>
      <div className="flex items-start gap-3">
        <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", color)} />
        <div>
          <h3 className={cn("text-sm font-semibold", color)}>{title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{advice}</p>
        </div>
      </div>
    </div>
  );
}
