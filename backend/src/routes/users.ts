import express from 'express';
import { prisma } from '../utils/prisma';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Get current user
router.get('/me', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        age: true,
        location: true,
        education: true,
        createdAt: true,
        profile: true
      }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update user basic info
router.patch('/me', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { firstName, lastName, age, location, education } = req.body;

    const user = await prisma.user.update({
      where: { id: req.user!.id },
      data: {
        ...(firstName && { firstName }),
        ...(lastName && { lastName }),
        ...(age && { age: parseInt(age) }),
        ...(location && { location }),
        ...(education && { education })
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        age: true,
        location: true,
        education: true,
        updatedAt: true
      }
    });

    res.json({
      message: 'User updated successfully',
      user
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user dashboard data
router.get('/dashboard', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const [
      recentRecommendations,
      savedRecommendations,
      recentChatSessions,
      applications
    ] = await Promise.all([
      prisma.recommendation.findMany({
        where: { userId: req.user!.id },
        include: { careerPath: true, educationProgram: true },
        orderBy: { createdAt: 'desc' },
        take: 5
      }),
      prisma.recommendation.findMany({
        where: { userId: req.user!.id, isSaved: true },
        include: { careerPath: true, educationProgram: true },
        orderBy: { createdAt: 'desc' },
        take: 10
      }),
      prisma.chatSession.findMany({
        where: { userId: req.user!.id },
        include: {
          messages: {
            orderBy: { createdAt: 'desc' },
            take: 1
          }
        },
        orderBy: { updatedAt: 'desc' },
        take: 3
      }),
      prisma.application.findMany({
        where: { userId: req.user!.id },
        orderBy: { applicationDate: 'desc' },
        take: 5
      })
    ]);

    const stats = {
      totalRecommendations: await prisma.recommendation.count({
        where: { userId: req.user!.id }
      }),
      savedRecommendations: await prisma.recommendation.count({
        where: { userId: req.user!.id, isSaved: true }
      }),
      totalApplications: await prisma.application.count({
        where: { userId: req.user!.id }
      }),
      chatSessions: await prisma.chatSession.count({
        where: { userId: req.user!.id }
      })
    };

    res.json({
      recentRecommendations,
      savedRecommendations,
      recentChatSessions,
      applications,
      stats
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;