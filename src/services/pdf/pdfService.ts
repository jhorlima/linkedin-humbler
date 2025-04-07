import pdf2md from "@opendocsg/pdf2md";

export async function convertPdfToMarkdown(fileData: Buffer): Promise<string> {
  return await pdf2md(fileData);
}

export function isLinkedInProfile(markdownContent: string): boolean {
  if (!markdownContent || markdownContent.length < 50) {
    return false;
  }
  
  const linkedInKeywords = [
    "experiência",
    "experience",
    "education",
    "educação",
    "skills",
    "competências",
    "linkedin",
  ];
  
  return linkedInKeywords.some((keyword) =>
    markdownContent.toLowerCase().includes(keyword)
  );
}