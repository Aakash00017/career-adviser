# Personalized Career & Education Advisor

A full-stack platform that provides personalized career and education guidance based on user interests, skills, personality, and educational background.

## Features

- **User Onboarding**: Complete profile setup with skills, interests, and personality assessment
- **AI-Powered Recommendations**: Personalized career and education suggestions using Claude/GPT
- **Interactive Dashboard**: Track progress, explore recommendations, and manage applications
- **Chat Interface**: Real-time guidance and career counseling
- **Search & Filter**: Comprehensive course and career path discovery
- **Progress Tracking**: Monitor learning journey and career development

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript, Tailwind CSS
- **Backend**: Node.js with Express, TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **AI Integration**: Anthropic Claude API
- **Authentication**: NextAuth.js
- **Deployment**: Vercel (Frontend) + Railway (Backend)

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL
- Claude API key

### Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables
4. Run database migrations: `npx prisma migrate dev`
5. Start development servers:
   - Frontend: `npm run dev`
   - Backend: `npm run server`

## Project Structure

```
/
├── frontend/          # Next.js frontend application
├── backend/           # Express.js backend API
├── shared/            # Shared types and utilities
├── database/          # Database schema and migrations
└── docs/              # Documentation
```