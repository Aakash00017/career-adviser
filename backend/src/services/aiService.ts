import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export interface UserContext {
  skills: string[];
  interests: string[];
  personalityType?: string;
  education?: string;
  careerGoals?: string;
  preferredIndustries: string[];
  salaryExpectations?: number;
  workLifeBalance?: string;
  geographicConstraints?: string;
}

export interface RecommendationRequest {
  userContext: UserContext;
  type: 'career' | 'education';
  limit?: number;
}

export interface CareerRecommendation {
  title: string;
  description: string;
  industry: string;
  averageSalary?: number;
  growthRate?: number;
  requirements: string[];
  educationLevel: string;
  experienceLevel: string;
  matchScore: number;
  reasoning: string;
  matchFactors: string[];
}

export interface EducationRecommendation {
  title: string;
  institution: string;
  description: string;
  duration: string;
  cost?: number;
  level: string;
  mode: string;
  requirements: string[];
  outcomes: string[];
  matchScore: number;
  reasoning: string;
  matchFactors: string[];
}

export class AIService {
  static async generateCareerRecommendations(
    userContext: UserContext,
    limit: number = 5
  ): Promise<CareerRecommendation[]> {
    const prompt = `As a career advisor AI, analyze the following user profile and provide ${limit} personalized career recommendations.

User Profile:
- Skills: ${userContext.skills.join(', ')}
- Interests: ${userContext.interests.join(', ')}
- Personality Type: ${userContext.personalityType || 'Not assessed'}
- Education: ${userContext.education || 'Not specified'}
- Career Goals: ${userContext.careerGoals || 'Not specified'}
- Preferred Industries: ${userContext.preferredIndustries.join(', ')}
- Salary Expectations: ${userContext.salaryExpectations ? `$${userContext.salaryExpectations}` : 'Not specified'}
- Work-Life Balance Preference: ${userContext.workLifeBalance || 'Not specified'}
- Geographic Constraints: ${userContext.geographicConstraints || 'None'}

Please provide career recommendations in the following JSON format:
{
  "recommendations": [
    {
      "title": "Career Title",
      "description": "Detailed description of the career",
      "industry": "Industry name",
      "averageSalary": 75000,
      "growthRate": 8.5,
      "requirements": ["skill1", "skill2"],
      "educationLevel": "Bachelor's degree",
      "experienceLevel": "Entry to Mid-level",
      "matchScore": 85,
      "reasoning": "Why this career matches the user",
      "matchFactors": ["factor1", "factor2"]
    }
  ]
}

Focus on realistic, achievable career paths that align with the user's profile. Include diverse options spanning different industries and experience levels.`;

    try {
      const response = await anthropic.messages.create({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 4000,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      });

      const content = response.content[0];
      if (content.type === 'text') {
        const parsed = JSON.parse(content.text);
        return parsed.recommendations;
      }
      
      throw new Error('Invalid response format from AI service');
    } catch (error) {
      console.error('Error generating career recommendations:', error);
      throw new Error('Failed to generate career recommendations');
    }
  }

  static async generateEducationRecommendations(
    userContext: UserContext,
    limit: number = 5
  ): Promise<EducationRecommendation[]> {
    const prompt = `As an education advisor AI, analyze the following user profile and provide ${limit} personalized education program recommendations.

User Profile:
- Skills: ${userContext.skills.join(', ')}
- Interests: ${userContext.interests.join(', ')}
- Personality Type: ${userContext.personalityType || 'Not assessed'}
- Current Education: ${userContext.education || 'Not specified'}
- Career Goals: ${userContext.careerGoals || 'Not specified'}
- Preferred Industries: ${userContext.preferredIndustries.join(', ')}
- Financial Constraints: ${userContext.salaryExpectations ? `Budget around $${userContext.salaryExpectations}` : 'Not specified'}
- Geographic Constraints: ${userContext.geographicConstraints || 'None'}

Please provide education recommendations in the following JSON format:
{
  "recommendations": [
    {
      "title": "Program Title",
      "institution": "Institution Name",
      "description": "Detailed description of the program",
      "duration": "2 years",
      "cost": 25000,
      "level": "Master's degree",
      "mode": "Online",
      "requirements": ["prerequisite1", "prerequisite2"],
      "outcomes": ["outcome1", "outcome2"],
      "matchScore": 90,
      "reasoning": "Why this program matches the user",
      "matchFactors": ["factor1", "factor2"]
    }
  ]
}

Include diverse options like degrees, certificates, bootcamps, and online courses. Consider the user's current education level and career aspirations.`;

    try {
      const response = await anthropic.messages.create({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 4000,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      });

      const content = response.content[0];
      if (content.type === 'text') {
        const parsed = JSON.parse(content.text);
        return parsed.recommendations;
      }
      
      throw new Error('Invalid response format from AI service');
    } catch (error) {
      console.error('Error generating education recommendations:', error);
      throw new Error('Failed to generate education recommendations');
    }
  }

  static async generateChatResponse(
    message: string,
    userContext: UserContext,
    chatHistory: Array<{ role: string; content: string }>
  ): Promise<string> {
    const contextPrompt = `You are a professional career and education advisor AI. You provide personalized guidance based on the user's profile.

User Profile:
- Skills: ${userContext.skills.join(', ')}
- Interests: ${userContext.interests.join(', ')}
- Personality Type: ${userContext.personalityType || 'Not assessed'}
- Education: ${userContext.education || 'Not specified'}
- Career Goals: ${userContext.careerGoals || 'Not specified'}
- Preferred Industries: ${userContext.preferredIndustries.join(', ')}

Previous conversation:
${chatHistory.map(msg => `${msg.role}: ${msg.content}`).join('\n')}

User's new message: ${message}

Please provide helpful, personalized advice. Be encouraging but realistic. Ask clarifying questions when needed.`;

    try {
      const response = await anthropic.messages.create({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 1000,
        messages: [
          {
            role: 'user',
            content: contextPrompt
          }
        ]
      });

      const content = response.content[0];
      if (content.type === 'text') {
        return content.text;
      }
      
      throw new Error('Invalid response format from AI service');
    } catch (error) {
      console.error('Error generating chat response:', error);
      throw new Error('Failed to generate response');
    }
  }
}