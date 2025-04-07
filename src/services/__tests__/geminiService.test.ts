import { generateRoast } from '../geminiService';
import { LinkedInProfile } from '../../types/linkedin';

// Mock the Google Generative AI
jest.mock('@google/generative-ai', () => {
  return {
    GoogleGenerativeAI: jest.fn().mockImplementation(() => {
      return {
        getGenerativeModel: jest.fn().mockImplementation(() => {
          return {
            generateContent: jest.fn().mockResolvedValue({
              response: {
                text: () => `Este é um perfil incrível... se você gosta de mediocridade!

• Headline: "Software Developer | JavaScript | PHP | Docker" - Uau, você conseguiu listar todas as tecnologias que todo mundo usa. Muito original!

• Experiência: Dois anos como "Senior Developer"? Sênior depois de apenas 5 anos no mercado? Alguém está com pressa para subir na carreira sem realmente dominar nada.

• Educação: Formado em Ciência da Computação. Parabéns por fazer o mínimo esperado para entrar na área.

• Certificações: Duas certificações em 12 anos de GitHub? Parece que alguém prefere quantidade (79 repositórios) em vez de qualidade e aprendizado contínuo.

Em resumo, seu perfil grita "sou como todos os outros desenvolvedores". Se quiser se destacar, talvez seja hora de parar de acumular buzzwords e começar a mostrar resultados reais.`
              }
            })
          };
        })
      };
    })
  };
});

describe('Gemini Service', () => {
  it('should generate a roast from a LinkedIn profile', async () => {
    // Arrange
    const mockProfile: LinkedInProfile = {
      name: 'Test User',
      headline: 'Software Developer | JavaScript | PHP | Docker',
      about: 'Passionate about web development and open source projects.',
      experience: [
        {
          title: 'Senior Developer',
          company: 'Tech Company',
          duration: '2 years'
        }
      ],
      education: [
        {
          school: 'University of Technology',
          degree: 'Computer Science',
          years: '2015-2019'
        }
      ],
      skills: ['JavaScript', 'PHP', 'Docker'],
      certifications: ['Docker Certified Associate'],
      repositories: 79,
      githubYears: 12
    };

    // Act
    const result = await generateRoast(mockProfile);

    // Assert
    expect(result).toHaveProperty('name', 'Test User');
    expect(result).toHaveProperty('introduction');
    expect(result).toHaveProperty('highlights');
    expect(result).toHaveProperty('conclusion');
    expect(result.highlights).toHaveLength(4);
  });
});