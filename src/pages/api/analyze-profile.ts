import type { NextApiRequest, NextApiResponse } from "next";
import formidable from "formidable";
import { promises as fs } from "fs";
import crypto from "crypto";

// Import our services
import { generateFileHash, validatePdfContent } from "@/utils/fileUtils";
import {
  convertPdfToMarkdown,
  isLinkedInProfile,
} from "@/services/pdf/pdfService";
import { analyzeLinkedInProfile } from "@/services/ai/openRouterService"; // Updated import
import {
  checkExistingAnalysis,
  storeResponseInBucket,
  saveAnalysisMetadata,
} from "@/services/storage/supabaseService";

interface AnalysisResult {
  exists: boolean;
  uid?: string; // Make uid optional
}

// Disable the default body parser to handle form data
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  let filePath = null;

  try {
    // Parse form data with more debugging
    const form = formidable({
      keepExtensions: true,
      maxFileSize: 10 * 1024 * 1024, // 10MB limit
    });

    console.log("Parsing form data...");
    const [fields, files] = await form.parse(req);

    console.log("Form fields:", fields);
    console.log("Files received:", Object.keys(files));

    // Get the uploaded PDF file - check both 'pdf' and 'file' keys
    const fileArray = files.pdf || files.file;
    if (!fileArray || fileArray.length === 0) {
      console.log(
        "No file found in request. Available keys:",
        Object.keys(files)
      );
      return res.status(400).json({ error: "No PDF file provided" });
    }

    const file = fileArray[0];
    console.log(
      "File received:",
      file.originalFilename,
      "Size:",
      file.size,
      "Type:",
      file.mimetype
    );
    filePath = file.filepath;

    // Read the file
    const fileData = await fs.readFile(filePath);

    // Validate file type
    if (!file.mimetype || !file.mimetype.includes("pdf")) {
      return res.status(400).json({
        error:
          "Ei espertinho! Isso não é um PDF de verdade. Não adianta renomear arquivos, eu verifico o conteúdo! Tente novamente com um PDF real do LinkedIn. #NãoNasciOntem",
      });
    }

    // Additional content type validation
    if (!validatePdfContent(fileData)) {
      return res.status(400).json({
        error:
          "Hmm, esse arquivo tem extensão PDF mas não é um PDF de verdade. Você está tentando me enganar? Não gosto de espertinhos! #TentativaDePegadinha",
      });
    }

    // Generate file hash
    const fileHash = await generateFileHash(fileData);

    // Check if we already have an analysis for this file
    let existingAnalysis = { exists: false } as AnalysisResult;
    try {
      existingAnalysis = await checkExistingAnalysis(fileHash);
    } catch (error) {
      console.error("Error checking existing analysis:", error);
      // Continue with processing instead of failing
    }

    if (existingAnalysis.exists && existingAnalysis.uid) {
      // Return the existing analysis UID for redirection
      return res.status(200).json({
        redirectToResult: true,
        uid: existingAnalysis.uid,
      });
    }

    // Generate a unique ID for this analysis
    const uid = crypto.randomUUID();

    // Convert PDF to markdown
    let markdownContent;
    try {
      markdownContent = await convertPdfToMarkdown(fileData);
    } catch (pdfError) {
      console.error("Error converting PDF to markdown:", pdfError);
      return res.status(400).json({
        error: "Failed to process PDF file. Please ensure it is a valid PDF.",
      });
    }

    // Check if the markdown content looks like a LinkedIn profile
    if (!isLinkedInProfile(markdownContent)) {
      return res.status(400).json({
        error:
          "Hmm, isso não parece um perfil do LinkedIn. Tá tentando me enganar? Não nasci ontem! Envie um PDF de um perfil LinkedIn real ou vou contar para o RH. #EspertinhosDetectados",
      });
    }

    // Extract Accept-Language header and parse the primary language
    const acceptLanguage = req.headers["accept-language"] || "pt-BR";
    // Parse Accept-Language header (e.g., "en-US,en;q=0.9,pt-BR;q=0.8" -> "en-US")
    // Takes the first language preference and removes quality values
    const primaryLanguage = acceptLanguage
      .split(",")[0]
      .split(";")[0]
      .trim()
      .toLowerCase();

    // Analyze the LinkedIn profile with Gemini
    const profileData = await analyzeLinkedInProfile(
      markdownContent,
      primaryLanguage
    );

    // Store the analysis in Supabase bucket
    let bucketPath = `${uid}.json`;
    try {
      bucketPath = await storeResponseInBucket(uid, profileData);
      // Save metadata to database
      await saveAnalysisMetadata(uid, fileHash, bucketPath);
    } catch (error) {
      console.error("Error storing analysis in Supabase:", error);
      // Continue without failing the request
    }

    // Return the UID for redirection to results page
    return res.status(200).json({
      redirectToResult: true,
      uid: uid,
    });
  } catch (error) {
    console.error("Error analyzing profile:", error);
    return res.status(500).json({
      error:
        "Não foi possível analisar o perfil. Por favor, tente novamente mais tarde.",
    });
  }
}
