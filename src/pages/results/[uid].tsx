import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { ShareIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";

interface ProfileData {
  name: string;
  introduction: string;
  highlights: {
    title: string;
    description: string;
  }[];
  conclusion: string;
}

export default function ResultsPage() {
  const router = useRouter();
  const { uid } = router.query;
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  useEffect(() => {
    if (!uid) return;

    const fetchAnalysis = async () => {
      try {
        const response = await fetch(`/api/get-analysis?uid=${uid}`);

        if (!response.ok) {
          // Don't expose detailed error messages from the backend
          setError(
            "Não foi possível carregar a análise. Por favor, tente novamente mais tarde."
          );
          return;
        }

        const data = await response.json();
        setProfileData(data);
      } catch (err) {
        // Generic error message instead of exposing the actual error
        setError(
          "Ocorreu um erro ao carregar a análise. Por favor, tente novamente mais tarde."
        );
        console.error("Error fetching analysis:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [uid]);

  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `LinkedIn Humbler - ${
            profileData?.name || "Profile Analysis"
          }`,
          text: "Confira essa análise hilária de perfil do LinkedIn!",
          url: url,
        });
      } catch (err) {
        console.error("Error sharing:", err);
        // Fallback to clipboard
        copyToClipboard(url);
      }
    } else {
      // Fallback for browsers that don't support the Web Share API
      copyToClipboard(url);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        alert("Link copiado para a área de transferência!");
      })
      .catch((err) => {
        console.error("Failed to copy:", err);
        alert("Não foi possível copiar o link. Por favor, copie manualmente.");
      });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-black">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-400 mx-auto"></div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-lg text-gray-300"
          >
            Carregando análise...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 max-w-md w-full bg-white/10 backdrop-blur-lg rounded-xl p-8 shadow-xl border border-white/20"
        >
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-red-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>

            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-600 mb-2">
              Oops! Algo deu errado
            </h1>

            <p className="text-white/70 mb-8">
              Não foi possível carregar a análise. Por favor, tente novamente
              mais tarde.
            </p>

            <Link
              href="/"
              className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              Voltar para a página inicial
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!profileData) {
    return null;
  }

  return (
    <>
      <Head>
        <title>
          {profileData
            ? `${profileData.name} - LinkedIn Humbler`
            : "Análise de Perfil - LinkedIn Humbler"}
        </title>
        <meta
          name="description"
          content={
            profileData
              ? `Análise sarcástica do perfil de ${
                  profileData.name
                } no LinkedIn. ${profileData.introduction.substring(0, 100)}...`
              : "Análise sarcástica de perfil do LinkedIn"
          }
        />
        <meta
          property="og:title"
          content={
            profileData
              ? `${profileData.name} - LinkedIn Humbler`
              : "Análise de Perfil - LinkedIn Humbler"
          }
        />
        <meta
          property="og:description"
          content={
            profileData
              ? profileData.introduction.substring(0, 160)
              : "Análise sarcástica de perfil do LinkedIn"
          }
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://humilhador-de-linkedin.vercel.app/results/${uid}`}
        />
        <meta property="og:site_name" content="LinkedIn Humbler" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={
            profileData
              ? `${profileData.name} - LinkedIn Humbler`
              : "Análise de Perfil - LinkedIn Humbler"
          }
        />
        <meta
          name="twitter:description"
          content={
            profileData
              ? profileData.introduction.substring(0, 160)
              : "Análise sarcástica de perfil do LinkedIn"
          }
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://humilhador-de-linkedin.vercel.app/results/${uid}`}
        />
      </Head>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen p-4 md:p-8 bg-gradient-to-b from-gray-900 to-black text-gray-200"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <div className="flex items-center justify-center mb-2">
              <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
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
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                onTap={handleShare}
                className="ml-4 p-2 rounded-full bg-blue-900 text-blue-300 hover:bg-blue-800 transition-colors"
                aria-label="Compartilhar"
              >
                <ShareIcon className="h-5 w-5" />
              </motion.button>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="bg-gray-800 p-4 rounded-lg border border-gray-700 italic text-lg text-gray-300 max-w-2xl mx-auto"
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
                className="bg-gray-800 p-6 rounded-lg shadow-md border-l-4 border-blue-500 hover:shadow-blue-900/20 hover:shadow-lg transition-shadow duration-300 relative"
              >
                <motion.div
                  className="absolute -right-3 -top-3 text-2xl"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
                >
                  {emojis[index % emojis.length]}
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-200 mb-2">
                  <span>{highlight.title}</span>
                </h3>
                <div className="flex items-center mb-2">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    className="text-xs bg-blue-900/50 text-blue-300 px-2 py-1 rounded"
                  >
                    {sarcasticPhrases[index % sarcasticPhrases.length]}
                  </motion.span>
                </div>
                <p className="text-gray-400">{highlight.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 p-6 rounded-lg shadow-inner mb-8 border border-blue-900/50"
          >
            <h3 className="text-xl font-semibold text-blue-300 mb-2 flex items-center">
              <span className="text-blue-400 mr-2">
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
              <span className="text-sm text-gray-400 ml-2">
                (a dura verdade)
              </span>
            </h3>
            <div className="flex items-start">
              <span className="text-2xl mr-2 mt-1">🎯</span>
              <p className="text-blue-300 italic">{profileData.conclusion}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-col items-center space-y-4"
          >
            <p className="text-gray-400 text-sm italic">
              Compartilhe este diagnóstico com o colega que mais precisa de
              humildade no LinkedIn (todos nós conhecemos pelo menos um)
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/"
                className="px-4 py-2 bg-gray-800 text-gray-200 rounded-lg hover:bg-gray-700 transition-colors duration-300"
              >
                Humilhar outro perfil
              </Link>
              <a
                href="https://buymeacoffee.com/jhorlima"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center gap-2"
              >
                <span>🍺</span>
                <span>Pague uma breja ao criador (ele precisa)</span>
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating share button for mobile */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        onTap={handleShare}
        className="fixed bottom-6 right-6 p-4 rounded-full bg-blue-700 text-white shadow-lg hover:bg-blue-600 transition-colors md:hidden"
        aria-label="Compartilhar"
      >
        <ShareIcon className="h-6 w-6" />
      </motion.button>

      {/* Footer with creator attribution */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="text-center text-gray-400 text-sm py-6"
      >
        <p>
          Criado por{" "}
          <a
            href="https://jhordan.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
          >
            Jhordan Lima
          </a>
        </p>
      </motion.footer>
    </>
  );
}
