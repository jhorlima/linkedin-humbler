import React from "react";
import { motion } from "framer-motion";

interface ProfileConclusionProps {
  conclusion: string;
}

export const ProfileConclusion = ({ conclusion }: ProfileConclusionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.5 }}
      className="mb-8"
    >
      <div className="relative">
        <div className="absolute left-0 top-0 h-full w-1 bg-purple-500/30 rounded-full" />
        <p className="pl-4 italic text-white leading-relaxed">
          {conclusion}
        </p>
      </div>
    </motion.div>
  );
};