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

export async function analyzeLinkedInProfile(markdownContent: string) {
  try {
    const completion = await openai.chat.completions.create({
      model: process.env.OPENROUTER_MODEL_NAME as string,
      messages: [
        {
          role: "system",
          content:
            "You are a humorous and sarcastic LinkedIn profile analyzer. Your task is to create an extremely funny and sarcastic analysis of LinkedIn profiles, highlighting the exaggerated corporate language and self-promotion typical of these profiles.",
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analise este perfil do LinkedIn (fornecido em markdown) e crie uma análise EXTREMAMENTE bem-humorada e sarcástica:
  
${markdownContent}
  
Forneça sua resposta no seguinte formato JSON:
{
  "name": "Nome da pessoa",
  "introduction": "Uma introdução curta, sarcástica e bem-humorada sobre o perfil. Seja irônico sobre as conquistas exageradas e use metáforas absurdas.",
  "highlights": [
    {
      "title": "Título do destaque (mantenha o título original, mas pode adicionar um toque irônico)",
      "description": "Descrição sarcástica e bem-humorada que 'traduza' o jargão corporativo para a realidade. Seja impiedosamente engraçado, use comparações absurdas e exagere o ridículo das frases corporativas."
    }
  ],
  "conclusion": "Uma conclusão sarcástica e bem-humorada que resuma o perfil. Faça piadas sobre a cultura LinkedIn de auto-promoção exagerada e sugira uma 'terapia de desintoxicação de LinkedIn'."
}
  
Certifique-se de que a análise seja respeitosa, mas com um FORTE toque de humor e sarcasmo que "humilhe" as conquistas exageradas típicas do LinkedIn. Use metáforas engraçadas, comparações absurdas e traduções irônicas do "corporatês" para a linguagem comum. Seja criativo, ácido e divertido!
  
Exemplos de tom:
- "Especialista em Excel" → "Sabe usar CTRL+C e CTRL+V e acha que é um hacker da NASA"
- "Líder visionário" → "Manda e-mails às 23h de domingo e acha que isso é liderança inspiradora digna de um TED Talk"
- "Profissional apaixonado" → "Pessoa que aceita fazer hora extra sem receber e ainda posta #gratidão"
- "Experiência em gestão de equipes" → "Já mandou um estagiário buscar café e se sentiu como o lobo de Wall Street"
- "Mindset de crescimento" → "Leu metade de um livro de autoajuda e agora se acha um guru espiritual corporativo"
  
Seja engraçado, ácido, mas mantenha um tom que ridicularize o comportamento e não a pessoa. Evite ofensas pessoais, mas seja implacável com o 'corporatês' e a auto-promoção exagerada.`,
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
