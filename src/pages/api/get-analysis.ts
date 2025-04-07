import type { NextApiRequest, NextApiResponse } from "next";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Initialize Supabase client with proper environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY || "";

// Add error handling for Supabase initialization
let supabase: SupabaseClient;
try {
  if (!supabaseUrl || !supabaseKey) {
    console.error("Supabase credentials are missing");
    // Don't initialize if credentials are missing
  } else {
    supabase = createClient(supabaseUrl, supabaseKey);
  }
} catch (error) {
  console.error("Failed to initialize Supabase client:", error);
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { uid } = req.query;

  if (!uid || typeof uid !== "string") {
    return res.status(400).json({ error: "UID is required" });
  }

  // Check if Supabase is initialized
  if (!supabase) {
    return res.status(500).json({
      error:
        "Não foi possível conectar ao banco de dados. Por favor, tente novamente mais tarde.",
    });
  }

  try {
    // Get analysis metadata
    const { data: metaData, error: metaError } = await supabase
      .from("profile_analyses")
      .select("bucket_path")
      .eq("uid", uid)
      .single();

    if (metaError || !metaData) {
      console.error("Error retrieving analysis metadata:", metaError);
      return res.status(404).json({ error: "Analysis not found" });
    }

    // Get analysis data from bucket
    const bucketName = "profile-analyses";
    const filePath = metaData.bucket_path;

    const { data, error } = await supabase.storage
      .from(bucketName)
      .download(filePath);

    if (error || !data) {
      console.error("Error retrieving analysis data:", error);
      return res.status(500).json({ error: "Failed to retrieve analysis" });
    }

    const analysisText = await data.text();
    const analysisData = JSON.parse(analysisText);

    return res.status(200).json(analysisData);
  } catch (error) {
    console.error("Error fetching analysis:", error);
    return res.status(500).json({
      error:
        "Não foi possível carregar a análise. Por favor, tente novamente mais tarde.",
    });
  }
}
