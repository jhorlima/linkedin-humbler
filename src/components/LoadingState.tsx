"use client";

import React from "react";
import { motion } from "framer-motion";

export const LoadingState = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center p-12 min-h-[400px]"
    >
      <div className="relative w-20 h-20 mb-4">
        <div className="absolute top-0 left-0 w-full h-full rounded-full border-4 border-t-blue-500 border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
        <div className="absolute top-0 left-0 w-full h-full rounded-full border-4 border-t-transparent border-r-transparent border-b-purple-500 border-l-transparent animate-spin [animation-duration:1.5s]"></div>
      </div>
      <h3 className="text-xl font-medium text-gray-800 mb-2">
        Analisando seu perfil...
      </h3>
      <p className="text-gray-500 text-center max-w-md">
        Estamos processando seu PDF e criando uma versão mais humilde do seu
        perfil do LinkedIn. Isso pode levar alguns segundos.
      </p>
    </motion.div>
  );
};
