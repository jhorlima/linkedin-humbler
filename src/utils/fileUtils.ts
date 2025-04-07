import crypto from "crypto";

export async function generateFileHash(fileData: Buffer): Promise<string> {
  return crypto.createHash("sha256").update(fileData).digest("hex");
}

export function validatePdfContent(fileData: Buffer): boolean {
  const fileHeader = fileData.slice(0, 4).toString("hex");
  return fileHeader === "25504446"; // PDF magic number: %PDF
}