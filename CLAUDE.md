# Claude Code Context - Health Tracking Application

## Project Overview
Health tracking and medical assistant web application built with Next.js 14+ and Vercel AI SDK for multi-model LLM support.

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **AI**: Vercel AI SDK (OpenAI, Anthropic, Google)
- **Auth**: NextAuth.js
- **UI**: Shadcn/ui + Tailwind CSS
- **Testing**: Jest, React Testing Library, Playwright

## Project Structure
```
app/
├── (auth)/          # Authentication pages
├── (dashboard)/     # Main application
├── api/            # API routes
│   ├── documents/
│   ├── symptoms/
│   └── ai/
├── components/     # Shared components
└── lib/           # Utilities and services
```

## Key Features
- Medical document upload and management (PDF, images)
- Symptom tracking with severity levels
- AI Health Assistant with multi-model support
- Prescription management
- Doctor visit planning
- Data export (PDF/JSON)

## Development Commands
```bash
npm run dev          # Start development server
npm run build       # Build for production
npm run test        # Run tests
npm run lint        # Run linter
npm run typecheck   # TypeScript checking
```

## Database Commands
```bash
npx prisma migrate dev    # Run migrations
npx prisma studio        # Open database UI
npx prisma generate      # Generate client
```

## Environment Variables Required
- DATABASE_URL
- NEXTAUTH_SECRET
- OPENAI_API_KEY (or ANTHROPIC_API_KEY or GOOGLE_AI_API_KEY)
- STORAGE_PATH

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET/POST /api/documents
- GET/POST /api/symptoms
- GET/POST /api/prescriptions
- GET/POST /api/doctor-visits
- POST /api/chat
- POST /api/export

## Security Considerations
- HIPAA compliance considerations
- Encrypted file storage
- Secure authentication with JWT
- Audit logging for compliance
- Input validation and sanitization

## Performance Targets
- Page load: <500ms
- API response: <200ms
- AI response initiation: <100ms
- Support for thousands of users

## Testing Strategy
- Unit tests for utilities and services
- Component tests with React Testing Library
- E2E tests with Playwright
- API contract tests

## Recent Changes
- Initial project setup with Next.js and TypeScript
- Database schema design for medical data
- API contract definition with OpenAPI
- Research and technology decisions documented