"use client";

import React, { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "./Button";
import { motion } from "framer-motion";

interface ProfileFormProps {
  onSubmit: (profileData: any) => void;
  setLoading?: (loading: boolean) => void;
  error?: string | null;
}

export const ProfileForm = ({
  onSubmit,
  setLoading,
  error: externalError,
}: ProfileFormProps) => {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [localLoading, setLocalLoading] = useState(false);

  // Use external error if provided
  useEffect(() => {
    if (externalError) {
      setError(externalError);
    }
  }, [externalError]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    
    // Add file size validation - 5MB limit
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes
    
    if (file && file.type === "application/pdf") {
      if (file.size > MAX_FILE_SIZE) {
        setError("O arquivo é muito grande. O tamanho máximo permitido é 5MB.");
        return;
      }
      setPdfFile(file);
      setError(null);
    } else {
      setError("Por favor, envie um arquivo PDF válido.");
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!pdfFile) {
      setError("Por favor, envie um arquivo PDF do seu perfil do LinkedIn.");
      return;
    }

    try {
      // Set loading states
      setLocalLoading(true);
      if (typeof setLoading === "function") {
        setLoading(true);
      }
      setError(null);

      // Create form data to send the file
      const formData = new FormData();
      formData.append("pdf", pdfFile);

      // Make API call to process the PDF - use the App Router API route
      const response = await fetch("/api/analyze-profile", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || `Server responded with ${response.status}`
        );
      }

      const profileData = await response.json();

      // Call onSubmit with the profile data
      onSubmit(profileData);
    } catch (err) {
      console.error("Error processing profile:", err);
      const errorMessage =
        typeof err === "object" && err !== null && "message" in err
          ? (err as Error).message
          : "Ocorreu um erro ao processar seu perfil. Por favor, tente novamente.";

      setError(errorMessage);

      // Reset loading states
      setLocalLoading(false);
      if (typeof setLoading === "function") {
        setLoading(false);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
            isDragActive
              ? "border-blue-500 bg-blue-50"
              : pdfFile
              ? "border-green-500 bg-green-50"
              : "border-gray-300 hover:border-gray-400"
          }`}
        >
          <input {...getInputProps()} />
          <div className="space-y-2">
            {pdfFile ? (
              <>
                <div className="flex items-center justify-center text-green-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">{pdfFile.name}</span> (
                  {(pdfFile.size / 1024).toFixed(0)} KB)
                </p>
                <p className="text-xs text-gray-500">
                  Clique ou arraste para trocar o arquivo
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center justify-center text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium text-gray-700">
                  Arraste e solte seu PDF aqui, ou clique para selecionar
                </p>
                <p className="text-xs text-gray-500">
                  Exporte seu perfil do LinkedIn como PDF e envie aqui
                </p>
              </>
            )}
          </div>
        </div>

        {error && (
          <div className="text-red-500 text-sm p-2 bg-red-50 rounded">
            {error}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={!pdfFile || localLoading}
        >
          {localLoading ? (
            <div className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Analisando Perfil...
            </div>
          ) : (
            "Analisar Perfil"
          )}
        </Button>
      </form>
    </motion.div>
  );
};
