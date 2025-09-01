import express from 'express';
import { prisma } from '../utils/prisma';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { AIService, UserContext } from '../services/aiService';

const router = express.Router();

// Generate recommendations
router.post('/generate', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { type, limit = 5 } = req.body;

    if (!['career', 'education'].includes(type)) {
      return res.status(400).json({ error: 'Type must be "career" or "education"' });
    }

    // Get user profile
    const profile = await prisma.userProfile.findUnique({
      where: { userId: req.user!.id }
    });

    if (!profile) {
      return res.status(400).json({ error: 'Please complete your profile first' });
    }

    const userContext: UserContext = {
      skills: profile.skills,
      interests: profile.interests,
      personalityType: profile.personalityType || undefined,
      education: profile.user?.education || undefined,
      careerGoals: profile.careerGoals || undefined,
      preferredIndustries: profile.preferredIndustries,
      salaryExpectations: profile.salaryExpectations || undefined,
      workLifeBalance: profile.workLifeBalance || undefined,
      geographicConstraints: profile.geographicConstraints || undefined
    };

    let recommendations;
    if (type === 'career') {
      recommendations = await AIService.generateCareerRecommendations(userContext, limit);
      
      // Store career recommendations in database
      for (const rec of recommendations) {
        // First, create or find the career path
        const careerPath = await prisma.careerPath.upsert({
          where: { 
            title_industry: {
              title: rec.title,
              industry: rec.industry
            }
          },
          update: {},
          create: {
            title: rec.title,
            description: rec.description,
            industry: rec.industry,
            averageSalary: rec.averageSalary,
            growthRate: rec.growthRate,
            requirements: rec.requirements,
            educationLevel: rec.educationLevel,
            experienceLevel: rec.experienceLevel
          }
        });

        // Create recommendation record
        await prisma.recommendation.create({
          data: {
            userId: req.user!.id,
            type: 'career',
            careerPathId: careerPath.id,
            score: rec.matchScore,
            reasoning: rec.reasoning,
            matchFactors: rec.matchFactors
          }
        });
      }
    } else {
      recommendations = await AIService.generateEducationRecommendations(userContext, limit);
      
      // Store education recommendations in database
      for (const rec of recommendations) {
        // First, create or find the education program
        const educationProgram = await prisma.educationProgram.upsert({
          where: {
            title_institution: {
              title: rec.title,
              institution: rec.institution
            }
          },
          update: {},
          create: {
            title: rec.title,
            institution: rec.institution,
            description: rec.description,
            duration: rec.duration,
            cost: rec.cost,
            level: rec.level,
            mode: rec.mode,
            requirements: rec.requirements,
            outcomes: rec.outcomes
          }
        });

        // Create recommendation record
        await prisma.recommendation.create({
          data: {
            userId: req.user!.id,
            type: 'education',
            educationProgramId: educationProgram.id,
            score: rec.matchScore,
            reasoning: rec.reasoning,
            matchFactors: rec.matchFactors
          }
        });
      }
    }

    res.json({
      message: 'Recommendations generated successfully',
      recommendations,
      type
    });
  } catch (error) {
    console.error('Error generating recommendations:', error);
    res.status(500).json({ error: 'Failed to generate recommendations' });
  }
});

// Get user recommendations
router.get('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { type, page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = { userId: req.user!.id };
    if (type && ['career', 'education'].includes(type as string)) {
      where.type = type;
    }

    const recommendations = await prisma.recommendation.findMany({
      where,
      include: {
        careerPath: true,
        educationProgram: true
      },
      orderBy: { score: 'desc' },
      skip,
      take: Number(limit)
    });

    const total = await prisma.recommendation.count({ where });

    res.json({
      recommendations,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Mark recommendation as viewed
router.patch('/:id/view', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    await prisma.recommendation.updateMany({
      where: {
        id,
        userId: req.user!.id
      },
      data: { isViewed: true }
    });

    res.json({ message: 'Recommendation marked as viewed' });
  } catch (error) {
    console.error('Error updating recommendation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Save recommendation
router.patch('/:id/save', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { isSaved } = req.body;

    await prisma.recommendation.updateMany({
      where: {
        id,
        userId: req.user!.id
      },
      data: { isSaved: Boolean(isSaved) }
    });

    res.json({ message: 'Recommendation updated successfully' });
  } catch (error) {
    console.error('Error updating recommendation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;