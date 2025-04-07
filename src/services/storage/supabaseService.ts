import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY || "";

// Initialize Supabase client with error handling
let supabase: any = null;
try {
  if (supabaseUrl && supabaseKey) {
    supabase = createClient(supabaseUrl, supabaseKey);
  } else {
    console.error("Supabase credentials are missing");
  }
} catch (error) {
  console.error("Failed to initialize Supabase client:", error);
}

// Function to ensure bucket exists before using it
async function ensureBucketExists(bucketName: string): Promise<boolean> {
  if (!supabase) return false;

  try {
    // Check if bucket exists
    const { data: buckets, error } = await supabase.storage.listBuckets();

    if (error) {
      console.error("Error listing buckets:", error);
      return false;
    }

    // Check if our bucket exists
    const bucketExists = buckets.some(
      (bucket: any) => bucket.name === bucketName
    );

    // If bucket doesn't exist, create it
    if (!bucketExists) {
      const { error: createError } = await supabase.storage.createBucket(
        bucketName,
        {
          public: false, // Set to true if you want files to be publicly accessible
        }
      );

      if (createError) {
        console.error("Error creating bucket:", createError);
        return false;
      }

      console.log(`Bucket "${bucketName}" created successfully`);
    }

    return true;
  } catch (error) {
    console.error("Error ensuring bucket exists:", error);
    return false;
  }
}

export async function storeResponseInBucket(
  uid: string,
  data: any
): Promise<string> {
  if (!supabase) {
    return `${uid}.json`;
  }

  const bucketName = "profile-analyses";
  const filePath = `${uid}.json`;

  // Ensure bucket exists before trying to upload
  const bucketExists = await ensureBucketExists(bucketName);
  if (!bucketExists) {
    console.warn(
      `Bucket "${bucketName}" doesn't exist and couldn't be created. Skipping storage.`
    );
    return filePath;
  }

  const { error } = await supabase.storage
    .from(bucketName)
    .upload(filePath, JSON.stringify(data), {
      contentType: "application/json",
      upsert: true,
    });

  if (error) {
    console.error("Error storing response in bucket:", error);
    throw error;
  }

  return filePath;
}

export async function saveAnalysisMetadata(
  uid: string,
  fileHash: string,
  bucketPath: string
): Promise<void> {
  if (!supabase) {
    return;
  }

  const { error } = await supabase.from("profile_analyses").insert([
    {
      uid,
      file_hash: fileHash,
      bucket_path: bucketPath,
      created_at: new Date().toISOString(),
    },
  ]);

  if (error) {
    console.error("Error saving analysis metadata:", error);
    throw error;
  }
}

export async function checkExistingAnalysis(
  fileHash: string
): Promise<{ exists: boolean; uid?: string }> {
  if (!supabase) {
    return { exists: false };
  }

  try {
    const { data, error } = await supabase
      .from("profile_analyses")
      .select("uid")
      .eq("file_hash", fileHash)
      .single();

    if (error || !data) {
      return { exists: false };
    }

    return { exists: true, uid: data.uid };
  } catch (error) {
    console.error("Error checking existing analysis:", error);
    return { exists: false };
  }
}
