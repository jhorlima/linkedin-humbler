import React from "react";

export const AnimatedBorder = () => {
  return (
    <>
      {/* Animated border */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-50 animate-pulse [animation-duration:3s]" />
      
      {/* Glowing corners */}
      <div className="absolute top-0 left-0 w-8 h-8 bg-blue-500 rounded-br-lg blur-md opacity-70" />
      <div className="absolute top-0 right-0 w-8 h-8 bg-purple-500 rounded-bl-lg blur-md opacity-70" />
      <div className="absolute bottom-0 left-0 w-8 h-8 bg-purple-500 rounded-tr-lg blur-md opacity-70" />
      <div className="absolute bottom-0 right-0 w-8 h-8 bg-blue-500 rounded-tl-lg blur-md opacity-70" />
    </>
  );
};