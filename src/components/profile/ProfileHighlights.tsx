import React from "react";
import { motion } from "framer-motion";

interface Highlight {
  title: string;
  description: string;
}

interface ProfileHighlightsProps {
  highlights: Highlight[];
}

export const ProfileHighlights = ({ highlights }: ProfileHighlightsProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="mb-8"
    >
      <h3 className="font-semibold text-xl mb-4 flex items-center text-white">
        <span>
          Vamos aos destaques:
        </span>
        <div className="h-px flex-grow bg-gradient-to-r from-blue-500/50 to-transparent ml-4" />
      </h3>
      
      <ul className="space-y-5">
        {highlights && highlights.map((highlight, index) => (
          <motion.li 
            key={index} 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 + index * 0.2, duration: 0.4 }}
            className="group"
          >
            <div className="flex gap-3 p-4 rounded-lg bg-white/10 hover:bg-white/15 transition-colors border border-white/10 group-hover:border-blue-500/50">
              <span className="text-blue-400 font-bold text-xl">•</span>
              <div>
                <span className="font-semibold text-blue-300">{highlight.title}:</span>{' '}
                <span className="text-white">{highlight.description}</span>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};