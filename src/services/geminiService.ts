import { GoogleGenerativeAI } from '@google/generative-ai';
import { LinkedInProfile, ProfileRoast } from '../types/linkedin';

// Initialize Google Generative AI client
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');
const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

export async function generateRoast(profileData: LinkedInProfile): Promise<ProfileRoast> {
  const prompt = `
    Create a humorous roast of a LinkedIn profile with the following information:
    Name: ${profileData.name}
    Headline: ${profileData.headline}
    About: ${profileData.about}
    Experience: ${JSON.stringify(profileData.experience)}
    Education: ${JSON.stringify(profileData.education)}
    Skills: ${profileData.skills.join(', ')}
    Certifications: ${profileData.certifications.join(', ')}
    GitHub repositories: ${profileData.repositories}
    Years on GitHub: ${profileData.githubYears}
    
    The roast MUST include specific sections that critique:
    1. The headline - make fun of how generic/pretentious/vague it is
    2. The about section - point out clichés, lack of substance, or overly flowery language
    3. The work experiences - question the job titles, duration, or accomplishments
    
    The tone should be playful but with a critical edge - like a friend who's being honest but funny.
    Each criticism should subtly include advice on how to improve.
    
    Include:
    1. A sarcastic introduction
    2. At least 3 bullet points (using the • character) covering headline, about, and experience
    3. A sarcastic conclusion that summarizes the main issues
    
    Write in Portuguese.
  `;

  // Generate content with Gemini
  const result = await model.generateContent(prompt);
  const response = await result.response;
  const roastText = response.text();
  
  // Parse the response to create a structured object
  const sections = roastText.split('\n\n');
  const introduction = sections[0];
  
  // Extract highlights (bullet points)
  const highlightsText = sections.find(s => s.includes('•')) || '';
  const highlightItems = highlightsText.split('•').filter(item => item.trim().length > 0);
  
  const highlights = highlightItems.map(item => {
    const parts = item.split(':');
    return {
      title: parts[0].trim(),
      description: parts.slice(1).join(':').trim()
    };
  });
  
  // Get conclusion (last paragraph)
  const conclusion = sections[sections.length - 1];
  
  return {
    name: profileData.name,
    profilePicture: 'https://via.placeholder.com/150', // Placeholder image
    introduction,
    highlights,
    conclusion
  };
}