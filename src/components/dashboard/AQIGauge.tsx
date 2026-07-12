import { useEffect, useRef } from "react";
import { getAQILevel } from "@/lib/constants";
import { AnimatedCounter } from "@/components/common/AnimatedCounter";

interface AQIGaugeProps {
  aqi: number;
  size?: number;
}

export function AQIGauge({ aqi, size = 200 }: AQIGaugeProps) {
  const level = getAQILevel(aqi);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = size;
    const h = size;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.scale(dpr, dpr);

    const cx = w / 2;
    const cy = h / 2 + 10;
    const radius = w * 0.38;
    const startAngle = Math.PI * 0.75;
    const endAngle = Math.PI * 2.25;
    const maxAqi = 500;

    ctx.clearRect(0, 0, w, h);

    // Background arc
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.stroke();

    // Gradient segments
    const gradient = ctx.createConicGradient(startAngle, cx, cy);
    gradient.addColorStop(0, "#22c55e");
    gradient.addColorStop(0.1, "#22c55e");
    gradient.addColorStop(0.2, "#eab308");
    gradient.addColorStop(0.3, "#f97316");
    gradient.addColorStop(0.4, "#ef4444");
    gradient.addColorStop(0.6, "#a855f7");
    gradient.addColorStop(1, "#7f1d1d");

    const valueAngle = startAngle + (Math.min(aqi, maxAqi) / maxAqi) * (endAngle - startAngle);

    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, valueAngle);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.stroke();

    // Needle dot
    const needleX = cx + radius * Math.cos(valueAngle);
    const needleY = cy + radius * Math.sin(valueAngle);
    ctx.beginPath();
    ctx.arc(needleX, needleY, 6, 0, Math.PI * 2);
    ctx.fillStyle = level.color;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(needleX, needleY, 10, 0, Math.PI * 2);
    ctx.fillStyle = `${level.color}30`;
    ctx.fill();
  }, [aqi, size, level.color]);

  return (
    <div className="relative flex flex-col items-center">
      <canvas ref={canvasRef} className="block" />
      <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ paddingTop: 40 }}>
        <AnimatedCounter value={aqi} className="text-5xl font-bold tracking-tight" />
        <div
          className="mt-1 rounded-full px-3 py-0.5 text-xs font-semibold"
          style={{ backgroundColor: level.bg, color: level.color }}
        >
          {level.label}
        </div>
      </div>
    </div>
  );
}
