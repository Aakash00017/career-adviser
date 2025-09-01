import express from 'express';
import { z } from 'zod';
import { prisma } from '../utils/prisma';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = express.Router();

const profileSchema = z.object({
  skills: z.array(z.string()),
  interests: z.array(z.string()),
  personalityType: z.string().optional(),
  personalityData: z.any().optional(),
  careerGoals: z.string().optional(),
  preferredIndustries: z.array(z.string()),
  salaryExpectations: z.number().optional(),
  workLifeBalance: z.string().optional(),
  geographicConstraints: z.string().optional(),
  timeConstraints: z.string().optional(),
  financialConstraints: z.number().optional()
});

// Get user profile
router.get('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const profile = await prisma.userProfile.findUnique({
      where: { userId: req.user!.id }
    });

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json(profile);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create or update user profile
router.post('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const validatedData = profileSchema.parse(req.body);

    const profile = await prisma.userProfile.upsert({
      where: { userId: req.user!.id },
      update: validatedData,
      create: {
        userId: req.user!.id,
        ...validatedData
      }
    });

    res.json({
      message: 'Profile updated successfully',
      profile
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Personality assessment
router.post('/personality', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { answers } = req.body;
    
    // Simple personality assessment logic
    // In a real app, you'd use a proper assessment algorithm
    const personalityResult = calculatePersonalityType(answers);
    
    await prisma.userProfile.upsert({
      where: { userId: req.user!.id },
      update: {
        personalityType: personalityResult.type,
        personalityData: personalityResult.details
      },
      create: {
        userId: req.user!.id,
        skills: [],
        interests: [],
        preferredIndustries: [],
        personalityType: personalityResult.type,
        personalityData: personalityResult.details
      }
    });

    res.json({
      message: 'Personality assessment completed',
      result: personalityResult
    });
  } catch (error) {
    console.error('Error processing personality assessment:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Simple personality calculation (placeholder)
function calculatePersonalityType(answers: any[]): { type: string; details: any } {
  // This is a simplified version - in practice, you'd use proper MBTI or Big Five scoring
  const traits = {
    extraversion: 0,
    agreeableness: 0,
    conscientiousness: 0,
    neuroticism: 0,
    openness: 0
  };

  // Basic scoring logic based on answers
  answers.forEach((answer, index) => {
    const score = parseInt(answer) || 3;
    const trait = Object.keys(traits)[index % 5] as keyof typeof traits;
    traits[trait] += score;
  });

  // Determine personality type based on dominant traits
  const dominant = Object.entries(traits)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 2)
    .map(([trait]) => trait);

  return {
    type: `${dominant[0]}-${dominant[1]}`.toUpperCase(),
    details: traits
  };
}

export default router;