import React from 'react';
import { cn } from "@/lib/utils";

export default function GlassCard({ 
  children, 
  className, 
  variant = "light",
  hover = true,
  ...props 
}) {
  const variants = {
    light: "bg-white/60 backdrop-blur-xl border-white/40",
    dark: "bg-black/20 backdrop-blur-xl border-white/10",
    colored: "bg-gradient-to-br from-white/70 to-white/40 backdrop-blur-xl border-white/50",
    subtle: "bg-white/30 backdrop-blur-lg border-white/20"
  };

  return (
    <div
      className={cn(
        "rounded-3xl border shadow-lg",
        variants[variant],
        hover && "transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] hover:border-white/60",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}