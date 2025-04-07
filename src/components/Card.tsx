import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
}

export const Card = ({ children, className, animate = true }: CardProps) => {
  return animate ? (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative rounded-xl p-6 md:p-8 overflow-hidden",
        "before:absolute before:inset-0 before:rounded-xl before:border before:border-white/20 before:bg-gradient-to-r before:from-transparent before:to-white/10",
        "after:absolute after:inset-[1px] after:rounded-[10px] after:bg-black/90",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-100 rounded-xl animate-pulse [animation-duration:3s]" />
      <div className="absolute -inset-[1px] rounded-xl opacity-30 bg-gradient-to-r from-blue-500 to-purple-500 blur-sm group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  ) : (
    <div
      className={cn(
        "relative rounded-xl p-6 md:p-8 overflow-hidden",
        "before:absolute before:inset-0 before:rounded-xl before:border before:border-white/20 before:bg-gradient-to-r before:from-transparent before:to-white/10",
        "after:absolute after:inset-[1px] after:rounded-[10px] after:bg-black/90",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-100 rounded-xl animate-pulse [animation-duration:3s]" />
      <div className="absolute -inset-[1px] rounded-xl opacity-30 bg-gradient-to-r from-blue-500 to-purple-500 blur-sm group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10">{children}</div>
    </div>
  );
};