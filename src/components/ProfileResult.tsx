"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "./Button";

interface ProfileResultProps {
  profileData: {
    name: string;
    introduction: string;
    highlights: Array<{
      title: string;
      description: string;
    }>;
    conclusion: string;
  };
  onReset: () => void;
}

export const ProfileResult = ({ profileData, onReset }: ProfileResultProps) => {
  // Animation variants for staggered animations
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // Humorous emoji reactions for highlights
  const emojis = ["😂", "🤔", "🙄", "🧐", "😏", "🤦‍♂️", "💅", "🤡", "👀", "🤨"];

  // Sarcastic phrases to randomly insert
  const sarcasticPhrases = [
    "* Tradução corporativa para 'Eu fiz o básico'",
    "* Em linguagem normal isso significa...",
    "* O que realmente aconteceu foi...",
    "* Leia-se: absolutamente nada disso é verdade",
    "* Versão sem o filtro LinkedIn",
    "* Spoiler: não foi bem assim",
    "* Tradução LinkedIn-Realidade",
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="p-4 md:p-8 bg-gradient-to-b from-gray-50 to-white rounded-xl"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center mb-2">
            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {profileData.name}
            </h2>
            <motion.span
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.7, type: "spring" }}
              className="ml-2 text-3xl"
            >
              👑
            </motion.span>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 italic text-lg text-gray-700 max-w-2xl mx-auto"
          >
            <span className="text-yellow-500 mr-2">💭</span>"
            {profileData.introduction}"
          </motion.div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-6 mb-8"
        >
          {profileData.highlights.map((highlight, index) => (
            <motion.div
              key={index}
              variants={item}
              className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-shadow duration-300 relative"
            >
              <motion.div
                className="absolute -right-3 -top-3 text-2xl"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
              >
                {emojis[index % emojis.length]}
              </motion.div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                <span>{highlight.title}</span>
              </h3>
              <div className="flex items-center mb-2">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
                >
                  {sarcasticPhrases[index % sarcasticPhrases.length]}
                </motion.span>
              </div>
              <p className="text-gray-600">{highlight.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg shadow-inner mb-8 border border-blue-100"
        >
          <h3 className="text-xl font-semibold text-blue-800 mb-2 flex items-center">
            <span className="text-blue-500 mr-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            Diagnóstico Final{" "}
            <span className="text-sm text-gray-500 ml-2">(a dura verdade)</span>
          </h3>
          <div className="flex items-start">
            <span className="text-2xl mr-2 mt-1">🎯</span>
            <p className="text-blue-700 italic">{profileData.conclusion}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex flex-col items-center space-y-4"
        >
          <p className="text-gray-500 text-sm italic">
            Compartilhe este diagnóstico com o colega que mais precisa de
            humildade no LinkedIn (todos nós conhecemos pelo menos um)
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              onClick={onReset}
              variant="secondary"
              className="hover:bg-blue-100 transition-colors duration-300"
            >
              Humilhar outro perfil
            </Button>
            <Button
              as="a"
              href="https://buymeacoffee.com/jhorlima"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="flex items-center gap-2 hover:bg-blue-600 transition-colors duration-300"
            >
              <span>🍺</span>
              <span>Pague uma breja ao criador (ele precisa)</span>
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
