import { cn } from "@/lib/utils";
import { getAQILevel } from "@/lib/constants";

interface AQIBadgeProps {
  aqi: number;
  size?: "sm" | "md" | "lg";
}

export function AQIBadge({ aqi, size = "md" }: AQIBadgeProps) {
  const level = getAQILevel(aqi);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-semibold",
        size === "sm" && "px-2 py-0.5 text-xs",
        size === "md" && "px-3 py-1 text-sm",
        size === "lg" && "px-4 py-1.5 text-base"
      )}
      style={{
        backgroundColor: level.bg,
        color: level.color,
        border: `1px solid ${level.color}30`,
      }}
    >
      {level.label}
    </span>
  );
}
