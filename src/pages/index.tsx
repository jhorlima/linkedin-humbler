import { useState } from "react";
import { Inter } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import { AnimatePresence, motion } from "framer-motion";
import { Card } from "@/components/Card";
import { ProfileForm } from "@/components/ProfileForm";
import { ProfileResult } from "@/components/ProfileResult";
import { useRouter } from "next/router";
import Head from "next/head";

// Initialize the fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const router = useRouter();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Updated to handle the ProfileForm's submission
  const handleSubmit = (data: any) => {
    if (data.redirectToResult && data.uid) {
      router.push(`/results/${data.uid}`);
    } else {
      // Handle legacy response format if needed
      setProfileData(data);
    }
    setLoading(false);
  };

  return (
    <div
      className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-black text-white p-4 md:p-8`}
    >
      <Head>
        <title>LinkedIn Humbler - Descubra a verdade sobre seu perfil</title>
        <meta
          name="description"
          content="Descubra o que seu perfil do LinkedIn realmente diz sobre você. Uma análise sarcástica e bem-humorada que vai te fazer repensar sua presença profissional online."
        />
        <meta
          property="og:title"
          content="LinkedIn Humbler - Análise sarcástica de perfis"
        />
        <meta
          property="og:description"
          content="Descubra o que seu perfil do LinkedIn realmente diz sobre você. Uma análise sarcástica e bem-humorada que vai te fazer repensar sua presença profissional online."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://humilhador-de-linkedin.vercel.app"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="LinkedIn Humbler - Análise sarcástica de perfis"
        />
        <meta
          name="twitter:description"
          content="Descubra o que seu perfil do LinkedIn realmente diz sobre você. Uma análise sarcástica e bem-humorada."
        />
        <link
          rel="canonical"
          href="https://humilhador-de-linkedin.vercel.app"
        />
      </Head>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-2xl mx-auto"
      >
        <div className="flex items-center justify-center mb-2">
          <svg viewBox="0 0 24 24" className="h-8 w-8 text-blue-500 mr-2">
            <path
              fill="currentColor"
              d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
            />
          </svg>
          <h1 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">
            Humilhador de LinkedIn
          </h1>
        </div>

        <p className="text-center text-white/70 mb-8">
          Porque seu perfil não é tão impressionante quanto você pensa...
        </p>

        <p className="text-center text-white/60 text-sm mb-6 italic">
          Não armazenamos seus dados mas também não sabemos como a IA usa eles,
          então use por sua conta em risco.
        </p>

        <AnimatePresence mode="wait">
          {!profileData ? (
            <Card key="form">
              <ProfileForm
                onSubmit={handleSubmit}
                setLoading={setLoading}
                error={error}
              />
            </Card>
          ) : (
            <ProfileResult
              key="result"
              profileData={profileData}
              onReset={() => setProfileData(null)}
            />
          )}
        </AnimatePresence>
      </motion.div>

      <footer className="mt-12 text-center text-gray-500 text-sm pb-6">
        <p>
          Criado por{" "}
          <a
            href="https://jhordan.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 transition-colors font-medium"
          >
            Jhordan Lima
          </a>
        </p>
      </footer>
    </div>
  );
}
