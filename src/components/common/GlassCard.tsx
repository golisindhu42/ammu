import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { staggerItem } from "@/lib/animations";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  animate?: boolean;
}

export function GlassCard({ children, className, glow = false, animate = true }: GlassCardProps) {
  const Wrapper = animate ? motion.div : "div";
  const props = animate
    ? {
        variants: staggerItem,
        initial: "hidden",
        animate: "visible",
      }
    : {};

  return (
    <Wrapper
      className={cn(
        "glass rounded-xl p-5",
        glow && "glow-cyan",
        className
      )}
      {...props}
    >
      {children}
    </Wrapper>
  );
}
