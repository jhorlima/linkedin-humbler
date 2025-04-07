import React from "react";
import { motion } from "framer-motion";

interface ProfileHeaderProps {
  name: string;
  profilePicture?: string;
}

export const ProfileHeader = ({ name, profilePicture }: ProfileHeaderProps) => {
  return (
    <motion.div 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-6 mb-8"
    >
      {profilePicture && (
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse [animation-duration:2s]" style={{ padding: '3px' }} />
          <img 
            src={profilePicture} 
            alt={name} 
            className="h-24 w-24 rounded-full object-cover border-2 border-white/20 relative z-10"
          />
        </div>
      )}
      <div>
        <h2 className="text-2xl font-bold text-white">
          {name}
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2" />
      </div>
    </motion.div>
  );
};