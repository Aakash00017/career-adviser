import express from 'express';
import { z } from 'zod';
import { prisma } from '../utils/prisma';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { AIService, UserContext } from '../services/aiService';

const router = express.Router();

const chatMessageSchema = z.object({
  message: z.string().min(1),
  sessionId: z.string().optional()
});

// Start or continue chat session
router.post('/message', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { message, sessionId } = chatMessageSchema.parse(req.body);

    // Get user profile for context
    const profile = await prisma.userProfile.findUnique({
      where: { userId: req.user!.id },
      include: { user: true }
    });

    const userContext: UserContext = {
      skills: profile?.skills || [],
      interests: profile?.interests || [],
      personalityType: profile?.personalityType || undefined,
      education: profile?.user?.education || undefined,
      careerGoals: profile?.careerGoals || undefined,
      preferredIndustries: profile?.preferredIndustries || [],
      salaryExpectations: profile?.salaryExpectations || undefined,
      workLifeBalance: profile?.workLifeBalance || undefined,
      geographicConstraints: profile?.geographicConstraints || undefined
    };

    // Get or create chat session
    let session;
    if (sessionId) {
      session = await prisma.chatSession.findFirst({
        where: { id: sessionId, userId: req.user!.id },
        include: { messages: { orderBy: { createdAt: 'asc' } } }
      });
    }

    if (!session) {
      session = await prisma.chatSession.create({
        data: {
          userId: req.user!.id,
          title: message.substring(0, 50) + (message.length > 50 ? '...' : '')
        },
        include: { messages: true }
      });
    }

    // Save user message
    await prisma.chatMessage.create({
      data: {
        sessionId: session.id,
        role: 'user',
        content: message
      }
    });

    // Get chat history for context
    const chatHistory = session.messages.map(msg => ({
      role: msg.role,
      content: msg.content
    }));

    // Generate AI response
    const aiResponse = await AIService.generateChatResponse(
      message,
      userContext,
      chatHistory
    );

    // Save AI response
    await prisma.chatMessage.create({
      data: {
        sessionId: session.id,
        role: 'assistant',
        content: aiResponse
      }
    });

    res.json({
      sessionId: session.id,
      response: aiResponse,
      message: 'Message processed successfully'
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    console.error('Error processing chat message:', error);
    res.status(500).json({ error: 'Failed to process message' });
  }
});

// Get chat sessions
router.get('/sessions', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const sessions = await prisma.chatSession.findMany({
      where: { userId: req.user!.id },
      include: {
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      },
      orderBy: { updatedAt: 'desc' }
    });

    res.json(sessions);
  } catch (error) {
    console.error('Error fetching chat sessions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get specific chat session
router.get('/sessions/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const session = await prisma.chatSession.findFirst({
      where: { id, userId: req.user!.id },
      include: {
        messages: { orderBy: { createdAt: 'asc' } }
      }
    });

    if (!session) {
      return res.status(404).json({ error: 'Chat session not found' });
    }

    res.json(session);
  } catch (error) {
    console.error('Error fetching chat session:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;