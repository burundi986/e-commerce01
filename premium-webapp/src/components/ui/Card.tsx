"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -8, scale: 1.02 } : {}}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`glass rounded-2xl p-6 ${
        hover ? "hover:border-purple-500/30" : ""
      } transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  intensity?: "light" | "medium" | "strong";
}

export function GlassCard({ children, className = "", intensity = "medium" }: GlassCardProps) {
  const intensities = {
    light: "bg-white/5 backdrop-blur-lg border border-white/10",
    medium: "bg-white/[0.03] backdrop-blur-xl border border-white/[0.08]",
    strong: "glass-strong",
  };

  return (
    <div className={`${intensities[intensity]} rounded-3xl ${className}`}>
      {children}
    </div>
  );
}