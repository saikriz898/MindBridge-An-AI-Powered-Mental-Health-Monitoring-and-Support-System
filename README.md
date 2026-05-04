# MindBridge — AI-Powered Mental Health Monitoring and Support System

MindBridge is a comprehensive mental health platform that leverages AI to provide personalized monitoring, support, and professional connection.

## Features

- **Clinically-backed Assessments**: PHQ-9, GAD-7, and PSS with immediate scoring and risk detection.
- **Daily Mood Tracker**: Log mood, emotions, sleep, and triggers to identify patterns.
- **AI Companion**: Chat with a compassionate AI for support and evidence-based coping strategies.
- **Journaling with AI Insights**: Reflect on your day with automatic sentiment analysis and summaries.
- **Advanced Analytics**: Visualize trends and receive AI-generated insights about your well-being.
- **Therapist Connect**: Browse and book sessions with licensed professionals.
- **Resource Library**: Access articles, exercises, and guided meditations.
- **Crisis Detection**: Immediate identification of high-risk indicators with direct helpline access.

## Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: Neon PostgreSQL + Drizzle ORM
- **Auth**: NextAuth.js v5
- **AI**: Groq API (llama3-70b-8192)
- **Queue**: BullMQ + Upstash Redis
- **Charts**: Recharts
- **Validation**: Zod

## Getting Started

### 1. Clone the repository
```bash
git clone <repo-url>
cd mindbridge
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file based on `.env.example`:
```env
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GROQ_API_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Database Setup
```bash
npx drizzle-kit push
```

### 5. Seed Data
```bash
npx tsx src/db/seed.ts
```

### 6. Run the Development Server
```bash
npm run dev
```

## Disclaimer
MindBridge is an AI-powered support system and is NOT a replacement for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
