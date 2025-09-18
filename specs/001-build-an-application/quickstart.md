# Health Tracking Application - Quickstart Guide

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ running locally or accessible
- Git installed
- 2GB free disk space for dependencies and uploads

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd health-tracking-app
```

### 2. Install Dependencies

```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install
```

### 3. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/health_tracker"

# Authentication
NEXTAUTH_SECRET="generate-a-32-character-random-string"
NEXTAUTH_URL="http://localhost:3000"

# AI Models (at least one required)
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-ant-..."
GOOGLE_AI_API_KEY="..."

# File Storage
STORAGE_PATH="./uploads"
MAX_FILE_SIZE="52428800"  # 50MB in bytes

# Optional: Production URLs
PRODUCTION_URL="https://your-domain.com"
```

### 4. Database Setup

```bash
# Create database
createdb health_tracker

# Run migrations
npx prisma migrate dev

# Seed with sample data (optional)
npx prisma db seed
```

### 5. Start Development Server

```bash
npm run dev
# Server starts at http://localhost:3000
```

## Quick Verification Tests

### Test 1: User Registration & Login

1. Navigate to http://localhost:3000
2. Click "Sign Up"
3. Enter:
   - Email: test@example.com
   - Password: Test123!@#
   - Name: Test User
4. Submit and verify redirect to dashboard
5. Log out and log back in to verify authentication

### Test 2: Document Upload

1. From dashboard, click "Upload Document"
2. Select a PDF or image file (<50MB)
3. Enter:
   - Title: "Blood Test Results"
   - Type: "Blood Test"
   - Date: Today's date
   - Tags: "routine", "2024"
4. Upload and verify document appears in list
5. Click document to view details
6. Edit title and verify update saves

### Test 3: Symptom Tracking

1. Click "Track Symptom"
2. Enter:
   - Description: "Mild headache on right side"
   - Severity: "Mild"
   - Start Date: Today
   - Body Part: "Head"
   - Triggers: "stress", "lack of sleep"
3. Save and verify in symptoms list
4. Mark as resolved by adding end date
5. Verify status changes

### Test 4: AI Health Assistant

1. Click "Chat with Assistant"
2. Type: "I uploaded blood test results. Can you help me understand what the cholesterol levels mean?"
3. Verify assistant responds with relevant information
4. Ask follow-up: "What lifestyle changes would you recommend?"
5. Verify context is maintained between messages

### Test 5: Prescription Management

1. Click "Add Prescription"
2. Enter:
   - Medication: "Ibuprofen"
   - Dosage: "400mg"
   - Frequency: "Twice daily"
   - Start Date: Today
   - Duration: "7 days"
   - Purpose: "Pain relief"
3. Save and verify in active prescriptions
4. Verify expiry date calculated correctly

### Test 6: Doctor Visit Planning

1. Click "Schedule Visit"
2. Enter:
   - Doctor: "Dr. Smith"
   - Specialization: "General Practitioner"
   - Date: Tomorrow
   - Type: "Routine"
   - Reason: "Annual checkup"
   - Questions: Add 2-3 questions
3. Save and verify in upcoming visits
4. Attach relevant documents
5. Verify preparation checklist

### Test 7: Data Export

1. Go to Settings > Export Data
2. Select:
   - Format: PDF
   - Date Range: Last 30 days
   - Include: All data types
3. Generate export
4. Download and verify PDF contains:
   - Personal information
   - Documents list
   - Symptoms history
   - Active prescriptions
   - Recent conversations summary

### Test 8: Search Functionality

1. Use global search bar
2. Search for "blood"
3. Verify results include:
   - Documents with "blood" in title
   - Symptoms mentioning blood
   - Conversations about blood tests
4. Click result to navigate directly

## API Testing

### Quick API Test with cURL

```bash
# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"api@test.com","password":"Test123!@#","name":"API User"}'

# Login and get token
TOKEN=$(curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"api@test.com","password":"Test123!@#"}' \
  | jq -r '.token')

# List documents
curl -X GET http://localhost:3000/api/documents \
  -H "Authorization: Bearer $TOKEN"

# Create symptom
curl -X POST http://localhost:3000/api/symptoms \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "description":"Test symptom from API",
    "severity":"MILD",
    "startDate":"2024-01-15T10:00:00Z"
  }'

# Chat with assistant
curl -X POST http://localhost:3000/api/chat \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message":"What should I know about maintaining healthy blood pressure?",
    "conversationId":"new",
    "model":"gpt-3.5-turbo"
  }'
```

## Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL is running
pg_isready

# Verify connection string
psql $DATABASE_URL -c "SELECT 1"

# Reset database if needed
npx prisma migrate reset
```

### File Upload Issues
```bash
# Check upload directory exists and has permissions
mkdir -p ./uploads
chmod 755 ./uploads

# Verify max file size in .env
echo $MAX_FILE_SIZE
```

### AI Model Issues
```bash
# Test API keys
npm run test:ai-models

# Check specific model
curl -X POST https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```

## Performance Verification

### Load Testing
```bash
# Install artillery
npm install -g artillery

# Run basic load test
artillery quick --count 10 --num 50 http://localhost:3000/api/health
```

### Expected Performance Metrics
- Page load: <500ms
- API response: <200ms (without AI)
- AI response: <3s first token
- File upload: <2s for 10MB file
- Database queries: <50ms

## Security Checklist

- [ ] Environment variables not committed
- [ ] HTTPS enabled in production
- [ ] Rate limiting configured
- [ ] File upload restrictions working
- [ ] SQL injection tests pass
- [ ] XSS protection enabled
- [ ] CORS properly configured
- [ ] Session timeout working
- [ ] Password complexity enforced
- [ ] Audit logging enabled

## Production Deployment

### Vercel Deployment (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables
vercel env add DATABASE_URL
vercel env add NEXTAUTH_SECRET
# ... add all other env variables

# Deploy to production
vercel --prod
```

### Docker Deployment

```bash
# Build image
docker build -t health-tracker .

# Run container
docker run -p 3000:3000 \
  --env-file .env.production \
  health-tracker
```

## Health Check Endpoints

- `GET /api/health` - Basic health check
- `GET /api/health/db` - Database connectivity
- `GET /api/health/storage` - File storage check
- `GET /api/health/ai` - AI models availability

## Support & Documentation

- API Documentation: http://localhost:3000/api-docs
- User Guide: http://localhost:3000/docs
- Issues: GitHub Issues page
- Email: support@health-tracker.com

## Success Criteria

After completing all tests above, you should have:

1. ✅ Working user authentication
2. ✅ Document upload and management
3. ✅ Symptom tracking functionality
4. ✅ AI assistant responding to queries
5. ✅ Prescription management
6. ✅ Doctor visit planning
7. ✅ Data export capability
8. ✅ Search across all data types
9. ✅ API endpoints functioning
10. ✅ Performance within targets

## Next Steps

1. Configure production environment
2. Set up monitoring and analytics
3. Implement backup strategy
4. Configure CI/CD pipeline
5. Plan user training materials