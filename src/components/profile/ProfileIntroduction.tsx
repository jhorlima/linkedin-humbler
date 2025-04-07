import React from "react";
import { motion } from "framer-motion";

interface ProfileIntroductionProps {
  introduction: string;
}

export const ProfileIntroduction = ({ introduction }: ProfileIntroductionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="mb-8"
    >
      <div className="relative">
        <div className="absolute left-0 top-0 h-full w-1 bg-blue-500/30 rounded-full" />
        <p className="pl-4 italic text-white leading-relaxed">
          {introduction}
        </p>
      </div>
    </motion.div>
  );
};