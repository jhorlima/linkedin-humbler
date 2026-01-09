import OpenAI from "openai";

// Initialize OpenRouter client
const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY || "",
  defaultHeaders: {
    "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL,
    "X-Title": "LinkedIn Humbler",
  },
});

export async function analyzeLinkedInProfile(
  markdownContent: string,
  language: string = "pt-BR"
) {
  try {
    const completion = await openai.chat.completions.create({
      model: process.env.OPENROUTER_MODEL_NAME as string,
      messages: [
        {
          role: "system",
          content:
            "You are a humorous and sarcastic LinkedIn profile analyzer. Your task is to create an extremely funny and sarcastic analysis of LinkedIn profiles, highlighting the exaggerated corporate language and self-promotion typical of these profiles. Always respond in the language specified by the user.",
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `CRITICAL: You MUST respond entirely in ${language} language. All text, jokes, analysis, and JSON content must be in ${language}.

Analyze this LinkedIn profile (provided in markdown) and create an EXTREMELY humorous and sarcastic analysis:
  
${markdownContent}
  
Provide your response in the following JSON format (ALL text must be in ${language}):
{
  "name": "Person's name",
  "introduction": "A short, sarcastic and humorous introduction about the profile. Be ironic about exaggerated achievements and use absurd metaphors. EVERYTHING IN ${language}.",
  "highlights": [
    {
      "title": "Highlight title (keep the original title, but you can add an ironic touch)",
      "description": "Sarcastic and humorous description that 'translates' corporate jargon into reality. Be mercilessly funny, use absurd comparisons and exaggerate the ridiculousness of corporate phrases. EVERYTHING IN ${language}.",
      "emoji": "A single emoji that best represents the sarcastic tone of this highlight (e.g., 😂, 🤔, 🙄, 🧐, 😏, 🤦‍♂️, 💅, 🤡, 👀, 🤨, or any other appropriate emoji)",
      "sarcasticPhrase": "A short sarcastic phrase in ${language} that introduces or comments on this highlight (e.g., '* Corporate translation for...', '* In normal language this means...', '* What really happened was...', etc.). Be creative and funny!"
    }
  ],
  "conclusion": "A sarcastic and humorous conclusion that summarizes the profile. Make jokes about LinkedIn's exaggerated self-promotion culture and suggest a 'LinkedIn detox therapy'. EVERYTHING IN ${language}."
}
  
Remember: THE ENTIRE response must be in ${language}. Make sure the analysis is respectful, but with a STRONG touch of humor and sarcasm that "humbles" the typical exaggerated LinkedIn achievements. Use funny metaphors, absurd comparisons and ironic translations from "corporate speak" to common language. Be creative, sharp and fun!
  
Tone examples (adapted for ${language}):
- "Excel specialist" → "Knows how to use CTRL+C and CTRL+V and thinks they're a NASA hacker"
- "Visionary leader" → "Sends emails at 11pm on Sunday and thinks that's inspiring leadership worthy of a TED Talk"
- "Passionate professional" → "Person who accepts overtime without pay and still posts #gratitude"
- "Team management experience" → "Once sent an intern to get coffee and felt like the Wolf of Wall Street"
- "Growth mindset" → "Read half a self-help book and now thinks they're a corporate spiritual guru"
  
Be funny, sharp, but maintain a tone that ridicules the behavior and not the person. Avoid personal offenses, but be relentless with 'corporate speak' and exaggerated self-promotion. Remember: EVERYTHING must be in ${language}!`,
            },
          ],
        },
      ],
      temperature: 0.7,
      max_tokens: 2048,
      response_format: { type: "json_object" }, // Add this line to request JSON format
    });

    const response = completion.choices[0]?.message?.content || "";

    // Extract the JSON from the response
    try {
      // First try direct parsing
      try {
        return JSON.parse(response);
      } catch (directParseError) {
        // If direct parsing fails, try to extract JSON from code blocks or text
        const jsonMatch =
          response.match(/```json\n([\s\S]*?)\n```/) ||
          response.match(/```\n([\s\S]*?)\n```/) ||
          response.match(/{[\s\S]*?}/);

        if (jsonMatch) {
          const jsonString = jsonMatch[0].replace(/```json\n|```\n|```/g, "");
          return JSON.parse(jsonString);
        } else {
          // If the response contains a JSON string with escaped quotes and newlines
          // This handles cases where the JSON is returned as a string inside another JSON
          try {
            // Try to parse it as a JSON string inside another JSON
            const parsedOuter = JSON.parse(response);
            if (
              parsedOuter.conclusion &&
              typeof parsedOuter.conclusion === "string" &&
              parsedOuter.conclusion.startsWith("{")
            ) {
              // The conclusion field contains what looks like a JSON string
              return JSON.parse(parsedOuter.conclusion);
            }
            return parsedOuter;
          } catch (nestedJsonError) {
            console.error("Error parsing nested JSON:", nestedJsonError);
            throw new Error("Failed to parse response");
          }
        }
      }
    } catch (jsonError) {
      console.error("Error parsing JSON response:", jsonError);
      // Fallback to simple format if JSON parsing fails
      return {
        name: "Unknown",
        introduction: "Failed to parse profile",
        highlights: [],
        conclusion: response,
      };
    }
  } catch (error) {
    console.error("Error analyzing profile with OpenRouter:", error);
    throw new Error("Failed to analyze LinkedIn profile");
  }
}
